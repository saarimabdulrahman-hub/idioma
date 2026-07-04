import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { TeachSidebar } from "@/components/dashboard/TeachSidebar";

export default async function TeachLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/");

  return (
    <div className="flex min-h-screen">
      <TeachSidebar />
      <main className="flex-1 bg-zinc-950 p-6 overflow-auto">{children}</main>
    </div>
  );
}
