"use client";

import { useState } from "react";
import { SessionProvider } from "next-auth/react";
import { Sidebar } from "@/components/dashboard/Sidebar";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <SessionProvider>
      <div className="flex min-h-screen">
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Sidebar — hidden on mobile, visible on lg */}
        <div className={`fixed lg:sticky top-0 z-50 h-screen transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <Sidebar />
        </div>

        {/* Main */}
        <div className="flex-1 min-w-0">
          {/* Hamburger — mobile only */}
          <div className="lg:hidden sticky top-0 z-30 bg-white border-b border-zinc-200 px-4 py-3 flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-zinc-100 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
            <span className="font-bold text-zinc-900 text-lg">Idioma</span>
          </div>
          <main className="p-4 lg:p-8 min-h-[calc(100vh-56px)] overflow-auto" style={{ background: "var(--bg)" }}>{children}</main>
        </div>
      </div>
    </SessionProvider>
  );
}
