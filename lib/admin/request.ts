/** Shared checks for the editor's API routes. Server-only. */
import { NextResponse } from "next/server";
import { isSignedIn } from "@/lib/admin/auth";

/** Only accept calls sent by the editor's own pages (a form on another website can't save). */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Returns an error response when the call should be refused, otherwise null. */
export function refuse(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Refused." }, { status: 403 });
  if (!isSignedIn()) return NextResponse.json({ error: "Your session has ended. Please sign in again." }, { status: 401 });
  return null;
}

export async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json();
    return body && typeof body === "object" ? (body as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}
