// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ADMIN_COOKIE = process.env.ADMIN_COOKIE_NAME || "admin_token";
const ADMIN_TOKEN = process.env.ADMIN_TOKEN;

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Allow public assets, api for login, and the login page itself
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/admin/login" ||
    pathname.startsWith("/public")
  ) {
    return NextResponse.next();
  }

  // Protect /admin routes
  if (pathname.startsWith("/admin")) {
    const cookie = req.cookies.get(ADMIN_COOKIE)?.value;

    if (!cookie || !ADMIN_TOKEN || cookie !== ADMIN_TOKEN) {
      // Redirect to login
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
