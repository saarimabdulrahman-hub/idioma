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
  themeLabel: "Warm Parchment",
});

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

  // Apply data-theme attribute to <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const themeLabel = THEMES.find((t) => t.id === theme)?.label || "Warm Parchment";

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themeLabel }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
