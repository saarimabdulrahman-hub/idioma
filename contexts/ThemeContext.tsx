"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { ThemeId, THEMES, getThemeStyles } from "@/lib/themes";

interface ThemeContextType {
  theme: ThemeId;
  setTheme: (t: ThemeId) => void;
  styles: Record<string, string>;
  themeLabel: string;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "parchment",
  setTheme: () => {},
  styles: getThemeStyles("parchment"),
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

  const styles = getThemeStyles(theme);
  const themeLabel = THEMES.find((t) => t.id === theme)?.label || "Warm Parchment";

  // Apply CSS variables to document
  useEffect(() => {
    const root = document.documentElement;
    Object.entries(styles).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  }, [styles]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, styles, themeLabel }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
