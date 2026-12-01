"use client";

import Link from "next/link";
import { useActionState } from "react";
import { register } from "@/app/actions/auth";
import FieldError from "@/components/FieldError";
import type { FormState } from "@/lib/types";

export default function RegisterForm() {
  const [state, formAction, pending] = useActionState(register, {} as FormState);

  return (
    <form action={formAction} className="card bg-base-100 shadow-md w-full max-w-sm">
      <div className="card-body">
        <h1 className="card-title text-2xl">Sign Up</h1>

        {state.message && (
          <div role="alert" className="alert alert-error alert-soft">
            <span>{state.message}</span>
          </div>
        )}

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Nama</legend>
          <input name="name" className="input w-full" defaultValue={state.values?.name} required />
          <FieldError messages={state.errors?.name} />
        </fieldset>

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

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Konfirmasi Password</legend>
          <input name="password_confirmation" type="password" className="input w-full" required />
        </fieldset>

        <button type="submit" className="btn btn-primary mt-2" disabled={pending}>
          {pending && <span className="loading loading-spinner loading-sm" />}
          Sign Up
        </button>

        <p className="text-sm text-center">
          Sudah punya akun?{" "}
          <Link href="/login" className="link link-primary">
            Sign In
          </Link>
        </p>
      </div>
    </form>
  );
}
