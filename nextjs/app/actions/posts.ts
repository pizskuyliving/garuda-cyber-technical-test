"use server";

import { redirect } from "next/navigation";
import { api } from "@/lib/api";
import type { ApiError, FormState, Post } from "@/lib/types";

type PostResponse = ApiError & { data?: Post };

function readForm(formData: FormData) {
  return {
    title: String(formData.get("title") ?? ""),
    content: String(formData.get("content") ?? ""),
  };
}

function errorState(status: number, data: ApiError | null, values: Record<string, string>): FormState {
  if (status === 401) redirect("/auth/clear");
  if (status === 403) return { message: "Kamu tidak berhak mengubah post ini.", values };
  return { message: data?.message ?? "Terjadi kesalahan", errors: data?.errors, values };
}

export async function createPost(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = readForm(formData);
  const res = await api<PostResponse>("/posts", { method: "POST", body: values });

  if (!res.ok || !res.data.data) return errorState(res.status, res.data, values);

  redirect(`/posts/${res.data.data.id}`);
}

// id diikat lewat updatePost.bind(null, id) di halaman edit
export async function updatePost(id: number, _prev: FormState, formData: FormData): Promise<FormState> {
  const values = readForm(formData);
  const res = await api<PostResponse>(`/posts/${id}`, { method: "PUT", body: values });

  if (!res.ok) return errorState(res.status, res.data, values);

  redirect(`/posts/${id}`);
}

export async function deletePost(id: number): Promise<{ message?: string }> {
  const res = await api<ApiError>(`/posts/${id}`, { method: "DELETE" });

  if (res.status === 401) redirect("/auth/clear");
  if (res.status === 403) return { message: "Kamu tidak berhak menghapus post ini." };
  if (!res.ok) return { message: res.data?.message ?? "Gagal menghapus post" };

  redirect("/posts");
}
