import { NextResponse } from "next/server";

export function middleware(req: any) {
  const isAdminLoggedIn = req.cookies.get("admin-session")?.value === "true";

  const url = req.nextUrl.clone();

  if (!isAdminLoggedIn && url.pathname.startsWith("/admin")) {
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
