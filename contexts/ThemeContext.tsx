"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { ThemeId, THEMES } from "@/lib/themes";

interface ThemeContextType {
  theme: ThemeId;
  setTheme: (t: ThemeId) => void;
  themeLabel: string;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "parchment",
  setTheme: () => {},
  themeLabel: "Default",
});

type ColorMap = Record<string, string>;

const LIGHT_THEME: ColorMap = {
  "--bg": "#ffffff",
  "--color-white": "#ffffff",
  "--color-zinc-50": "#fafafa", "--color-zinc-100": "#f5f5f5", "--color-zinc-200": "#e5e5e5",
  "--color-zinc-300": "#d4d4d4", "--color-zinc-400": "#a3a3a3", "--color-zinc-500": "#737373",
  "--color-zinc-600": "#525252", "--color-zinc-700": "#404040", "--color-zinc-800": "#262626",
  "--color-zinc-900": "#171717", "--color-zinc-950": "#0a0a0a",
  "--color-slate-50": "#fafafa", "--color-slate-100": "#f5f5f5", "--color-slate-200": "#e5e5e5",
  "--color-slate-300": "#d4d4d4", "--color-slate-400": "#a3a3a3", "--color-slate-500": "#737373",
  "--color-slate-600": "#525252", "--color-slate-700": "#404040", "--color-slate-800": "#262626",
  "--color-slate-900": "#171717", "--color-slate-950": "#0a0a0a",
  "--color-emerald-50": "#ecfdf5", "--color-emerald-100": "#d1fae5", "--color-emerald-200": "#a7f3d0",
  "--color-emerald-500": "#10b981", "--color-emerald-600": "#059669", "--color-emerald-700": "#047857",
  "--color-amber-50": "#fffbeb", "--color-amber-100": "#fef3c7", "--color-amber-200": "#fde68a",
  "--color-amber-400": "#f59e0b", "--color-amber-500": "#f59e0b", "--color-amber-600": "#d97706", "--color-amber-700": "#b45309",
  "--color-red-50": "#fef2f2", "--color-red-200": "#fecaca", "--color-red-500": "#ef4444",
  "--color-red-600": "#dc2626", "--color-red-700": "#b91c1c",
  "--color-blue-50": "#eff6ff", "--color-blue-100": "#dbeafe", "--color-blue-500": "#3b82f6", "--color-blue-600": "#2563eb",
  "--color-teal-50": "#f0fdfa", "--color-teal-100": "#ccfbf1", "--color-teal-400": "#2dd4bf",
  "--color-teal-500": "#14b8a6", "--color-teal-600": "#0d9488", "--color-teal-700": "#0f766e",
  "--color-indigo-50": "#eef2ff", "--color-indigo-100": "#e0e7ff", "--color-indigo-600": "#4f46e5",
  "--color-violet-50": "#f5f3ff", "--color-violet-100": "#ede9fe", "--color-violet-200": "#ddd6fe", "--color-violet-600": "#7c3aed",
  "--color-black": "#000000",
};

const DARK_THEME: ColorMap = {
  "--bg": "#000000",
  "--color-white": "#1a1a1a",
  "--color-zinc-50": "#0a0a0a", "--color-zinc-100": "#171717", "--color-zinc-200": "#262626",
  "--color-zinc-300": "#404040", "--color-zinc-400": "#737373", "--color-zinc-500": "#a3a3a3",
  "--color-zinc-600": "#d4d4d4", "--color-zinc-700": "#e5e5e5", "--color-zinc-800": "#f5f5f5",
  "--color-zinc-900": "#fafafa", "--color-zinc-950": "#ffffff",
  "--color-slate-50": "#0a0a0a", "--color-slate-100": "#171717", "--color-slate-200": "#262626",
  "--color-slate-300": "#404040", "--color-slate-400": "#737373", "--color-slate-500": "#a3a3a3",
  "--color-slate-600": "#d4d4d4", "--color-slate-700": "#e5e5e5", "--color-slate-800": "#f5f5f5",
  "--color-slate-900": "#fafafa", "--color-slate-950": "#ffffff",
  "--color-emerald-50": "#022c22", "--color-emerald-100": "#064e3b", "--color-emerald-200": "#065f46",
  "--color-emerald-500": "#10b981", "--color-emerald-600": "#34d399", "--color-emerald-700": "#6ee7b7",
  "--color-amber-50": "#451a03", "--color-amber-100": "#78350f", "--color-amber-200": "#92400e",
  "--color-amber-400": "#f59e0b", "--color-amber-500": "#f59e0b", "--color-amber-600": "#fbbf24", "--color-amber-700": "#fcd34d",
  "--color-red-50": "#450a0a", "--color-red-200": "#991b1b", "--color-red-500": "#ef4444",
  "--color-red-600": "#ef4444", "--color-red-700": "#fca5a5",
  "--color-blue-50": "#172554", "--color-blue-100": "#1e3a5f", "--color-blue-500": "#3b82f6", "--color-blue-600": "#60a5fa",
  "--color-teal-50": "#042f2e", "--color-teal-100": "#134e4a", "--color-teal-400": "#2dd4bf",
  "--color-teal-500": "#14b8a6", "--color-teal-600": "#0d9488", "--color-teal-700": "#14b8a6",
  "--color-indigo-50": "#1e1b4b", "--color-indigo-100": "#312e81", "--color-indigo-600": "#818cf8",
  "--color-violet-50": "#2e1065", "--color-violet-100": "#4c1d95", "--color-violet-200": "#6d28d9", "--color-violet-600": "#a78bfa",
  "--color-black": "#000000",
};

