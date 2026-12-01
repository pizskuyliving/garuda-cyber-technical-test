"use client";

import { useState, useTransition } from "react";
import { deletePost } from "@/app/actions/posts";

export default function DeleteButton({ id }: { id: number }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string>();

  function handleClick() {
    if (!window.confirm("Yakin ingin menghapus post ini?")) return;

    startTransition(async () => {
      const result = await deletePost(id); // sukses -> redirect ke /posts
      if (result?.message) setError(result.message);
    });
  }

  return (
    <>
      <button type="button" className="btn btn-error btn-sm" onClick={handleClick} disabled={pending}>
        {pending && <span className="loading loading-spinner loading-xs" />}
        Hapus
      </button>
      {error && <span className="text-error text-sm">{error}</span>}
    </>
  );
}
