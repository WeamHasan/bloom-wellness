"use client";

import { useActionState } from "react";
import { signinAction } from "@/lib/actions/authActions";
import type { LoginState } from "@/lib/actions/authActions";

export default function LoginForm() {
  const [state, formAction] = useActionState<LoginState, FormData>(
    signinAction,
    null,
  );

  return (
    <div className="w-full max-w-md rounded-sm border border-slate-300 bg-white px-8 py-10">
      <h1 className="mb-8 text-center font-serif text-3xl leading-9 font-semibold tracking-tight text-cyan-950">
        Login
      </h1>
      <form action={formAction} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="font-sans text-sm leading-5 font-medium text-slate-700">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="you@example.com"
            required
            className="w-full rounded-sm border border-slate-500 bg-white px-4 py-3 font-sans text-base text-stone-900 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-950"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="password"
            className="font-sans text-sm leading-5 font-medium text-slate-700"
          >
            Password
          </label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="********"
            required
            className="w-full rounded-sm border border-slate-500 bg-white px-4 py-3 font-sans text-base text-stone-900 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-950"
          />
        </div>

        {state?.error && (
          <div
            role="alert"
            className="rounded-sm border border-red-200 bg-red-100 px-3 py-2 font-sans text-sm leading-5 text-red-950"
          >
            {state.error}
          </div>
        )}

        <button
            type="submit"
            className="rounded-sm bg-cyan-950 py-3 font-sans text-sm font-medium text-white transition-colors duration-150 hover:bg-cyan-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-950"
        >
            Login
        </button>
      </form>
    </div>
  );
}
