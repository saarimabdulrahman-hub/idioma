import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/db";
import { headers } from "next/headers";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = (await headers()).get("stripe-signature")!;

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;
      const metadata = session.metadata!;

      // Course purchase (one-time payment)
      if (metadata.courseId) {
        const { userId, courseId } = metadata;
        const amount = (session as any).amount_total || 0;

        await prisma.enrollment.create({
          data: {
            userId,
            courseId,
            price: amount,
          },
        });

        // Add course vocab as SRS cards for the student
        const course = await prisma.course.findUnique({
          where: { id: courseId },
          include: {
            sections: {
              include: { lessons: { include: { vocab: true } } },
            },
          },
        });

        if (course) {
          const vocabPairs = course.sections
            .flatMap((s) => s.lessons)
            .flatMap((l) => l.vocab)
            .map((v) => ({ front: v.word, back: v.translation }));

          if (vocabPairs.length > 0) {
            await prisma.sRSCard.createMany({
              data: vocabPairs.map((v) => ({
                userId,
                front: v.front,
                back: v.back,
                dueDate: new Date(),
                lastReview: new Date(),
              })),
            });
          }
        }
        break;
      }

      // Subscription checkout
      const { userId, planId, billingCycle } = metadata;
      await prisma.subscription.upsert({
        where: { userId },
        create: {
          userId,
          tier: planId,
          billingCycle,
          stripeCustomerId: session.customer as string,
          stripeSubscriptionId: session.subscription as string,
          status: "TRIALING",
          trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        },
        update: {
          tier: planId,
          billingCycle,
          stripeSubscriptionId: session.subscription as string,
          status: "TRIALING",
        },
      });
      break;
    }

    case "customer.subscription.updated": {
      const subscription = event.data.object;
      const { userId } = subscription.metadata;

      let status: string;
      switch (subscription.status) {
        case "active":
        case "past_due":
          status = "ACTIVE";
          break;
        case "canceled":
        case "unpaid":
          status = "CANCELED";
          break;
        default:
          status = "TRIALING";
      }

      await prisma.subscription.updateMany({
        where: { userId, stripeSubscriptionId: subscription.id },
        data: {
          status,
          currentPeriodEndsAt: new Date(
            (subscription as any).current_period_end * 1000
          ),
        },
      });
      break;
    }

    case "customer.subscription.deleted": {
      const subscription = event.data.object;
      const { userId } = subscription.metadata;

      await prisma.subscription.updateMany({
        where: { userId, stripeSubscriptionId: subscription.id },
        data: { status: "CANCELED" },
      });
      break;
    }
  }

  return NextResponse.json({ received: true });
}
