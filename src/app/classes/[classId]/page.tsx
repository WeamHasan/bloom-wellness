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
    <main>
        <Link href="/schedule">
            <p>Back to Schedule</p>
        </Link>
      <section>
        <h1>{classDetails.title}</h1>
        <p>{classDetails.description}</p>
        <section>Instructor: {classDetails.instructor.name}</section>
      </section>
      <section>
        <p>
          Date & Time: {classDate} . {classTime} Cairo
        </p>
        <p>Duration: {classDetails.durationMins} minutes</p>
        <div>
            <p>Availability:</p>
            {isClassCancelled ? (
                <p className="text-red-700">Cancelled</p>
            ): (isClassFull ? (
                <p className="text-red-700">Full</p>
            ): (
                <p className="text-green-700">{availableSpots} {availableSpots === 1 ? "spot" : "spots"} left</p>
            ))}
        </div>
      </section>
    </main>
  );
}
