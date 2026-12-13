import { requireInstructor } from "../auth-helpers";
import { prisma } from "../prisma";

export async function getMyClasses() {
    const instructor = await requireInstructor();

    const instructorClasses = await prisma.class.findMany({
        where: {
            instructorId: instructor.id
        },
        select: {
            id: true,
            title: true,
            startTime: true
        }
    });

    return {
        instructor,
        instructorClasses
    }
}