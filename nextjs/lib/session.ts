import { cookies } from "next/headers";

// Token Sanctum disimpan di cookie httpOnly:
// browser mengirimnya otomatis ke server Next.js, tapi JavaScript di browser tidak bisa membacanya (aman dari XSS).
const TOKEN_COOKIE = "token";

export async function getToken(): Promise<string | undefined> {
  return (await cookies()).get(TOKEN_COOKIE)?.value;
}

export async function setToken(token: string): Promise<void> {
  (await cookies()).set(TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.COOKIE_SECURE === "true", // aktifkan saat sudah HTTPS
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 hari
  });
}

export async function clearToken(): Promise<void> {
  (await cookies()).delete(TOKEN_COOKIE);
}
