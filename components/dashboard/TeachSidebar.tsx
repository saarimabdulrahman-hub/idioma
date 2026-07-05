"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { Icon } from "@/components/ui/Icons";
import { Logo } from "@/components/landing/Logo";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";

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
  const locale = pathname.split("/")[1] || "en";

  const localize = (href: string) => `/${locale}${href}`;

  const isActive = (href: string) => {
    const full = localize(href);
    return pathname === full || pathname.startsWith(full + "/");
  };

  return (
    <aside className="w-64 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex flex-col min-h-screen relative overflow-hidden">
      <div className="absolute -top-20 -left-20 w-40 h-40 bg-teal-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -right-10 w-32 h-32 bg-teal-400/10 rounded-full blur-3xl" />

      <Link href={`/${locale}`} className="relative px-5 py-4 border-b border-white/[0.06] block">
        <Logo />
      </Link>

      <nav className="relative flex-1 px-3 py-4 space-y-6 overflow-y-auto">
        {NAV_ITEMS.map((group) => (
          <div key={group.section}>
            <p className="px-3 mb-1.5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
              {group.section}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={localize(item.href)}
                    className={`group flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                      active
                        ? "bg-teal-600/20 text-teal-400 border-l-2 border-teal-400"
                        : "text-zinc-400 hover:text-white hover:bg-white/[0.05] border-l-2 border-transparent"
                    }`}
                  >
                    <Icon
                      name={item.icon}
                      className={`w-4 h-4 transition-colors ${
                        active ? "text-teal-400" : "text-zinc-500 group-hover:text-zinc-400"
                      }`}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="relative px-3 py-3 border-t border-white/[0.06] space-y-2">
        <div className="flex justify-center">
          <ThemeSwitcher />
        </div>
        <Link href={`/${locale}/dashboard`}
          className="flex items-center gap-3 px-3 py-2.5 text-sm text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.03] rounded-lg transition-all">
          ← Switch to Student View
        </Link>
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/[0.04]">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {(session?.user?.name || "U")[0].toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{session?.user?.name || "User"}</p>
            <p className="text-[11px] text-zinc-500 truncate">Instructor</p>
          </div>
          <button onClick={() => signOut({ callbackUrl: "/" })}
            className="text-zinc-500 hover:text-zinc-300 transition-colors" title="Sign out">
            <Icon name="logout" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
