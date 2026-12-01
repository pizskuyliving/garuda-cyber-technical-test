import { getToken } from "./session";

const API_URL = process.env.API_URL ?? "http://127.0.0.1:8000/api";

export type ApiResult<T> = {
  ok: boolean;
  status: number;
  data: T;
};

/**
 * Server-only API client: token dibaca dari cookie dan tidak pernah dikirim ke browser.
 */
export async function api<T>(
  path: string,
  options: { method?: string; body?: unknown } = {},
): Promise<ApiResult<T>> {
  const token = await getToken();

  const res = await fetch(`${API_URL}${path}`, {
    method: options.method ?? "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: "no-store",
  });

  const data = await res.json().catch(() => null);

  return { ok: res.ok, status: res.status, data: data as T };
}
