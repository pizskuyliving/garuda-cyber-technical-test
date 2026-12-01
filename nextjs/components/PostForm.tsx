"use client";

import Link from "next/link";
import { useActionState } from "react";
import FieldError from "@/components/FieldError";
import type { FormState, Post } from "@/lib/types";

type Props = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  post?: Post; // ada = mode edit, kosong = mode create
};

export default function PostForm({ action, post }: Props) {
  const [state, formAction, pending] = useActionState(action, {} as FormState);
  const cancelHref = post ? `/posts/${post.id}` : "/posts";

  return (
    <form action={formAction} className="card bg-base-100 shadow-md">
      <div className="card-body">
        <h1 className="card-title text-2xl">{post ? "Edit Post" : "Buat Post Baru"}</h1>

        {state.message && (
          <div role="alert" className="alert alert-error alert-soft">
            <span>{state.message}</span>
          </div>
        )}

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Judul</legend>
          <input
            name="title"
            className="input w-full"
            defaultValue={state.values?.title ?? post?.title}
            maxLength={255}
          />
          <FieldError messages={state.errors?.title} />
        </fieldset>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Isi</legend>
          <textarea
            name="content"
            className="textarea w-full h-48"
            defaultValue={state.values?.content ?? post?.content}
          />
          <FieldError messages={state.errors?.content} />
        </fieldset>

        <div className="card-actions justify-end mt-2">
          <Link href={cancelHref} className="btn btn-ghost">
            Batal
          </Link>
          <button type="submit" className="btn btn-primary" disabled={pending}>
            {pending && <span className="loading loading-spinner loading-sm" />}
            {post ? "Simpan Perubahan" : "Publikasikan"}
          </button>
        </div>
      </div>
    </form>
  );
}
