import { logoutAction } from "@/lib/actions/authActions";
import { getMyBookings } from "@/lib/data/account";
import { formatStudioDate } from "@/lib/formatters/date-time";
import { formatStudioTime } from "@/lib/formatters/date-time";

export default async function AccountPage() {
  const { user, userBookings } = await getMyBookings();

  return (
    <main className="min-h-screen w-full bg-emerald-50">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-16">
        <section className="max-w-2xl space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight text-emerald-950">
            Your account
          </h1>
          <p className="text-base leading-7 text-slate-700">
            You are signed in as {user.name ?? user.email ?? "a Bloom member"}.
          </p>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-semibold text-emerald-950">
            My bookings
          </h2>

          {userBookings.length === 0 ? (
            <p className="rounded-xl border border-slate-300 bg-white p-6 text-emerald-950">
              You have no bookings yet.
            </p>
          ) : (
            <ul className="grid list-none gap-6 p-0 md:grid-cols-2">
              {userBookings.map((booking) => {
                const classDate = formatStudioDate.format(
                  booking.class.startTime,
                );
                const classTime = formatStudioTime.format(
                  booking.class.startTime,
                );

                return (
                  <li
                    key={booking.id}
                    className="flex flex-col gap-3 rounded-xl border border-slate-300 bg-white p-6"
                  >
                    <h3 className="text-xl font-semibold text-emerald-950">
                      {booking.class.title}
                    </h3>
                    <p className="text-slate-700">Date: {classDate}</p>
                    <p className="text-slate-700">Time: {classTime}</p>
                    <p className="text-slate-700">
                      Status: {booking.status.replace(/_/g, " ").toLowerCase()}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <form action={logoutAction}>
          <button
            type="submit"
            className="rounded-lg bg-slate-700 px-4 py-3 font-semibold text-white transition-colors hover:bg-emerald-200 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 active:scale-[0.98]"
          >
            Logout
          </button>
        </form>
      </div>
    </main>
  );
}
