import { notFound, redirect } from "next/navigation";
import type { ApiResult } from "./api";

/**
 * 401 -> hapus cookie & redirect ke /login, 404 -> notFound().
 */
export function handleApiError(res: ApiResult<unknown>): void {
  if (res.status === 401) redirect("/auth/clear");
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error(`API error ${res.status}`);
}
