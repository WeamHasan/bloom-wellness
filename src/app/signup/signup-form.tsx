"use client";
import { useActionState } from "react";
import { signupAction } from "@/lib/actions/authActions";
import type { SignUpState } from "@/lib/actions/authActions";

export default function SignupForm() {
  const [state, formAction] = useActionState<SignUpState, FormData>(
    signupAction,
    null,
  );

  return (
    <div className="w-full max-w-md rounded-xl border border-slate-300 bg-white px-8 py-10">
      <h1 className="mb-8 text-center text-3xl font-semibold text-emerald-950">
        Create An Account
      </h1>
      <form action={formAction} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-sm font-semibold text-slate-700">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="john doe"
            required
            className="rounded-lg border border-slate-300 px-3 py-2 text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-semibold text-slate-700">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            required
            className="rounded-lg border border-slate-300 px-3 py-2 text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="password"
            className="text-sm font-semibold text-slate-700"
          >
            Password
          </label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="********"
            required
            className="rounded-lg border border-slate-300 px-3 py-2 text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
          />
        </div>

        {state?.error && (
          <div
            role="alert"
            className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800"
          >
            {state.error}
          </div>
        )}

        {state?.success && (
          <div
            role="status"
            className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900"
          >
            {state.success}
          </div>
        )}

        <button
          type="submit"
          className="rounded-lg bg-slate-700 py-3 font-semibold text-white transition-colors hover:bg-emerald-200 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 active:scale-[0.98]"
        >
          Create Account
        </button>
      </form>
    </div>
  );
}
