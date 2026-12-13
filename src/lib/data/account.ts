import { requireUser } from "../auth-helpers";
import { prisma } from "../prisma";

export async function getMyBookings() {
    const user = await requireUser();

    const userBookings = await prisma.booking.findMany({
        where: {
            userId: user.id
        },
        select: {
            id: true,
            status: true,
            class: {
                select: {
                    id: true,
                    title: true,
                    startTime: true
                }
            }
        }
    });

    return {
        user,
        userBookings
    }
}