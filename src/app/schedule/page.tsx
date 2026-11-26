import { prisma } from "@/lib/prisma";
import { UserRound, Calendar, Clock } from "lucide-react";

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
      instructor: {
        select: {
          name: true,
        },
      },
      _count: {
        select: {
          bookings: {
            where: {
              status: "BOOKED"
            },
          },
        },
      },
    },
  });

  return (
    <main className="w-full mx-auto max-w-275 px-4 py-8 min-h-screen">
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {upcomingClasses.map((c) => {
          const activeBookings = c._count.bookings;
          const availableSpots = c.capacity - activeBookings;

          const classDate = new Intl.DateTimeFormat("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            timeZone: "Africa/Cairo",
          }).format(c.startTime);

          const classTime = new Intl.DateTimeFormat("en-US", {
            hour: "numeric",
            minute: "2-digit",
            timeZone: "Africa/Cairo",
          }).format(c.startTime);

          console.log(c);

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
                  <p className="bg-green-100 px-2 rounded-full text-green-700 text-sm">{c.category.charAt(0) + c.category.slice(1).toLowerCase()}</p>
                  {/* the spots left should be at the right corner, I try "flex self-end" but didn't work */}
                  {availableSpots < 1 ? (
                    <p className="text-sm text-red-700">{availableSpots} spots left</p>
                  ) : (
                    <p className="text-sm text-green-700">{availableSpots} spots left</p>
                  )} 
                </div>
                <h3 className="font-bold">{c.title}</h3>
                {/* here should be the date then the time of the course but I can't do it */}

                <div className="flex items-center gap-2">
                    <Calendar size={18} className="text-slate-600"/>
                    <p className="">{classDate}</p>
                </div>

                <div className="flex items-center gap-2">
                    <Clock size={18} className="text-slate-600"/>
                    <p className="">{classTime}</p>
                </div>

                <div className="flex items-center gap-2">
                  <UserRound size={18} className="text-slate-600"/>
                  <p className="">{c.instructor.name}</p>
                </div>

                <hr className="my-2 border-t border-slate-200" />

                <div className="flex items-center justify-between">
                  <p>
                    {activeBookings}/{c.capacity} spots filled
                  </p>
                  {/* Available should be showed when (availableSpots > 0) as I think, otherwise show for example: filled or completed */}
                  {availableSpots > 0 ? (
                    <p className="bg-green-100 px-2 rounded-full text-green-700 text-sm">
                      Available
                    </p>
                  ) : (
                    <p className="rounded-full bg-red-100 px-2 py-1 text-sm text-red-700">Full</p>
                  )}
                </div>
                <button 
                  className="bg-green-100 text-green-700 text-sm w-full self-center px-2 py-3 rounded-lg font-bold"
                >
                  Book Class
                </button>
              </article>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
