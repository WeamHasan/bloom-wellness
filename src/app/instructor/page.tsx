import { getMyClasses } from "@/lib/data/instructor";
import { formatStudioDate } from "@/lib/formatters/date-time";
import { formatStudioTime } from "@/lib/formatters/date-time";

export default async function InstructorPage() {
  const { instructor, instructorClasses } = await getMyClasses();

  return (
    <main className="min-h-screen w-full bg-orange-50 text-stone-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-12">
        <section className="max-w-2xl space-y-4">
          <h1 className="font-serif text-4xl leading-10 font-semibold tracking-tight text-cyan-950 sm:text-5xl sm:leading-14">
            Instructor {instructor.name} page
          </h1>
        </section>

        <section className="space-y-5">
          <h2 className="font-serif text-2xl leading-8 font-semibold text-cyan-950">My classes</h2>

          {instructorClasses.length === 0 ? (
            <p className="rounded-sm border border-slate-300 bg-white p-6 text-stone-900">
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
                    className="flex flex-col gap-3 rounded-sm border border-slate-300 bg-white p-6"
                  >
                    <h3 className="font-serif text-xl leading-7 font-semibold text-cyan-950">
                      {c.title}
                    </h3>
                    <p className="font-mono text-sm leading-5 tabular-nums text-slate-700">
                      Date: {classDate}
                    </p>
                    <p className="font-mono text-sm leading-5 tabular-nums text-slate-700">
                      Time: {classTime}
                    </p>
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
