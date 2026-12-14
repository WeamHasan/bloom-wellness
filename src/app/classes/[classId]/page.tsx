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
    <main className="min-h-screen w-full bg-emerald-50">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-16">
        <Link
          href="/schedule"
          className="w-fit rounded-sm text-sm font-semibold text-emerald-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
        >
          Back to Schedule
        </Link>

        <section className="space-y-5 rounded-xl border border-slate-300 bg-white p-6 sm:p-8">
          <h1 className="text-4xl font-semibold tracking-tight text-emerald-950">
            {classDetails.title}
          </h1>
          <p className="max-w-3xl leading-7 text-slate-700">
            {classDetails.description}
          </p>
          <p className="text-slate-700">
            Instructor: {classDetails.instructor.name}
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-xl border border-slate-300 bg-white p-6">
            <h2 className="text-xl font-semibold text-emerald-950">
              Class details
            </h2>
            <p className="leading-7 text-slate-700">
              Date &amp; Time: {classDate} · {classTime} Cairo
            </p>
            <p className="leading-7 text-slate-700">
              Duration: {classDetails.durationMins} minutes
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-slate-300 bg-white p-6">
            <h2 className="text-xl font-semibold text-emerald-950">
              Availability
            </h2>
            {isClassCancelled ? (
              <p className="w-fit rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                Cancelled
              </p>
            ) : isClassFull ? (
              <p className="w-fit rounded-full bg-rose-100 px-3 py-1 text-sm text-rose-700">
                Full
              </p>
            ) : (
              <p className="w-fit rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-900">
                {availableSpots} {availableSpots === 1 ? "spot" : "spots"} left
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
