"use client";

import { useTheme } from "@/contexts/ThemeContext";
import { THEMES } from "@/lib/themes";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-1 bg-white/5 rounded-xl p-1">
      {THEMES.map((t) => (
        <button
          key={t.id}
          onClick={() => setTheme(t.id)}
          title={t.label}
          className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-all ${
            theme === t.id
              ? "bg-teal-600 text-white shadow-sm"
              : "text-zinc-400 hover:text-white hover:bg-white/10"
          }`}
        >
          {t.icon}
        </button>
      ))}
    </div>
  );
}
