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
    <div className="bg-white w-full max-w-md rounded-xl px-8 py-10 shadow-md">
      <h1 className="font-bold text-2xl text-slate-800 mb-6 text-center">
        Create An Account
      </h1>
      <form action={formAction} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-sm text-slate-600 font-bold">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="john doe"
            required
            className="
                        border border-slate-300 rounded-lg
                        px-2 py-1
                        text-sm text-slate-700
                        focus:outline-none focus:ring-2 focus:ring-green-500 transition"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm text-slate-600 font-bold">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            required
            className="
                        border border-slate-300 rounded-lg
                        px-2 py-1
                        text-sm text-slate-700
                        focus:outline-none focus:ring-2 focus:ring-green-500 transition"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="password"
            className="text-sm text-slate-600 font-bold"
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
                        focus:outline-none focus:ring-2 focus:ring-green-500 transition"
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

        {state?.success && (
          <div
            role="status"
            className="
              text-green-600 bg-green-50 text-sm
                rounded-lg py-2 px-3"
          >
            {state.success}
          </div>
        )}

        <button
          className="
                        border border-slate-300 rounded-lg
                        py-2
                        bg-green-600 text-white
                        font-bold 
                        hover:bg-green-700
                        active:scale-95"
        >
          Create Account
        </button>
      </form>
    </div>
  );
}
