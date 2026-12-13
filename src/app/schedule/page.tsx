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
    <main className="w-full mx-auto max-w-275 px-4 py-8 min-h-screen">
      <h1 className="text-2xl font-bold text-center mb-8">Class Schedule</h1>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {upcomingClasses.map((c) => {
          const activeBookings = c._count.bookings;
          const availableSpots = c.capacity - activeBookings;
          const isFull = availableSpots < 1;

          const classDate = formatStudioDate.format(c.startTime);

          const classTime = formatStudioTime.format(c.startTime);

          return (
            <li
              key={c.id}
              className="
                border rounded-lg border-slate-200
                px-2 py-4"
            >
              <article className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  {/* this paragraph should show yoga or fitness or pilates but how I do it ? */}
                  <p className="bg-green-100 px-3 py-1 rounded-full text-green-700 text-sm">
                    {CATEGORY_LABELS[c.category]}
                  </p>
                  {/* the spots left should be at the right corner, I try "flex self-end" but didn't work */}
                  <p
                    className={`text-sm ${isFull ? "text-red-700" : "text-green-700"}`}
                  >
                    {availableSpots} {availableSpots === 1 ? "spot" : "spots"}{" "}
                    left
                  </p>
                </div>

                <Link href={`/classes/${c.id}`}>
                  <h2 className="font-bold">{c.title}</h2>
                </Link>
                {/* here should be the date then the time of the course but I can't do it */}

                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-slate-600" />
                  <p className="">{classDate}</p>
                </div>

                <div className="flex items-center gap-2">
                  <Clock size={18} className="text-slate-600" />
                  <p className="">{classTime}</p>
                </div>

                <div className="flex items-center gap-2">
                  <UserRound size={18} className="text-slate-600" />
                  <p className="">{c.instructor.name}</p>
                </div>

                <hr className="my-2 border-t border-slate-200" />

                <div className="flex items-center justify-between">
                  <p>
                    {activeBookings}/{c.capacity} spots filled
                  </p>
                  {/* Available should be showed when (availableSpots > 0) as I think, otherwise show for example: filled or completed */}
                  <p
                    className={`${isFull ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"} rounded-full px-3 py-1 text-sm`}
                  >
                    {isFull ? "Full" : "Available"}
                  </p>
                </div>
                {/* <button 
                  className="bg-green-100 text-green-700 text-sm w-full self-center px-2 py-3 rounded-lg font-bold"
                >
                  Book Class
                </button> */}
                <button
                  disabled={isFull || c.cancelledAt !== null}
                  className="
                  w-full self-center rounded-lg bg-green-100 px-2 py-3 text-sm font-bold text-green-700 
                  hover:bg-green-200
                  active:scale-95
                  disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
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
    </main>
  );
}
