import { auth } from "@/lib/auth";
import { Icon } from "@/components/ui/Icons";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await auth();

  // Placeholder data (DB needs fixing, using hardcoded for now)
  const enrollments = 0;
  const dueCards = 0;
  const recentEnrollments: any[] = [];

  return (
    <div className="max-w-4xl">
      {/* Welcome */}
      <div className="mb-10">
        <p className="text-sm text-slate-500 font-medium mb-1">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight">
          Welcome back{session?.user?.name ? `, ${session.user.name.split(" ")[0]}` : ""} 👋
        </h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          {
            label: "Enrolled",
            value: enrollments,
            sub: "courses",
            icon: "book" as const,
            color: "bg-blue-500/10 text-blue-400 border-blue-500/20",
          },
          {
            label: "Due Today",
            value: dueCards,
            sub: "cards",
            icon: "flashcard" as const,
            color: "bg-amber-500/10 text-amber-400 border-amber-500/20",
          },
          {
            label: "Streak",
            value: 7,
            sub: "days",
            icon: "star" as const,
            color: "bg-red-500/10 text-red-400 border-red-500/20",
          },
          {
            label: "Minutes",
            value: 340,
            sub: "this week",
            icon: "clock" as const,
            color: "bg-green-500/10 text-green-400 border-green-500/20",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`${stat.color} border rounded-2xl p-5 bg-navy-900/40 backdrop-blur-sm`}
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold uppercase tracking-wider opacity-70">
                {stat.label}
              </p>
              <Icon name={stat.icon} className="w-4 h-4 opacity-60" />
            </div>
            <p className="text-3xl font-extrabold tracking-tight">{stat.value}</p>
            <p className="text-xs opacity-60 mt-0.5">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Two columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Continue Learning */}
        <div className="bg-navy-900/40 backdrop-blur-sm border border-navy-800/30 rounded-2xl p-6">
          <h2 className="text-lg font-bold mb-1">Continue Learning</h2>
          <p className="text-sm text-slate-500 mb-5">Pick up where you left off</p>

          {recentEnrollments.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-navy-800 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Icon name="search" className="w-5 h-5 text-slate-500" />
              </div>
              <p className="text-slate-400 text-sm mb-4">No courses enrolled yet</p>
              <Link
                href="/marketplace"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-semibold px-5 py-2 rounded-xl transition-all text-sm"
              >
                Discover Courses
                <Icon name="arrow-right" className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentEnrollments.map((enrollment) => (
                <Link
                  key={enrollment.id}
                  href={`/dashboard/my-courses/${enrollment.courseId}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy-800 to-navy-700 flex items-center justify-center text-lg shrink-0">
                    📚
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm group-hover:text-red-400 transition-colors truncate">
                      {enrollment.course.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {enrollment.course.language} · Level {enrollment.course.level}
                    </p>
                  </div>
                  <Icon name="chevron-right" className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Daily Review */}
        <div className="bg-navy-900/40 backdrop-blur-sm border border-navy-800/30 rounded-2xl p-6">
          <h2 className="text-lg font-bold mb-1">Daily Review</h2>
          <p className="text-sm text-slate-500 mb-5">Keep your memory fresh</p>

          {dueCards > 0 ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-amber-500/10 rounded-3xl flex items-center justify-center mx-auto mb-4">
                <Icon name="flashcard" className="w-7 h-7 text-amber-400" />
              </div>
              <p className="text-3xl font-extrabold text-amber-400">{dueCards}</p>
              <p className="text-sm text-slate-400 mt-1 mb-5">flashcards due today</p>
              <Link
                href="/dashboard/flashcards"
                className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold px-5 py-2.5 rounded-xl transition-all text-sm"
              >
                Start Review
                <Icon name="arrow-right" className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Icon name="check" className="w-5 h-5 text-green-400" />
              </div>
              <p className="text-slate-400 text-sm">All caught up! 🎉</p>
              <p className="text-slate-600 text-xs mt-1">Come back tomorrow</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
