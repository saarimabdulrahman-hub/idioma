import { Icon } from "@/components/ui/Icons";

interface StatsCardsProps {
  enrolledCourses: number;
  dueCards: number;
  completedLessons: number;
  avgScore: number;
}

export function StatsCards({ enrolledCourses, dueCards, completedLessons, avgScore }: StatsCardsProps) {
  const stats = [
    { label: "Enrolled Courses", value: enrolledCourses, icon: "book" as const, color: "from-blue-500/10 to-blue-600/5 border-blue-500/20" },
    { label: "Cards Due Today", value: dueCards, icon: "flashcard" as const, color: "from-amber-500/10 to-amber-600/5 border-amber-500/20" },
    { label: "Lessons Done", value: completedLessons, icon: "check" as const, color: "from-green-500/10 to-green-600/5 border-green-500/20" },
    { label: "Avg Quiz Score", value: `${avgScore}%`, icon: "star" as const, color: "from-purple-500/10 to-purple-600/5 border-purple-500/20" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className={`bg-gradient-to-br ${s.color} bg-navy-900/80 border rounded-2xl p-5 backdrop-blur-sm`}
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">{s.label}</p>
            <Icon name={s.icon} className="w-4 h-4 text-slate-500" />
          </div>
          <p className="text-3xl font-extrabold tracking-tight">{s.value}</p>
        </div>
      ))}
    </div>
  );
}
