import { getClassDetails } from "@/lib/data/classes";
import { notFound } from "next/navigation";
import { formatStudioDate } from "@/lib/formatters/date-time";
import { formatStudioTime } from "@/lib/formatters/date-time";
import Link from "next/link";

type props = {
  params: Promise<{
    classId: string;
  }>;
};

export default async function ClassDetailsPage({ params }: props) {
  const classId = (await params).classId;
  const classDetails = await getClassDetails(classId);

  if (classDetails === null) return notFound();

  const classDate = formatStudioDate.format(classDetails.startTime);

  const classTime = formatStudioTime.format(classDetails.startTime);

  const activeBookings = classDetails._count.bookings;
  const availableSpots = classDetails.capacity - activeBookings;

  const isClassFull = availableSpots < 1;
  const isClassCancelled = classDetails.cancelledAt;

  return (
    <main className="min-h-screen w-full bg-orange-50 text-stone-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12">
        <Link
          href="/schedule"
          className="w-fit rounded-sm text-sm font-medium text-cyan-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-950"
        >
          Back to Schedule
        </Link>

        <section className="space-y-5 rounded-sm border border-slate-300 bg-white p-6 sm:p-8">
          <h1 className="font-serif text-4xl leading-10 font-semibold tracking-tight text-cyan-950 sm:text-5xl sm:leading-14">
            {classDetails.title}
          </h1>
          <p className="max-w-3xl font-sans text-base leading-6 text-slate-700">
            {classDetails.description}
          </p>
          <p className="font-sans text-base leading-6 text-slate-700">
            Instructor: {classDetails.instructor.name}
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-sm border border-slate-300 bg-white p-6">
            <h2 className="font-serif text-xl leading-7 font-semibold text-cyan-950">
              Class details
            </h2>
            <p className="font-mono text-sm leading-5 tabular-nums text-slate-700">
              Date &amp; Time: {classDate} · {classTime} Cairo
            </p>
            <p className="font-sans text-sm leading-5 text-slate-700">
              Duration: {classDetails.durationMins} minutes
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-sm border border-slate-300 bg-white p-6">
            <h2 className="font-serif text-xl leading-7 font-semibold text-cyan-950">
              Availability
            </h2>
            {isClassCancelled ? (
              <p className="w-fit rounded-full bg-stone-100 px-3 py-1 text-sm font-medium text-slate-700">
                Cancelled
              </p>
            ) : isClassFull ? (
              <p className="w-fit rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-950">
                Full
              </p>
            ) : (
              <p className="w-fit rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-950">
                {availableSpots} {availableSpots === 1 ? "spot" : "spots"} left
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
