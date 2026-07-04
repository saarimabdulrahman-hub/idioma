import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-06-16.acacia" as any,
});

export const STRIPE_PLANS = [
  { id: "STARTER", monthlyPrice: 9, annualPrice: 86 },
  { id: "PLUS", monthlyPrice: 15, annualPrice: 144 },
  { id: "PRO", monthlyPrice: 22, annualPrice: 211 },
] as const;
