import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Redirect optimistis berdasarkan keberadaan cookie. Validasi token tetap dilakukan oleh API.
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
