import { logoutAction } from "@/lib/actions/authActions";
import { getMyBookings } from "@/lib/data/account";
import { formatStudioDate } from "@/lib/formatters/date-time";
import { formatStudioTime } from "@/lib/formatters/date-time";

export default async function AccountPage() {
  const { user, userBookings } = await getMyBookings();

  return (
    <main className="min-h-screen w-full bg-orange-50 text-stone-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-12">
        <section className="max-w-2xl space-y-4">
          <h1 className="font-serif text-4xl leading-10 font-semibold tracking-tight text-cyan-950 sm:text-5xl sm:leading-14">
            Your account
          </h1>
          <p className="font-sans text-base leading-6 text-slate-700">
            You are signed in as {user.name ?? user.email ?? "a Bloom member"}.
          </p>
        </section>

        <section className="space-y-5">
          <h2 className="font-serif text-2xl leading-8 font-semibold text-cyan-950">
            My bookings
          </h2>

          {userBookings.length === 0 ? (
            <p className="rounded-sm border border-slate-300 bg-white p-6 text-stone-900">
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
                    className="flex flex-col gap-3 rounded-sm border border-slate-300 bg-white p-6"
                  >
                    <h3 className="font-serif text-xl leading-7 font-semibold text-cyan-950">
                      {booking.class.title}
                    </h3>
                    <p className="font-mono text-sm leading-5 tabular-nums text-slate-700">
                      Date: {classDate}
                    </p>
                    <p className="font-mono text-sm leading-5 tabular-nums text-slate-700">
                      Time: {classTime}
                    </p>
                    <p className="font-sans text-sm leading-5 text-slate-700">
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
            className="rounded-sm bg-cyan-950 px-6 py-3 font-sans text-sm font-medium text-white transition-colors duration-150 hover:bg-cyan-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-950"
          >
            Logout
          </button>
        </form>
      </div>
    </main>
  );
}
