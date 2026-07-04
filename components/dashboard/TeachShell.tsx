"use client";

import { SessionProvider } from "next-auth/react";
import { TeachSidebar } from "@/components/dashboard/TeachSidebar";

export function TeachShell({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <div className="flex min-h-screen">
        <TeachSidebar />
        <main className="flex-1 bg-zinc-950 p-8 overflow-auto">{children}</main>
      </div>
    </SessionProvider>
  );
}
