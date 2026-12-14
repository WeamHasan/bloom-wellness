import { prisma } from "@/lib/prisma";
import { UserRound, Calendar, Clock } from "lucide-react";
import { ClassCategory } from "../../../generated/prisma/enums";
import { formatStudioDate } from "@/lib/formatters/date-time";
import { formatStudioTime } from "@/lib/formatters/date-time";
import Link from "next/link";

const CATEGORY_LABELS: Record<ClassCategory, string> = {
  YOGA: "Yoga",
  PILATES: "Pilates",
  FITNESS: "Fitness",
};

export default async function Schedule() {
  const upcomingClasses = await prisma.class.findMany({
    where: {
      startTime: { gte: new Date() },
    },
    orderBy: {
      startTime: "asc",
    },
    select: {
      id: true,
      title: true,
      startTime: true,
      capacity: true,
      category: true,
      cancelledAt: true,
      instructor: {
        select: {
          name: true,
        },
      },
      _count: {
        select: {
          bookings: {
            where: {
              status: "BOOKED",
            },
          },
        },
      },
    },
  });

  return (
    <main className="min-h-screen w-full bg-emerald-50">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16">
        <section className="max-w-2xl space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight text-emerald-950">
            Class Schedule
          </h1>
          <p className="text-base leading-7 text-slate-700">
            Browse upcoming classes and choose a session that fits your
            schedule.
          </p>
        </section>

        {upcomingClasses.length === 0 ? (
          <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
            No upcoming classes are scheduled right now.
          </p>
        ) : (
          <ul className="grid list-none gap-6 p-0 md:grid-cols-2">
            {upcomingClasses.map((c) => {
              const activeBookings = c._count.bookings;
              const availableSpots = c.capacity - activeBookings;
              const isFull = availableSpots < 1;
              const isCancelled = c.cancelledAt !== null;

              const classDate = formatStudioDate.format(c.startTime);

              const classTime = formatStudioTime.format(c.startTime);

              return (
                <li
                  key={c.id}
                  className="rounded-xl border border-slate-300 bg-white p-6"
                >
                  <article className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-3">
                      {/* this paragraph should show yoga or fitness or pilates but how I do it ? */}
                      <p className="rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-900">
                        {CATEGORY_LABELS[c.category]}
                      </p>
                      {/* the spots left should be at the right corner, I try "flex self-end" but didn't work */}
                      <p
                        className={`text-right text-sm ${isCancelled ? "text-slate-700" : isFull ? "text-rose-700" : "text-emerald-900 bg-emerald-100 px-1 py-1 rounded-2xl"}`}
                      >
                        {isCancelled
                          ? "Class cancelled"
                          : `${availableSpots} ${availableSpots === 1 ? "spot" : "spots"} left`}
                      </p>
                    </div>

                    <Link
                      href={`/classes/${c.id}`}
                      className="rounded-sm text-emerald-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
                    >
                      <h2 className="text-xl font-semibold">{c.title}</h2>
                    </Link>
                    {/* here should be the date then the time of the course but I can't do it */}

                    <div className="flex items-center gap-2">
                      <Calendar size={18} className="text-slate-500" />
                      <p className="text-slate-700">{classDate}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock size={18} className="text-slate-500" />
                      <p className="text-slate-700">{classTime}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <UserRound size={18} className="text-slate-500" />
                      <p className="text-slate-700">{c.instructor.name}</p>
                    </div>

                    <hr className="my-2 border-t border-emerald-100" />

                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm text-slate-600">
                        {activeBookings}/{c.capacity} spots filled
                      </p>
                      {/* Available should be showed when (availableSpots > 0) as I think, otherwise show for example: filled or completed */}
                      <p
                        className={`${isCancelled ? "bg-slate-100 text-slate-700" : isFull ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-800"} rounded-full px-3 py-1 text-sm`}
                      >
                        {isCancelled
                          ? "Cancelled"
                          : isFull
                            ? "Full"
                            : "Available"}
                      </p>
                    </div>
                    {/* <button
                  className="bg-green-100 text-green-700 text-sm w-full self-center px-2 py-3 rounded-lg font-bold"
                >
                  Book Class
                </button> */}
                    <button
                      disabled={isFull || c.cancelledAt !== null}
                      className="w-full rounded-lg bg-slate-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-200 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
                    >
                      {c.cancelledAt !== null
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
