import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Menghapus cookie token yang sudah tidak valid. Server Component tidak bisa
 * mengubah cookie, sehingga dilakukan di Route Handler.
 */
export function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/login", request.url));
  response.cookies.delete("token");
  return response;
}
