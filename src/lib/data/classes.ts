import "server-only";
import { prisma } from "../prisma";

export async function getUpcomingClasses(limit?: number) {
  return prisma.class.findMany({
    where: {
      startTime: { gte: new Date() },
    },
    orderBy: {
      startTime: "asc",
    },
    ...(limit !== undefined ? { take: limit } : {}),
    select: {
      id: true,
      title: true,
      startTime: true,
      durationMins: true,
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
}

export async function getClassDetails(classId: string) {
   const classDetails = await prisma.class.findUnique({
    where: {
        id: classId
    },
    select: {
        id: true,
        title: true,
        description: true,
        category: true,
        capacity: true,
        startTime: true,
        durationMins: true,
        cancelledAt: true,
        instructor: {
            select: {
                name: true
            }
        },
        _count: {
            select: {
                bookings: {
                    where: {
                        status: {
                            in: ["BOOKED", "ATTENDED", "NO_SHOW"]
                        }
                    }
                }
            }
        }
    }
   });

   if (!classDetails) return null;

   return classDetails;
}
