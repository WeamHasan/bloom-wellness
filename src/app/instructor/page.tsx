import { getMyClasses } from "@/lib/data/instructor";
import { formatStudioDate } from "@/lib/formatters/date-time";
import { formatStudioTime } from "@/lib/formatters/date-time";

export default async function InstructorPage() {
  const { instructor, instructorClasses } = await getMyClasses();

  return (
    <main className="min-h-screen w-full bg-emerald-50">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-16">
        <section className="max-w-2xl space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight text-emerald-950">
            Instructor {instructor.name} page
          </h1>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-semibold text-emerald-950">My classes</h2>

          {instructorClasses.length === 0 ? (
            <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
              You have no classes yet.
            </p>
          ) : (
            <ul className="grid list-none gap-6 p-0 md:grid-cols-2">
              {instructorClasses.map((c) => {
                const classDate = formatStudioDate.format(c.startTime);
                const classTime = formatStudioTime.format(c.startTime);

                return (
                  <li
                    key={c.id}
                    className="flex flex-col gap-3 rounded-xl border border-slate-300 bg-white p-6"
                  >
                    <h3 className="text-xl font-semibold text-emerald-950">
                      {c.title}
                    </h3>
                    <p className="text-slate-700">Date: {classDate}</p>
                    <p className="text-slate-700">Time: {classTime}</p>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
