interface StatsCardsProps {
  enrolledCourses: number;
  dueCards: number;
  completedLessons: number;
  avgScore: number;
}

export function StatsCards({
  enrolledCourses,
  dueCards,
  completedLessons,
  avgScore,
}: StatsCardsProps) {
  const stats = [
    { label: "Enrolled Courses", value: enrolledCourses, icon: "📚" },
    { label: "Cards Due Today", value: dueCards, icon: "🃏" },
    { label: "Lessons Done", value: completedLessons, icon: "✅" },
    { label: "Avg Quiz Score", value: `${avgScore}%`, icon: "🎯" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="bg-zinc-900 border border-zinc-800 rounded-lg p-5"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-zinc-400 text-sm">{s.label}</p>
            <span className="text-xl">{s.icon}</span>
          </div>
          <p className="text-3xl font-bold">{s.value}</p>
        </div>
      ))}
    </div>
  );
}
