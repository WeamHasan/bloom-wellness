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
    <div className="bg-white w-full max-w-md py-10 px-8 rounded-xl shadow-md">
      <h1 className="text-3xl font-bold mb-10 text-center">Login</h1>
      <form action={formAction} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm text-slate-700 font-bold">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="you@example.com"
            required
            className="
                border border-slate-300 rounded-lg
                px-2 py-1
                text-sm text-slate-700
                focus:outline-none focus:ring-2
                focus:ring-green-600 transition"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="password"
            className="text-sm text-slate-700 font-bold"
          >
            Password
          </label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="********"
            required
            className="
                border border-slate-300 rounded-lg
                px-2 py-1
                text-sm text-slate-700
                focus:outline-none focus:ring-2
                focus:ring-green-600 transition"
          />
        </div>

        {state?.error && (
          <div
            role="alert"
            className="
                text-red-600 text-sm bg-red-50
                rounded-lg py-2 px-3"
          >
            {state.error}
          </div>
        )}

        <button
            className="border border-slate-300 rounded-lg
                        py-2
                        bg-green-600 text-white
                        font-bold 
                        hover:bg-green-700
                        active:scale-95"
        >
            Login
        </button>
      </form>
    </div>
  );
}
