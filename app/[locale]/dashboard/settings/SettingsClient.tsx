"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface SettingsClientProps {
  user: { name: string | null; email: string } | null;
  subscription: {
    tier: string;
    billingCycle: string;
    status: string;
    currentPeriodEndsAt: string | null;
  } | null;
}

export function SettingsClient({ user, subscription }: SettingsClientProps) {
  const [name, setName] = useState(user?.name || "");
  const [saved, setSaved] = useState(false);
  const [billingLoading, setBillingLoading] = useState(false);

  const handleSave = async () => {
    await fetch("/api/user/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleManageBilling = async () => {
    setBillingLoading(true);
    try {
      const res = await fetch("/api/stripe/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      setBillingLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-2xl">
      {/* Profile */}
      <div className="bg-navy-900 border border-navy-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Profile</h2>
        <div className="space-y-4">
          <Input
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input label="Email" value={user?.email || ""} disabled />
          <Button onClick={handleSave}>{saved ? "Saved!" : "Save Changes"}</Button>
        </div>
      </div>

      {/* Subscription */}
      <div className="bg-navy-900 border border-navy-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Subscription</h2>
        {subscription ? (
          <div className="space-y-2 text-sm">
            <p>
              <span className="text-slate-400">Plan:</span>{" "}
              <span className="font-medium">{subscription.tier}</span>
            </p>
            <p>
              <span className="text-slate-400">Billing:</span>{" "}
              {subscription.billingCycle === "ANNUAL" ? "Annual" : "Monthly"}
            </p>
            <p>
              <span className="text-slate-400">Status:</span>{" "}
              <span
                className={
                  subscription.status === "ACTIVE" || subscription.status === "TRIALING"
                    ? "text-green-400"
                    : "text-yellow-400"
                }
              >
                {subscription.status}
              </span>
            </p>
            {subscription.currentPeriodEndsAt && (
              <p>
                <span className="text-slate-400">Current period ends:</span>{" "}
                {new Date(subscription.currentPeriodEndsAt).toLocaleDateString()}
              </p>
            )}
            {subscription.status === "ACTIVE" || subscription.status === "TRIALING" ? (
              <Button variant="ghost" size="sm" onClick={handleManageBilling} disabled={billingLoading} className="mt-2">
                {billingLoading ? "Loading..." : "Manage Billing →"}
              </Button>
            ) : (
              <a href="/signup/plan">
                <Button variant="ghost" size="sm" className="mt-2">
                  Upgrade Plan →
                </Button>
              </a>
            )}
          </div>
        ) : (
          <div>
            <p className="text-slate-400 text-sm mb-3">No active subscription.</p>
            <a href="/signup/plan">
              <Button size="sm">Choose a Plan</Button>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
