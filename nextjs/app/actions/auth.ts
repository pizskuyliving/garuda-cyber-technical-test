"use server";

import { redirect } from "next/navigation";
import { api } from "@/lib/api";
import { clearToken, setToken } from "@/lib/session";
import type { ApiError, FormState, User } from "@/lib/types";

type AuthResponse = ApiError & { user?: User; token?: string };

export async function register(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
  };

  const res = await api<AuthResponse>("/register", {
    method: "POST",
    body: {
      ...values,
      password: formData.get("password"),
      password_confirmation: formData.get("password_confirmation"),
    },
  });

  if (!res.ok || !res.data.token) {
    // 422: tampilkan pesan error per field dari Laravel
    return { message: res.data?.message ?? "Registrasi gagal", errors: res.data?.errors, values };
  }

  await setToken(res.data.token);
  redirect("/posts");
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = { email: String(formData.get("email") ?? "") };

  const res = await api<AuthResponse>("/login", {
    method: "POST",
    body: { ...values, password: formData.get("password") },
  });

  if (!res.ok || !res.data.token) {
    // 401: email/password salah, 422: input tidak valid
    return { message: res.data?.message ?? "Login gagal", errors: res.data?.errors, values };
  }

  await setToken(res.data.token);
  redirect("/posts");
}

export async function logout(): Promise<void> {
  await api("/logout", { method: "POST" }); // hapus token di Laravel
  await clearToken(); // hapus cookie di browser
  redirect("/login");
}
