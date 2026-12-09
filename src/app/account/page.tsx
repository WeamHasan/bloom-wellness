import { requireUser } from "@/lib/auth-helpers";

export default async function AccountPage() {
  const user = await requireUser();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-4 px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-800">Your account</h1>
      <p className="text-slate-600">
        You are signed in as {user.name ?? user.email ?? "a Bloom member"}.
      </p>
    </main>
  );
}