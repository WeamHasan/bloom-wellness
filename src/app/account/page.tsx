import { logoutAction } from "@/lib/actions/authActions";
import { requireUser } from "@/lib/auth-helpers";

export default async function AccountPage() {
  const user = await requireUser();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-4 px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-800">Your account</h1>
      <p className="text-slate-600">
        You are signed in as {user.name ?? user.email ?? "a Bloom member"}.
      </p>

      <form action={logoutAction}>
        <button
            type="submit"
            className="
            border border-slate-300 rounded-lg
            font-bold
            px-2 py-1
            bg-red-600 text-white
            hover:bg-red-700
            active:scale-95"
        >
            Logout
        </button>
      </form>
    </main>
  );
}