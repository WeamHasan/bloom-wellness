import { getMyClasses } from "@/lib/data/instructor";
import { formatStudioDate } from "@/lib/formatters/date-time";
import { formatStudioTime } from "@/lib/formatters/date-time";

export default async function InstructorPage() {
  const { instructor, instructorClasses } = await getMyClasses();

  return (
    <main>
      <h1>Instructor {instructor.name} page</h1>

      <section>
        <h2>My classes</h2>

        {instructorClasses.length === 0 ? (
          <p>You have no classes yet.</p>
        ) : (
          <ul>
            {instructorClasses.map((c) => {
              const classDate = formatStudioDate.format(c.startTime);
              const classTime = formatStudioTime.format(c.startTime);

              return (
                <li key={c.id}>
                  <h3>{c.title}</h3>
                  <p>Date: {classDate}</p>
                  <p>Time: {classTime}</p>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}
