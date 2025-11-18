// app/api/admin/login/route.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const ADMIN_TOKEN = process.env.ADMIN_TOKEN;
const COOKIE_NAME = process.env.ADMIN_COOKIE_NAME || "admin_token";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body ?? {};

    if (!email || !password) {
      return NextResponse.json({ error: "Missing credentials" }, { status: 400 });
    }

    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // Set cookie (HttpOnly)
    const res = NextResponse.json({ ok: true });
    // cookie attributes
    // Path=/admin restricts cookie to admin area; you can use Path=/ to share across site
    // Max-Age set to 7 days (604800)
    res.headers.set(
      "Set-Cookie",
      `${COOKIE_NAME}=${ADMIN_TOKEN}; Path=/admin; HttpOnly; Secure; SameSite=Lax; Max-Age=604800`
    );

    return res;
  } catch (err) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
