import { requireAdmin } from "@/lib/auth-helpers";

export default async function AdminPage() {
    const admin = await requireAdmin();

    return (
        <main className="min-h-screen w-full bg-emerald-50">
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-16">
                <section className="max-w-2xl space-y-4">
                    <h1 className="text-4xl font-semibold tracking-tight text-emerald-950">
                        this is the admin page
                    </h1>
                    <p className="text-base leading-7 text-slate-700">
                        admin: {admin.name}
                    </p>
                </section>
            </div>
        </main>
    )
}
