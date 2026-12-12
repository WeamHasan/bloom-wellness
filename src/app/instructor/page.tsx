import { getMyClasses } from "@/lib/data/instructor";

const classDateTimeFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Africa/Cairo",
});

export default async function InstructorPage() {
    const {instructor, instructorClasses} = await getMyClasses();

    return(
        <main>
            <h1>Instructor {instructor.name} page</h1>

            <section>
                <h2>My classes</h2>

                {instructorClasses.length === 0 ? (
                    <p>You have no classes yet.</p>
                ) : (
                    <ul>
                        {instructorClasses.map((c) => (
                            <li key={c.id}>
                                <h3>{c.title}</h3>
                                <p>Start: {classDateTimeFormatter.format(c.startTime)}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </main>
    )
}