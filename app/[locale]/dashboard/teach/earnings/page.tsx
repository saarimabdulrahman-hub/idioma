import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function EarningsPage() {
  const session = await auth();
  const userId = (session?.user as any).id;

  const courses = await prisma.course.findMany({
    where: { instructorId: userId },
    include: {
      _count: { select: { enrollments: true } },
      enrollments: { select: { price: true, purchasedAt: true } },
    },
  }).catch(() => []);

  const totalRevenue = courses.reduce(
    (sum, c) => sum + c.enrollments.reduce((s, e) => s + e.price, 0),
    0
  );
  const platformFee = totalRevenue * 0.15;
  const yourEarnings = totalRevenue * 0.85;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Earnings</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: "Total Revenue", value: `$${(totalRevenue / 100).toFixed(2)}`, icon: "💰" },
          { label: "Your Earnings (85%)", value: `$${(yourEarnings / 100).toFixed(2)}`, icon: "💵" },
          { label: "Platform Fee (15%)", value: `$${(platformFee / 100).toFixed(2)}`, icon: "🏢" },
        ].map((s) => (
          <div key={s.label} className="bg-navy-900 border border-navy-800 rounded-lg p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-400 text-sm">{s.label}</p>
              <span className="text-xl">{s.icon}</span>
            </div>
            <p className="text-3xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-4">Revenue by Course</h2>
      <div className="bg-navy-900 border border-navy-800 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-navy-800 text-left text-slate-400">
              <th className="px-4 py-3">Course</th>
              <th className="px-4 py-3">Students</th>
              <th className="px-4 py-3">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => {
              const rev = course.enrollments.reduce((s, e) => s + e.price, 0);
              return (
                <tr key={course.id} className="border-b border-navy-800/50">
                  <td className="px-4 py-3">{course.title}</td>
                  <td className="px-4 py-3">{course._count.enrollments}</td>
                  <td className="px-4 py-3">${(rev / 100).toFixed(2)}</td>
                </tr>
              );
            })}
            {courses.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-slate-400">
                  No revenue yet. Publish a course to start earning.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
