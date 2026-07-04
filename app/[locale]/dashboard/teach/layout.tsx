import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { TeachShell } from "@/components/dashboard/TeachShell";

export default async function TeachLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/");

  return <TeachShell>{children}</TeachShell>;
}
