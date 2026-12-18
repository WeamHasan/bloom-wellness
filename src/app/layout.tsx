import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { logoutAction } from "@/lib/actions/authActions";

export const metadata: Metadata = {
  title: "Bloom Wellness Studio",
  description: "Find your next class at Bloom Wellness Studio.",
};

const navLinkClassName =
  "flex items-center px-3 py-3 sm:py-4 font-medium text-cyan-950 transition-colors duration-150 hover:bg-orange-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-950";

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const session = await auth();
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-screen bg-orange-50 font-sans text-stone-900">
        <header className="border-b border-slate-300 bg-orange-50">
          <nav
            aria-label="Main navigation"
            className="mx-auto flex justify-between max-w-6xl flex-wrap items-stretch gap-x-6 px-4 sm:px-6"
          >
            <Link href="/" className={navLinkClassName}>
              <span className="flex items-baseline gap-2">
                <span className="text-2xl font-bold">Bloom</span>
                <span className="text-sm">Zamalek, Cairo</span>
              </span>
            </Link>
            <div className="flex flex-wrap">
              <Link href="/schedule" className={navLinkClassName}>
                Schedule
              </Link>
              <Link href="/packages" className={navLinkClassName}>
                Packages
              </Link>
              {session?.user && (
                <Link href="/account" className={navLinkClassName}>
                  Account
                </Link>
              )}
            </div>

            {session?.user ? (
              <form action={logoutAction} className="flex">
                <button
                  type="submit"
                  className={`${navLinkClassName} cursor-pointer`}
                >
                  Log out
                </button>
              </form>
            ) : (
              <div>
                <Link href="/signup" className={navLinkClassName}>
                  Sign up
                </Link>
                <Link href="/login" className={navLinkClassName}>
                  Log in
                </Link>
              </div>
            )}
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
