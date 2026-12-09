import { NextResponse } from "next/server";
import { editorEnabled, newSession, passwordMatches, SESSION_COOKIE } from "@/lib/admin/auth";
import { readJson, sameOrigin } from "@/lib/admin/request";

/** Sign in (POST { password }) and sign out (DELETE) of the editor at /admin. */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Refused." }, { status: 403 });
  if (!editorEnabled()) return NextResponse.json({ error: "The editor isn't switched on yet (ADMIN_PASSWORD is not set)." }, { status: 503 });
  const body = await readJson(req);
  const given = typeof body?.password === "string" ? body.password : "";
  if (!passwordMatches(given)) {
    // Slow down anyone guessing passwords.
    await new Promise((r) => setTimeout(r, 1200));
    return NextResponse.json({ error: "That password isn't right." }, { status: 401 });
  }
  const session = newSession();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, session.value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    expires: session.expires,
  });
  return res;
}

export async function DELETE(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Refused." }, { status: 403 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}
