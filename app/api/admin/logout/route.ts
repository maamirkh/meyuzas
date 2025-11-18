// app/api/admin/logout/route.ts
import { NextResponse } from "next/server";

const COOKIE_NAME = process.env.ADMIN_COOKIE_NAME || "admin_token";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  // clear cookie with Max-Age=0
  res.headers.set(
    "Set-Cookie",
    `${COOKIE_NAME}=; Path=/admin; HttpOnly; Secure; SameSite=Lax; Max-Age=0`
  );
  return res;
}
