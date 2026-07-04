import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { SettingsClient } from "./SettingsClient";

export default async function SettingsPage() {
  const session = await auth();
  const userId = (session?.user as any).id;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { subscription: true },
  }).catch(() => null);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Settings</h1>
      <SettingsClient
        user={user ? { name: user.name, email: user.email } : null}
        subscription={
          user?.subscription
            ? {
                tier: user.subscription.tier,
                billingCycle: user.subscription.billingCycle,
                status: user.subscription.status,
                currentPeriodEndsAt: user.subscription.currentPeriodEndsAt?.toISOString() ?? null,
              }
            : null
        }
      />
    </div>
  );
}
