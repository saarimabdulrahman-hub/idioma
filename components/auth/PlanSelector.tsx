"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PLANS, PlanId } from "@/lib/plans";
import { Icon } from "@/components/ui/Icons";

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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-5xl mx-auto px-4 py-12"
    >
      <h1 className="text-4xl font-extrabold text-center mb-1">Choose your plan</h1>
      <p className="text-slate-400 text-center mb-8">
        14-day free trial on all plans. Cancel anytime.
      </p>

      {/* Billing toggle */}
      <div className="flex justify-center mb-10">
        <div className="bg-navy-800/80 rounded-xl p-1 flex gap-1">
          {(["MONTHLY", "ANNUAL"] as const).map((b) => (
            <button
              key={b}
              onClick={() => setBilling(b)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                billing === b
                  ? "bg-navy-700 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {b === "MONTHLY" ? "Monthly" : "Annual"}
              {b === "ANNUAL" && (
                <span className="ml-1.5 text-green-400 text-xs">-20%</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Plan cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {PLANS.map((plan) => {
          const price = billing === "MONTHLY" ? plan.monthlyPrice : plan.annualPrice;
          const isSelected = selected === plan.id;

          return (
            <motion.div
              key={plan.id}
              whileHover={{ y: -2 }}
              onClick={() => setSelected(plan.id)}
              className={`relative rounded-2xl border-2 p-6 cursor-pointer transition-all ${
                isSelected
                  ? "border-red-500 bg-red-600/5 shadow-lg shadow-teal-600/10"
                  : "border-navy-800 bg-navy-900/60 hover:border-slate-600"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-4 py-1 rounded-full tracking-wide">
                  MOST POPULAR
                </span>
              )}

              <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
              <p className="text-slate-500 text-sm mb-5">{plan.levels}</p>

              <div className="mb-5">
                <span className="text-5xl font-extrabold tracking-tight">
                  ${price}
                </span>
                <span className="text-slate-500 text-sm ml-0.5">
                  {billing === "MONTHLY" ? "/mo" : "/yr"}
                </span>
              </div>

              <ul className="space-y-2.5 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Icon name="check" className="w-4 h-4 text-teal-500 mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={handleContinue}
                disabled={loading}
                className={`w-full h-11 rounded-lg font-semibold text-sm transition-all active:scale-[0.98] ${
                  isSelected
                    ? "bg-teal-600 hover:bg-teal-500 text-white shadow-lg shadow-teal-600/20"
                    : "bg-navy-800 hover:bg-navy-700 text-white"
                }`}
              >
                {isSelected ? (loading ? "Redirecting..." : "Start Free Trial") : "Select"}
              </button>
            </motion.div>
          );
        })}
      </div>

      <p className="text-slate-600 text-xs text-center">
        You won&apos;t be charged until your trial ends. We&apos;ll remind you 3 days before.
      </p>
    </motion.div>
  );
}
