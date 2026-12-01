import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Dipanggil saat token di cookie sudah tidak berlaku (API membalas 401).
 * Server Component tidak boleh mengubah cookie, jadi dihapus di Route Handler ini.
 */
export function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/login", request.url));
  response.cookies.delete("token");
  return response;
}
