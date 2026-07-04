"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { Icon } from "@/components/ui/Icons";

const NAV_ITEMS = [
  { href: "/dashboard/teach", label: "Overview", icon: "dashboard" as const },
  { href: "/dashboard/teach/courses", label: "My Courses", icon: "book" as const },
  { href: "/dashboard/teach/earnings", label: "Earnings", icon: "earnings" as const },
  { href: "/dashboard/teach/students", label: "Students", icon: "students" as const },
  { href: "/dashboard/settings", label: "Settings", icon: "settings" as const },
];

export function TeachSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <aside className="w-64 bg-zinc-900/80 backdrop-blur-sm border-r border-zinc-800/50 flex flex-col min-h-screen">
      <Link
        href="/"
        className="text-red-600 text-2xl font-extrabold px-6 py-5 border-b border-zinc-800/50 tracking-tight hover:text-red-500 transition-colors"
      >
        Idioma
      </Link>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                active
                  ? "bg-red-600/10 text-red-400 border border-red-600/20"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent"
              }`}
            >
              <Icon name={item.icon} className={`w-4 h-4 ${active ? "text-red-400" : "text-zinc-500"}`} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-4 border-t border-zinc-800/50 space-y-1">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 px-3 py-2.5 text-sm text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50 rounded-lg transition-all"
        >
          ← Student View
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50 rounded-lg transition-all"
        >
          <Icon name="logout" className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
