export const THEMES = [
  { id: "parchment", label: "Default", icon: "📜" },
  { id: "light", label: "Light", icon: "☀️" },
  { id: "dark", label: "Dark", icon: "🌙" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];
