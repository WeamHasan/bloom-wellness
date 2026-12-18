import Image from "next/image";
import Link from "next/link";
import type { ClassCategory } from "../../generated/prisma/enums";
import { getUpcomingClasses } from "@/lib/data/classes";
import { getActivePackages } from "@/lib/data/packages";
import { formatCurrencyEGP } from "@/lib/formatters/currency";
import { formatStudioDate, formatStudioTime } from "@/lib/formatters/date-time";

const CATEGORY_LABELS: Record<ClassCategory, string> = {
  YOGA: "Yoga",
  PILATES: "Pilates",
  FITNESS: "Fitness",
};

const primaryLinkClassName =
  "inline-flex items-center justify-center rounded-sm border border-cyan-950 bg-cyan-950 px-6 py-3 font-sans text-sm font-medium text-white transition-colors duration-150 hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-950";

const secondaryLinkClassName =
  "inline-flex items-center justify-center rounded-sm border border-slate-500 bg-white px-6 py-3 font-sans text-sm font-medium text-slate-800 transition-colors duration-150 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-950";

export default async function Home() {
  const [upcomingClasses, activePackages] = await Promise.all([
    getUpcomingClasses(4),
    getActivePackages(),
  ]);
  const highlightedPackages = [
    activePackages.find((pack) => pack.type === "CLASS_PACK"),
    activePackages.find((pack) => pack.type === "UNLIMITED_SUBSCRIPTION"),
  ].filter((pack) => pack !== undefined);

  return (
    <main className="bg-orange-50 text-stone-900">
      <section className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-6 py-12 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <p className="font-mono text-sm leading-5 text-orange-800">
            Yoga, Pilates and Fitness
          </p>
          <h1 className="max-w-2xl font-serif text-4xl leading-10 font-semibold tracking-tight text-cyan-950 sm:text-5xl sm:leading-14">
            Calm movement, on your schedule.
          </h1>
          <p className="max-w-prose font-sans text-base leading-6 text-slate-700">
            Browse upcoming classes, check Cairo-local times and availability,
            then explore the package options that fit your practice.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link href="/schedule" className={primaryLinkClassName}>
              Browse class schedule
            </Link>
            <Link href="/packages" className={secondaryLinkClassName}>
              View packages
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-4 border-t border-slate-300 pt-5">
            <div>
              <p className="font-sans text-sm leading-5 font-medium text-cyan-950">
                Three class types
              </p>
              <p className="mt-1 font-sans text-xs leading-4 text-slate-700">
                Yoga, Pilates, Fitness
              </p>
            </div>
            <div>
              <p className="font-sans text-sm leading-5 font-medium text-cyan-950">
                Cairo-local times
              </p>
              <p className="mt-1 font-sans text-xs leading-4 text-slate-700">
                Africa/Cairo timezone
              </p>
            </div>
            <div>
              <p className="font-sans text-sm leading-5 font-medium text-cyan-950">
                Live availability
              </p>
              <p className="mt-1 font-sans text-xs leading-4 text-slate-700">
                See open class spots
              </p>
            </div>
          </div>
        </div>

        <figure className="overflow-hidden rounded-sm border border-slate-300 bg-white lg:col-span-6">
          <Image
            src="/images/yoga-hero.jpg"
            alt="A yoga instructor guiding a student through a floor pose in a bright studio."
            width={6000}
            height={4000}
            sizes="(min-width: 1024px) 50vw, 100vw"
            preload
            className="h-auto w-full rounded-sm"
          />
        </figure>
      </section>

      <section className="border-y border-slate-300 bg-stone-100">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl leading-9 font-semibold text-cyan-950">
                Upcoming classes
              </h2>
              <p className="mt-2 font-sans text-sm leading-5 text-slate-700">
                All class times are shown in Africa/Cairo.
              </p>
            </div>
            <Link
              href="/schedule"
              className="rounded-sm font-sans text-sm font-medium text-cyan-950 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-950"
            >
              Full schedule
            </Link>
          </div>

          {upcomingClasses.length === 0 ? (
            <p className="rounded-sm border border-slate-300 bg-white p-6 font-sans text-base leading-6 text-slate-700">
              There are no upcoming classes to show right now. Check the
              schedule again soon.
            </p>
          ) : (
            <ul className="grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-4">
              {upcomingClasses.map((studioClass) => {
                const availableSpots =
                  studioClass.capacity - studioClass._count.bookings;
                const isCancelled = studioClass.cancelledAt !== null;
                const isFull = availableSpots < 1;
                const availabilityClassName = isCancelled
                  ? "text-slate-700"
                  : isFull
                    ? "text-red-800"
                    : availableSpots <= 2
                      ? "text-amber-800"
                      : "text-stone-900";

                return (
                  <li key={studioClass.id} className="h-full">
                    <article className="flex h-full flex-col justify-between gap-6 rounded-sm border border-slate-300 bg-white p-6">
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-sans text-sm leading-5 font-bold text-orange-800">
                            {CATEGORY_LABELS[studioClass.category]}
                          </span>
                          <span className="font-mono text-xs leading-4 tabular-nums text-slate-700">
                            {formatStudioDate.format(studioClass.startTime)}
                            {" "}
                            {formatStudioTime.format(studioClass.startTime)}
                          </span>
                        </div>
                        <div className="flex flex-col gap-2">
                          <h3 className="font-serif text-xl leading-7 font-semibold text-cyan-950">
                            <Link
                              href={`/classes/${studioClass.id}`}
                              className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-950"
                            >
                              {studioClass.title}
                            </Link>
                          </h3>
                          
                          <p className="font-sans text-sm leading-5 text-slate-700">{studioClass.instructor.name} &middot; {studioClass.durationMins} min</p>
                          
                        </div>
                      </div>
                      <footer className="flex items-center justify-between gap-2 border-t border-slate-300 pt-4">
                        <span
                          className={`font-mono text-sm leading-5 tabular-nums ${availabilityClassName}`}
                        >
                          {isCancelled
                            ? "Studio cancelled"
                            : isFull
                              ? "Full"
                              : `${availableSpots} of ${studioClass.capacity} left`}
                        </span>
                        <Link
                          href={`/classes/${studioClass.id}`}
                          className="rounded-sm font-sans text-sm font-bold text-cyan-950 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-950"
                        >
                          Details
                        </Link>
                      </footer>
                    </article>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      <section className="border-b border-slate-300 bg-orange-50">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-8 px-6 py-12 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <h2 className="font-serif text-3xl leading-9 font-semibold text-cyan-950">
              Simple ways to practice.
            </h2>
            <p className="font-sans text-sm leading-5 text-slate-700">
              Compare class packs and the Monthly Unlimited Pass, with current
              prices and details from the studio catalog.
            </p>
            <Link
              href="/packages"
              className="w-fit rounded-sm font-sans text-sm font-medium text-cyan-950 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-950"
            >
              Compare all packages
            </Link>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:col-span-8">
            {highlightedPackages.length === 0 ? (
              <p className="rounded-sm border border-slate-300 bg-white p-6 font-sans text-base leading-6 text-slate-700 md:col-span-2">
                No packages are currently available.
              </p>
            ) : (
              highlightedPackages.map((pack) => (
                <article
                  key={pack.id}
                  className={`flex h-full flex-col justify-between gap-6 rounded-sm border bg-white p-6 ${pack.type === "UNLIMITED_SUBSCRIPTION" ? "border-cyan-950" : "border-slate-300"}`}
                >
                  <div className="flex flex-col gap-3">
                    <p className="font-sans text-sm leading-5 font-medium text-orange-800">
                      {pack.type === "CLASS_PACK"
                        ? "Class pack"
                        : "Subscription"}
                    </p>
                    <h3 className="font-serif text-xl leading-7 font-semibold text-cyan-950">
                      {pack.name}
                    </h3>
                    <p className="font-mono text-2xl leading-8 font-semibold tabular-nums text-cyan-950">
                      {formatCurrencyEGP.format(pack.price.toNumber())}
                      {pack.type === "UNLIMITED_SUBSCRIPTION" && (
                        <span className="font-sans text-sm font-normal text-slate-700">
                          {" "}/ month
                        </span>
                      )}
                    </p>
                    <p className="font-sans text-sm leading-5 text-slate-700">
                      {pack.type === "CLASS_PACK"
                        ? pack.classCount === null
                          ? "Class credits"
                          : `${pack.classCount} class credits`
                        : "Monthly subscription"}
                    </p>
                  </div>
                  <Link
                    href="/packages"
                    className={
                      pack.type === "UNLIMITED_SUBSCRIPTION"
                        ? primaryLinkClassName
                        : secondaryLinkClassName
                    }
                  >
                    View package details
                  </Link>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-300 bg-stone-100">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-6 py-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-1">
            <span className="font-serif text-xl leading-7 font-semibold text-cyan-950">
              Bloom Wellness Studio
            </span>
            <span className="font-sans text-xs leading-4 text-slate-700">
              All class times are shown in Africa/Cairo.
            </span>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6">
            <Link
              href="/schedule"
              className="font-sans text-sm font-medium text-slate-700 hover:text-cyan-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-950"
            >
              Schedule
            </Link>
            <Link
              href="/packages"
              className="font-sans text-sm font-medium text-slate-700 hover:text-cyan-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-950"
            >
              Packages
            </Link>
            <Link
              href="/login"
              className="font-sans text-sm font-medium text-slate-700 hover:text-cyan-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-950"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="font-sans text-sm font-medium text-slate-700 hover:text-cyan-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-950"
            >
              Sign up
            </Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
