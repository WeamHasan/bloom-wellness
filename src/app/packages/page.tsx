import { getActivePackages } from "@/lib/data/packages";
import { formatCurrencyEGP } from "@/lib/formatters/currency";
export default async function PackagesPage() {
  const activePackages = await getActivePackages();

  return (
    <main className="min-h-screen w-full bg-orange-50 text-stone-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-12">
        <section className="max-w-2xl space-y-4">
          <h1 className="font-serif text-4xl leading-10 font-semibold tracking-tight text-cyan-950 sm:text-5xl sm:leading-14">
            Packages & Passes
          </h1>
          <p className="font-sans text-base leading-6 text-slate-700">
            Active offerings available for purchase. Checkout is processed in
            Stripe test mode; Credits and Subscription access appear in your
            account immediately after confirmation.
          </p>
        </section>

        <section>
          {activePackages.length < 1 ? (
            <p className="rounded-sm border border-slate-300 bg-white p-6 text-stone-900">
              No packages are currently available.
            </p>
          ) : (
            <ul className="grid list-none gap-6 p-0 md:grid-cols-2">
              {activePackages.map((pack) => {
                if (pack.type === "CLASS_PACK") {
                  return (
                    <li
                      key={pack.id}
                      className="flex flex-col gap-4 rounded-sm border border-slate-300 bg-white p-6"
                    >
                      <h2 className="font-serif text-xl leading-7 font-semibold text-cyan-950">
                        {pack.name}
                      </h2>
                      <p className="font-mono text-3xl leading-9 font-semibold tabular-nums text-cyan-950">
                        {formatCurrencyEGP.format(pack.price.toNumber())}
                      </p>
                      <p className="font-sans text-base leading-6 text-slate-700">
                        {pack.classCount} individual class credits valid for six
                        months from purchase date.
                      </p>
                      <p className="font-sans text-base leading-6 text-slate-700">
                        Soonest-expiring credit is always used first.
                      </p>
                    </li>
                  );
                } else if (pack.type === "UNLIMITED_SUBSCRIPTION") {
                  return (
                    <li
                      key={pack.id}
                      className="flex flex-col gap-4 rounded-sm border border-slate-300 bg-white p-6"
                    >
                      <h2 className="font-serif text-xl leading-7 font-semibold text-cyan-950">
                        {pack.name}
                      </h2>
                      <p className="font-mono text-3xl leading-9 font-semibold tabular-nums text-cyan-950">
                        {formatCurrencyEGP.format(pack.price.toNumber())}{" "}
                        <span className="font-sans text-base font-normal text-slate-700">
                          / month
                        </span>
                      </p>
                      <p className="font-sans text-base leading-6 text-slate-700">
                        Recurring monthly subscription
                      </p>
                    </li>
                  );
                }
              })}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
