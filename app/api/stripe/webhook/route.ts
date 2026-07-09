import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/db";
import { headers } from "next/headers";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = (await headers()).get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing Stripe signature" }, { status: 400 });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET || ""
    );
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;
      const metadata = session.metadata;

      if (!metadata?.userId) {
        console.error("[webhook] Missing userId in session metadata", session.id);
        return NextResponse.json({ error: "Missing metadata" }, { status: 400 });
      }

      // Course purchase (one-time payment) — idempotent via upsert
      if (metadata.courseId) {
        const { userId, courseId } = metadata;
        const amount = session.amount_total || 0;

        await prisma.enrollment.upsert({
          where: { userId_courseId: { userId, courseId } },
          create: { userId, courseId, price: amount },
          update: { price: amount },
        });

        // Import course vocab as SRS cards (only if none exist yet — prevents duplicates on retry)
        const existingCards = await prisma.sRSCard.count({ where: { userId } });
        if (existingCards === 0) {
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
        }
        break;
      }

      // Subscription checkout — idempotent via upsert
      const { planId, billingCycle } = metadata;
      await prisma.subscription.upsert({
        where: { userId: metadata.userId },
        create: {
          userId: metadata.userId,
          tier: planId || "STARTER",
          billingCycle: billingCycle || "MONTHLY",
          stripeCustomerId: session.customer as string,
          stripeSubscriptionId: session.subscription as string,
          status: "TRIALING",
          trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        },
        update: {
          tier: planId || "STARTER",
          billingCycle: billingCycle || "MONTHLY",
          stripeSubscriptionId: session.subscription as string,
          status: "TRIALING",
        },
      });
      break;
    }

    case "customer.subscription.updated": {
      const subscription = event.data.object;
      const subMetadata = subscription.metadata as Record<string, string> | null;
      const userId = subMetadata?.userId;

      if (!userId) {
        console.error("[webhook] Missing userId in subscription metadata", subscription.id);
        break;
      }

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
          currentPeriodEndsAt: new Date(subscription.current_period_end * 1000),
        },
      });
      break;
    }

    case "customer.subscription.deleted": {
      const subscription = event.data.object;
      const subMetadata = subscription.metadata as Record<string, string> | null;
      const userId = subMetadata?.userId;

      if (userId) {
        await prisma.subscription.updateMany({
          where: { userId, stripeSubscriptionId: subscription.id },
          data: { status: "CANCELED" },
        });
      }
      break;
    }
  }

  return NextResponse.json({ received: true });
}
