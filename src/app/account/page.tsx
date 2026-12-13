import { logoutAction } from "@/lib/actions/authActions";
import { getMyBookings } from "@/lib/data/account";
import { formatStudioDate } from "@/lib/formatters/date-time";
import { formatStudioTime } from "@/lib/formatters/date-time";

export default async function AccountPage() {
  const { user, userBookings } = await getMyBookings();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-4 px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-800">Your account</h1>
      <p className="text-slate-600">
        You are signed in as {user.name ?? user.email ?? "a Bloom member"}.
      </p>

      <section>
        <h2>My bookings</h2>

        {userBookings.length === 0 ? (
          <p>You have no bookings yet.</p>
        ) : (
          <ul>
            {userBookings.map((booking) => {
              const classDate = formatStudioDate.format(
                booking.class.startTime,
              );
              const classTime = formatStudioTime.format(
                booking.class.startTime,
              );

              return (
                <li key={booking.id}>
                  <h3>{booking.class.title}</h3>
                  <p>Date: {classDate}</p>
                  <p>Time: {classTime}</p>
                  <p className="capitalize">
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
