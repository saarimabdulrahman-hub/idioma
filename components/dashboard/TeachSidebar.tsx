"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { Icon } from "@/components/ui/Icons";
import { Logo } from "@/components/landing/Logo";

const NAV_ITEMS = [
  {
    section: "Teach",
    items: [
      { href: "/dashboard/teach", label: "Overview", icon: "dashboard" as const },
      { href: "/dashboard/teach/courses", label: "My Courses", icon: "book" as const },
      { href: "/dashboard/teach/earnings", label: "Earnings", icon: "earnings" as const },
      { href: "/dashboard/teach/students", label: "Students", icon: "students" as const },
    ],
  },
  {
    section: "Account",
    items: [
      { href: "/dashboard/settings", label: "Settings", icon: "settings" as const },
    ],
  },
];

export function TeachSidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <aside className="w-64 bg-navy-950/95 backdrop-blur-xl border-r border-navy-700/30 flex flex-col min-h-screen">
      <Link href="/" className="px-5 py-4 border-b border-navy-700/30 block">
        <Logo />
      </Link>

      <nav className="flex-1 px-3 py-4 space-y-6 overflow-y-auto">
        {NAV_ITEMS.map((group) => (
          <div key={group.section}>
            <p className="px-3 mb-1.5 text-[10px] font-bold text-slate-600 uppercase tracking-widest">
              {group.section}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                      active
                        ? "bg-white/[0.06] text-white"
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]"
                    }`}
                  >
                    <Icon
                      name={item.icon}
                      className={`w-4 h-4 transition-colors ${
                        active ? "text-red-400" : "text-slate-500 group-hover:text-slate-400"
                      }`}
                    />
                    {item.label}
                    {active && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-red-500" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="px-3 py-3 border-t border-navy-800/30 space-y-1">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-500 hover:text-slate-300 hover:bg-white/[0.03] rounded-lg transition-all"
        >
          ← Switch to Student View
        </Link>
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/[0.03]">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {(session?.user?.name || "U")[0].toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">
              {session?.user?.name || "User"}
            </p>
            <p className="text-[11px] text-slate-500 truncate">
              Instructor
            </p>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="text-slate-500 hover:text-slate-300 transition-colors"
            title="Sign out"
          >
            <Icon name="logout" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