const PARCHMENT_THEME: ColorMap = {
  "--bg": "#faf6f0",
  "--color-white": "#fffbf7",
  "--color-zinc-50": "#faf6f0", "--color-zinc-100": "#f5f0e8", "--color-zinc-200": "#e8e0d5",
  "--color-zinc-300": "#d4ccc0", "--color-zinc-400": "#8c8276", "--color-zinc-500": "#6b6155",
  "--color-zinc-600": "#50473d", "--color-zinc-700": "#3d3529", "--color-zinc-800": "#2d2519",
  "--color-zinc-900": "#1a1510", "--color-zinc-950": "#0f0c08",
  "--color-slate-50": "#faf6f0", "--color-slate-100": "#f5f0e8", "--color-slate-200": "#e8e0d5",
  "--color-slate-300": "#d4ccc0", "--color-slate-400": "#8c8276", "--color-slate-500": "#6b6155",
  "--color-slate-600": "#50473d", "--color-slate-700": "#3d3529", "--color-slate-800": "#2d2519",
  "--color-slate-900": "#1a1510", "--color-slate-950": "#0f0c08",
  "--color-emerald-50": "#ecfdf5", "--color-emerald-100": "#d1fae5", "--color-emerald-200": "#a7f3d0",
  "--color-emerald-500": "#10b981", "--color-emerald-600": "#059669", "--color-emerald-700": "#047857",
  "--color-amber-50": "#fffbeb", "--color-amber-100": "#fef3c7", "--color-amber-200": "#fde68a",
  "--color-amber-400": "#f59e0b", "--color-amber-500": "#f59e0b", "--color-amber-600": "#d97706", "--color-amber-700": "#b45309",
  "--color-red-50": "#fef2f2", "--color-red-200": "#fecaca", "--color-red-500": "#ef4444",
  "--color-red-600": "#dc2626", "--color-red-700": "#b91c1c",
  "--color-blue-50": "#eff6ff", "--color-blue-100": "#dbeafe", "--color-blue-500": "#3b82f6", "--color-blue-600": "#2563eb",
  "--color-teal-50": "#f0fdfa", "--color-teal-100": "#ccfbf1", "--color-teal-400": "#2dd4bf",
  "--color-teal-500": "#14b8a6", "--color-teal-600": "#0d9488", "--color-teal-700": "#0f766e",
  "--color-indigo-50": "#eef2ff", "--color-indigo-100": "#e0e7ff", "--color-indigo-600": "#4f46e5",
  "--color-violet-50": "#f5f3ff", "--color-violet-100": "#ede9fe", "--color-violet-200": "#ddd6fe", "--color-violet-600": "#7c3aed",
  "--color-black": "#000000",
};

const THEME_MAP: Record<ThemeId, ColorMap> = {
  parchment: PARCHMENT_THEME,
  light: LIGHT_THEME,
  dark: DARK_THEME,
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("parchment");

  useEffect(() => {
    const saved = localStorage.getItem("idioma-theme") as ThemeId;
    if (saved && THEMES.some((t) => t.id === saved)) {
      setThemeState(saved);
    }
  }, []);

  const setTheme = (t: ThemeId) => {
    setThemeState(t);
    localStorage.setItem("idioma-theme", t);
  };

  // Apply colors via JS — bypasses CSS specificity issues entirely
  useEffect(() => {
    const colors = THEME_MAP[theme];
    const root = document.documentElement;
    Object.entries(colors).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  }, [theme]);

  const themeLabel = THEMES.find((t) => t.id === theme)?.label || "Default";

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themeLabel }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
