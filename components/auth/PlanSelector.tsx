"use client";

import { useState } from "react";
import { PLANS, PlanId } from "@/lib/plans";
import { Button } from "@/components/ui/Button";

export function PlanSelector() {
  const [billing, setBilling] = useState<"MONTHLY" | "ANNUAL">("MONTHLY");
  const [selected, setSelected] = useState<PlanId>("PLUS");
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    setLoading(true);
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planId: selected, billingCycle: billing }),
    });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-2">Choose your plan</h1>
      <p className="text-zinc-400 text-center mb-8">
        14-day free trial on all plans. Cancel anytime.
      </p>

      {/* Billing toggle */}
      <div className="flex justify-center mb-10">
        <div className="bg-zinc-800 rounded-full p-1 flex">
          <button
            onClick={() => setBilling("MONTHLY")}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
              billing === "MONTHLY" ? "bg-zinc-600 text-white" : "text-zinc-400"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBilling("ANNUAL")}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1 ${
              billing === "ANNUAL" ? "bg-zinc-600 text-white" : "text-zinc-400"
            }`}
          >
            Annual
            <span className="text-green-400 text-xs ml-1">Save 20%</span>
          </button>
        </div>
      </div>

      {/* Plan cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PLANS.map((plan) => {
          const price = billing === "MONTHLY" ? plan.monthlyPrice : plan.annualPrice;
          const period = billing === "MONTHLY" ? "/mo" : "/yr";
          const isSelected = selected === plan.id;
          const isAlt = plan.id === "PRO" ? "annual" : "monthly";

          return (
            <div
              key={plan.id}
              onClick={() => setSelected(plan.id)}
              className={`relative rounded-lg border-2 p-6 cursor-pointer transition-colors ${
                isSelected
                  ? "border-red-600 bg-red-600/10"
                  : "border-zinc-700 bg-zinc-900 hover:border-zinc-500"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </span>
              )}

              <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
              <p className="text-zinc-400 text-sm mb-4">{plan.levels}</p>

              <div className="mb-4">
                <span className="text-4xl font-bold">${price}</span>
                <span className="text-zinc-400">{period}</span>
              </div>

              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-zinc-300">
                    <span className="text-red-500 mt-0.5 shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <Button
                variant={isSelected ? "primary" : "ghost"}
                className="w-full"
                onClick={handleContinue}
                disabled={loading}
              >
                {isSelected
                  ? loading
                    ? "Redirecting..."
                    : "Start Free Trial"
                  : "Select"}
              </Button>
            </div>
          );
        })}
      </div>

      <p className="text-zinc-500 text-sm text-center mt-6">
        You won&apos;t be charged until your trial ends. We&apos;ll remind you 3
        days before.
      </p>
    </div>
  );
}
