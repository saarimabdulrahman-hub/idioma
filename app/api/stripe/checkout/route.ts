import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { stripe, STRIPE_PLANS } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { planId, billingCycle } = await req.json();
  const plan = STRIPE_PLANS.find((p) => p.id === planId);
  if (!plan) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const priceInCents =
    billingCycle === "ANNUAL" ? plan.annualPrice * 100 : plan.monthlyPrice * 100;

  const userId = (session.user as any).id;

  const label =
    planId === "STARTER" ? "A1 to A2"
    : planId === "PLUS" ? "A1 to B1"
    : "A1 to C1";

  const stripeSession = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    customer_email: session.user.email!,
    client_reference_id: userId,
    metadata: { userId, planId, billingCycle },
    subscription_data: {
      trial_period_days: 14,
      metadata: { userId, planId, billingCycle },
    },
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: `Idioma ${planId.charAt(0) + planId.slice(1).toLowerCase()} — ${billingCycle === "ANNUAL" ? "Annual" : "Monthly"}`,
            description: `${label} access`,
          },
          unit_amount: priceInCents,
          recurring: { interval: billingCycle === "ANNUAL" ? "year" : "month" },
        },
        quantity: 1,
      },
    ],
    success_url: `${process.env.NEXTAUTH_URL}/dashboard?checkout=success`,
    cancel_url: `${process.env.NEXTAUTH_URL}/signup/plan?checkout=canceled`,
  });

  return NextResponse.json({ url: stripeSession.url });
}
