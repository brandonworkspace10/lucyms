import "server-only";

import {
  createHash,
  createHmac,
  randomBytes,
  scrypt,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/**
 * One admin (Lucy), one password. The password is never stored: only an
 * scrypt hash in the ADMIN_PASSWORD_HASH env var, created with
 * `npm run admin:password`. Changing the password signs out every session.
 */
const scryptAsync = promisify(scrypt) as (
  password: string,
  salt: Buffer,
  keylen: number
) => Promise<Buffer>;

const COOKIE = "lm_admin";
const SESSION_DAYS = 30;
const KEY_LENGTH = 64;

function passwordHash() {
  return process.env.ADMIN_PASSWORD_HASH?.trim() || null;
}

export function adminConfigured() {
  return passwordHash() !== null;
}

/** Format: scrypt:<salt hex>:<hash hex> — must match scripts/set-admin-password.mjs. */
export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const hash = await scryptAsync(password.normalize("NFKC"), salt, KEY_LENGTH);
  return `scrypt:${salt.toString("hex")}:${hash.toString("hex")}`;
}

export async function verifyPassword(password: string) {
  const stored = passwordHash();
  const [scheme, saltHex, hashHex] = stored?.split(":") ?? [];
  if (scheme !== "scrypt" || !saltHex || !hashHex) {
    return false;
  }
  const expected = Buffer.from(hashHex, "hex");
  const actual = await scryptAsync(
    password.normalize("NFKC"),
    Buffer.from(saltHex, "hex"),
    expected.length
  );
  return timingSafeEqual(actual, expected);
}

function sign(payload: string) {
  // Keyed on the password hash, so a new password invalidates old cookies.
  const key = createHash("sha256")
    .update(`lm-admin-session:${passwordHash()}`)
    .digest();
  return createHmac("sha256", key).update(payload).digest("base64url");
}

export async function startSession() {
  const expires = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const value = `${expires}.${sign(`admin:${expires}`)}`;
  (await cookies()).set(COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(expires),
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  // Read the cookie first so admin pages always render per request.
  const value = (await cookies()).get(COOKIE)?.value;
  if (!adminConfigured()) {
    return false;
  }
  const [expires, signature] = value?.split(".") ?? [];
  if (!(expires && signature) || Number(expires) < Date.now()) {
    return false;
  }
  const expected = Buffer.from(sign(`admin:${expires}`));
  const actual = Buffer.from(signature);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

/** Use at the top of every admin page and server action. */
export async function requireAdmin() {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }
}
