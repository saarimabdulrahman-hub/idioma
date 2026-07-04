import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function StudentsPage() {
  const session = await auth();
  const userId = (session?.user as any).id;

  const enrollments = await prisma.enrollment.findMany({
    where: { course: { instructorId: userId } },
    include: {
      user: { select: { id: true, name: true, email: true } },
      course: { select: { id: true, title: true } },
    },
    orderBy: { purchasedAt: "desc" },
  }).catch(() => []);

  const uniqueStudents = new Map<string, typeof enrollments[0]>();
  for (const e of enrollments) {
    if (!uniqueStudents.has(e.userId)) uniqueStudents.set(e.userId, e);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Students</h1>
      <p className="text-slate-400 mb-6">{uniqueStudents.size} unique students</p>

      {enrollments.length === 0 ? (
        <div className="bg-navy-900 border border-navy-800 rounded-lg p-12 text-center">
          <p className="text-slate-400">No students yet.</p>
        </div>
      ) : (
        <div className="bg-navy-900 border border-navy-800 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy-800 text-left text-slate-400">
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Enrolled</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((e) => (
                <tr key={e.id} className="border-b border-navy-800/50">
                  <td className="px-4 py-3">
                    <p className="font-medium">{e.user.name || "Anonymous"}</p>
                    <p className="text-slate-500 text-xs">{e.user.email}</p>
                  </td>
                  <td className="px-4 py-3">{e.course.title}</td>
                  <td className="px-4 py-3 text-slate-400">
                    {new Date(e.purchasedAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
