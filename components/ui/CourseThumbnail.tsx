export function CourseThumbnail({ language }: { language: string }) {
  const themes: Record<string, { bg: string; accent: string; pattern: string; icon: string }> = {
    German: {
      bg: "#1e293b", accent: "#f59e0b", pattern: "brandenburg",
      icon: "🇩🇪",
    },
    French: {
      bg: "#1e1b4b", accent: "#6366f1", pattern: "eiffel",
      icon: "🇫🇷",
    },
    Spanish: {
      bg: "#450a0a", accent: "#ef4444", pattern: "flamenco",
      icon: "🇪🇸",
    },
    Japanese: {
      bg: "#4c0519", accent: "#f43f5e", pattern: "sakura",
      icon: "🇯🇵",
    },
    Italian: {
      bg: "#1a2e05", accent: "#22c55e", pattern: "colosseum",
      icon: "🇮🇹",
    },
    Portuguese: {
      bg: "#052e16", accent: "#10b981", pattern: "waves",
      icon: "🇵🇹",
    },
    Russian: {
      bg: "#172554", accent: "#3b82f6", pattern: "kremlin",
      icon: "🇷🇺",
    },
    Chinese: {
      bg: "#450a0a", accent: "#dc2626", pattern: "dragon",
      icon: "🇨🇳",
    },
    Korean: {
      bg: "#1a1a2e", accent: "#a855f7", pattern: "hanbok",
      icon: "🇰🇷",
    },
    Arabic: {
      bg: "#0f2e1a", accent: "#eab308", pattern: "geometric",
      icon: "🇸🇦",
    },
  };

  const theme = themes[language] || {
    bg: "#1e293b", accent: "#64748b", pattern: "default",
    icon: "📚",
  };

  return (
    <div
      className="h-full w-full relative overflow-hidden"
      style={{ background: theme.bg }}
    >
      {/* Decorative circles */}
      <div
        className="absolute rounded-full opacity-20"
        style={{
          width: "120px", height: "120px",
          background: theme.accent,
          top: "-30px", right: "-30px",
        }}
      />
      <div
        className="absolute rounded-full opacity-10"
        style={{
          width: "80px", height: "80px",
          background: theme.accent,
          bottom: "-20px", left: "20px",
        }}
      />

      {/* Diagonal accent line */}
      <div
        className="absolute w-1 h-32 opacity-30 -rotate-45"
        style={{ background: theme.accent, top: "10px", left: "40%" }}
      />

      {/* Flag emoji */}
      <div className="absolute top-4 left-4 text-4xl opacity-80 drop-shadow-lg">
        {theme.icon}
      </div>

      {/* Language label */}
      <div className="absolute bottom-4 left-4 right-4">
        <span
          className="inline-block text-white text-xs font-bold px-2.5 py-1 rounded-lg backdrop-blur-sm"
          style={{ background: `${theme.accent}40` }}
        >
          {language}
        </span>
      </div>

      {/* Small decorative dots */}
      <div className="absolute top-6 right-16 flex gap-1.5 opacity-40">
        <div className="w-1.5 h-1.5 rounded-full bg-white" />
        <div className="w-1.5 h-1.5 rounded-full bg-white" />
        <div className="w-1.5 h-1.5 rounded-full bg-white opacity-60" />
      </div>
    </div>
  );
}
