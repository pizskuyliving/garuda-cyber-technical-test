"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login } from "@/app/actions/auth";
import FieldError from "@/components/FieldError";
import type { FormState } from "@/lib/types";

export default function LoginForm() {
  // useActionState: menjalankan Server Action & menyimpan hasilnya (error) di state
  const [state, formAction, pending] = useActionState(login, {} as FormState);

  return (
    <form action={formAction} className="card bg-base-100 shadow-md w-full max-w-sm">
      <div className="card-body">
        <h1 className="card-title text-2xl">Sign In</h1>

        {state.message && (
          <div role="alert" className="alert alert-error alert-soft">
            <span>{state.message}</span>
          </div>
        )}

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Email</legend>
          <input name="email" type="email" className="input w-full" defaultValue={state.values?.email} required />
          <FieldError messages={state.errors?.email} />
        </fieldset>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Password</legend>
          <input name="password" type="password" className="input w-full" required />
          <FieldError messages={state.errors?.password} />
        </fieldset>

        <button type="submit" className="btn btn-primary mt-2" disabled={pending}>
          {pending && <span className="loading loading-spinner loading-sm" />}
          Sign In
        </button>

        <p className="text-sm text-center">
          Belum punya akun?{" "}
          <Link href="/register" className="link link-primary">
            Sign Up
          </Link>
        </p>
      </div>
    </form>
  );
}
