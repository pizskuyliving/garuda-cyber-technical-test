import { notFound, redirect } from "next/navigation";
import type { ApiResult } from "./api";

/**
 * Menerjemahkan status code API menjadi perilaku halaman:
 * 401 -> token tidak berlaku, hapus cookie lalu ke /login
 * 404 -> halaman Not Found
 */
export function handleApiError(res: ApiResult<unknown>): void {
  if (res.status === 401) redirect("/auth/clear");
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error(`API error ${res.status}`);
}
