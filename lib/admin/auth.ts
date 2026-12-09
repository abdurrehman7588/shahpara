/**
 * Sign-in for the owner's editor at /admin.
 *
 * One shared password, set as ADMIN_PASSWORD in Vercel (never in the code). Signing in sets a
 * cookie holding an expiry time signed with a key made from that password, so changing the
 * password signs everyone out. Without ADMIN_PASSWORD the editor stays locked.
 * Server-only.
 */
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "shahpara_admin";
const SESSION_DAYS = 14;

const password = () => process.env.ADMIN_PASSWORD ?? "";
export const editorEnabled = () => password().length >= 8;

const signingKey = () => createHash("sha256").update(`shahpara-admin:${password()}`).digest();
const sign = (value: string) => createHmac("sha256", signingKey()).update(value).digest("base64url");

function sameText(a: string, b: string) {
  // Compare hashes so the time taken says nothing about the password's length or content.
  const x = createHash("sha256").update(a).digest();
  const y = createHash("sha256").update(b).digest();
  return timingSafeEqual(x, y);
}

export const passwordMatches = (given: string) => editorEnabled() && sameText(given, password());

/** A new session cookie value: "<expiry>.<signature>". */
export function newSession() {
  const expires = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  return { value: `${expires}.${sign(String(expires))}`, expires: new Date(expires) };
}

export function validSession(value: string | undefined) {
  if (!editorEnabled() || !value) return false;
  const [expires, signature] = value.split(".");
  if (!expires || !signature || !/^\d+$/.test(expires) || Number(expires) < Date.now()) return false;
  return sameText(signature, sign(expires));
}

export const isSignedIn = () => validSession(cookies().get(SESSION_COOKIE)?.value);
