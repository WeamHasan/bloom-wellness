import { requireInstructor } from "@/lib/auth-helpers";

export default async function InstructorPage() {
    const instructor = await requireInstructor();

    return(
        <main>
            <h1>Instructor {instructor.name} page</h1>
        </main>
    )
}