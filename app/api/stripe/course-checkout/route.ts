import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Please sign in to purchase." }, { status: 401 });
    }

    const { courseId } = await req.json();
    const userId = (session.user as any).id;

    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }

    const alreadyEnrolled = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });
    if (alreadyEnrolled) {
      return NextResponse.json({ error: "You are already enrolled in this course." }, { status: 409 });
    }

    // Check if Stripe is configured
    if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY === "sk_test_placeholder") {
      return NextResponse.json({
        error: "Payment system is not configured yet. Stripe API keys are needed.",
        url: `/${session.user.email ? "en" : "en"}/dashboard/my-courses/${courseId}?demo=true`,
      });
    }

    const stripeSession = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: session.user.email!,
      metadata: { userId, courseId },
      line_items: [{
        price_data: {
          currency: "usd",
          product_data: { name: course.title, description: `${course.language} — Level ${course.level}` },
          unit_amount: course.price,
        },
        quantity: 1,
      }],
      success_url: `${process.env.NEXTAUTH_URL}/dashboard/my-courses/${courseId}?checkout=success`,
      cancel_url: `${process.env.NEXTAUTH_URL}/marketplace/${courseId}`,
    });

    return NextResponse.json({ url: stripeSession.url });
  } catch (e: any) {
    console.error("Checkout error:", e.message);
    return NextResponse.json({ error: "Payment system unavailable. Stripe keys not configured." }, { status: 500 });
  }
}
