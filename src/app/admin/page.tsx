import { requireAdmin } from "@/lib/auth-helpers";

export default async function AdminPage() {
    const admin = await requireAdmin();

    return (
        <main className="min-h-screen w-full bg-orange-50 text-stone-900">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-12">
                <section className="max-w-2xl space-y-4">
                    <h1 className="font-serif text-4xl leading-10 font-semibold tracking-tight text-cyan-950 sm:text-5xl sm:leading-14">
                        this is the admin page
                    </h1>
                    <p className="font-sans text-base leading-6 text-slate-700">
                        admin: {admin.name}
                    </p>
                </section>
            </div>
        </main>
    )
}
