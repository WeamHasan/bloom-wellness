import { requireAdmin } from "@/lib/auth-helpers";

export default async function AdminPage() {
    const admin = await requireAdmin();

    return (
        <main>
            <h1>this is the admin page</h1>
            <p>admin: {admin.name}</p>
        </main>
    )
}