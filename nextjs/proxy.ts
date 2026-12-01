import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Pengecekan cepat sebelum halaman dirender:
 * - belum login (tidak ada cookie token) tapi buka /posts -> arahkan ke /login
 * - sudah login tapi buka /login atau /register -> arahkan ke /posts
 * Keamanan sebenarnya tetap di Laravel (token divalidasi di setiap request API).
 */
export function proxy(request: NextRequest) {
  const hasToken = request.cookies.has("token");
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/posts") && !hasToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if ((pathname === "/login" || pathname === "/register") && hasToken) {
    return NextResponse.redirect(new URL("/posts", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/posts/:path*", "/login", "/register"],
};
