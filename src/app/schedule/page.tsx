import { UserRound, Calendar, Clock } from "lucide-react";
import { ClassCategory } from "../../../generated/prisma/enums";
import { getUpcomingClasses } from "@/lib/data/classes";
import { formatStudioDate } from "@/lib/formatters/date-time";
import { formatStudioTime } from "@/lib/formatters/date-time";
import Link from "next/link";

const CATEGORY_LABELS: Record<ClassCategory, string> = {
  YOGA: "Yoga",
  PILATES: "Pilates",
  FITNESS: "Fitness",
};

export default async function Schedule() {
  const upcomingClasses = await getUpcomingClasses();

  return (
    <main className="min-h-screen w-full bg-orange-50 text-stone-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-12">
        <section className="max-w-2xl space-y-4">
          <h1 className="font-serif text-4xl leading-10 font-semibold tracking-tight text-cyan-950 sm:text-5xl sm:leading-14">
            Class Schedule
          </h1>
          <p className="font-sans text-base leading-6 text-slate-700">
            Browse upcoming classes and choose a session that fits your
            schedule.
          </p>
        </section>

        {upcomingClasses.length === 0 ? (
          <p className="rounded-sm border border-slate-300 bg-white p-6 text-stone-900">
            No upcoming classes are scheduled right now.
          </p>
        ) : (
          <ul className="grid list-none gap-6 p-0 md:grid-cols-2">
            {upcomingClasses.map((studioClass) => {
              const activeBookings = studioClass._count.bookings;
              const availableSpots = studioClass.capacity - activeBookings;
              const isFull = availableSpots < 1;
              const isCancelled = studioClass.cancelledAt !== null;

              const classDate = formatStudioDate.format(studioClass.startTime);

              const classTime = formatStudioTime.format(studioClass.startTime);

              return (
                <li
                  key={studioClass.id}
                  className="rounded-sm border border-slate-300 bg-white p-6"
                >
                  <article className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="border border-slate-300 bg-stone-100 px-3 py-1 text-sm font-bold text-orange-800">
                        {CATEGORY_LABELS[studioClass.category]}
                      </p>
                      <p
                        className={`rounded-full px-3 py-1 text-right text-sm font-medium ${isCancelled ? "bg-stone-100 text-slate-700" : isFull ? "bg-red-100 text-red-950" : "bg-emerald-100 text-emerald-950"}`}
                      >
                        {isCancelled
                          ? "Class cancelled"
                          : `${availableSpots} ${availableSpots === 1 ? "spot" : "spots"} left`}
                      </p>
                    </div>

                    <Link
                      href={`/classes/${studioClass.id}`}
                      className="rounded-sm text-cyan-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-950"
                    >
                      <h2 className="font-serif text-xl leading-7 font-semibold">
                        {studioClass.title}
                      </h2>
                    </Link>

                    <div className="flex items-center gap-2">
                      <Calendar size={18} className="text-slate-500" />
                      <p className="font-mono text-sm leading-5 tabular-nums text-slate-700">
                        {classDate}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock size={18} className="text-slate-500" />
                      <p className="font-mono text-sm leading-5 tabular-nums text-slate-700">
                        {classTime}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <UserRound size={18} className="text-slate-500" />
                      <p className="font-sans text-sm leading-5 text-slate-700">
                        {studioClass.instructor.name}
                      </p>
                    </div>

                    <hr className="my-2 border-t border-slate-300" />

                    <div className="flex items-center justify-between gap-3">
                      <p className="font-sans text-sm leading-5 text-slate-700">
                        {activeBookings}/{studioClass.capacity} spots filled
                      </p>
                      <p
                        className={`rounded-full px-3 py-1 text-sm font-medium ${isCancelled ? "bg-stone-100 text-slate-700" : isFull ? "bg-red-100 text-red-950" : "bg-emerald-100 text-emerald-950"}`}
                      >
                        {isCancelled
                          ? "Cancelled"
                          : isFull
                            ? "Full"
                            : "Available"}
                      </p>
                    </div>
                    <button
                      disabled={isFull || studioClass.cancelledAt !== null}
                      className="w-full rounded-sm bg-cyan-950 px-6 py-3 font-sans text-sm font-medium text-white transition-colors duration-150 hover:bg-cyan-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-950 disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-slate-500"
                    >
                      {studioClass.cancelledAt !== null
                        ? "Class is Cancelled"
                        : isFull
                          ? "Class Full"
                          : "Book Class"}
                    </button>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
