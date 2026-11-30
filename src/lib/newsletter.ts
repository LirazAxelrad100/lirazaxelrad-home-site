import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Double opt-in with no database.
 *
 * Same trick the booking system uses: the only thing that has to survive
 * between "someone typed their address" and "someone clicked the link in their
 * mail" is the address itself — so it travels inside the link, signed, and
 * nothing needs remembering in between. Resend's segment is the record; this
 * site stores nothing.
 */

/** A confirm link stops working after this long. Nobody reaches it legitimately
 *  weeks later, and a link that lives forever in a forwarded mailbox is worse
 *  than one that asks them to sign up again. */
const CONFIRM_MAX_AGE_MS = 30 * 24 * 60 * 60_000;

/** Lowercased and trimmed, so the same person can't land in the segment twice. */
export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

/**
 * Deliberately not an RFC-complete check — that is impossible in a regex and
 * pointless here, because the confirm mail is the real test: an address that
 * doesn't exist never gets confirmed, so it never reaches the segment.
 */
export function looksLikeEmail(value: string): boolean {
  return /^[^\s@,;:]+@[^\s@.,;:]+(\.[^\s@.,;:]+)+$/.test(value) && value.length <= 200;
}

function b64url(value: string): string {
  return Buffer.from(value, "utf8").toString("base64url");
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

/** The whole subscription, carried in the confirm link. */
export function signSubscription(email: string, secret: string, now = Date.now()): string {
  const payload = `${b64url(normalizeEmail(email))}.${now}`;
  return `${payload}.${sign(payload, secret)}`;
}

export type SubscriptionVerdict =
  | { ok: true; email: string }
  | { ok: false; reason: "missing" | "malformed" | "invalid" | "expired" };

export function verifySubscription(
  token: unknown,
  secret: string,
  now = Date.now(),
): SubscriptionVerdict {
  if (typeof token !== "string" || token.length === 0) return { ok: false, reason: "missing" };

  const parts = token.split(".");
  if (parts.length !== 3) return { ok: false, reason: "malformed" };

  const [encoded, issued, signature] = parts;
  const expected = sign(`${encoded}.${issued}`, secret);
  const given = Buffer.from(signature);
  const want = Buffer.from(expected);
  if (given.length !== want.length || !timingSafeEqual(given, want)) {
    return { ok: false, reason: "invalid" };
  }

  const issuedAt = Number(issued);
  if (!Number.isFinite(issuedAt)) return { ok: false, reason: "malformed" };
  if (now - issuedAt > CONFIRM_MAX_AGE_MS) return { ok: false, reason: "expired" };

  const email = Buffer.from(encoded, "base64url").toString("utf8");
  // A signature can only have come from this site, but the payload still has to
  // be a plausible address before it is handed to Resend.
  if (!looksLikeEmail(email)) return { ok: false, reason: "malformed" };

  return { ok: true, email };
}

/** Escapes a value that goes into email HTML. */
function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * The confirmation mail. Plain and short on purpose — its only job is to get
 * one link clicked, and a designed template here would look more like the spam
 * it is trying not to be.
 */
/*
 * ⚠️ dir="rtl" and text-align go on the CONTENT div, never on <html> or
 * <body>: Gmail throws those two away and keeps only what is inside, so an
 * email that relies on them renders Hebrew left-aligned. Found 2026-11-30 when
 * Liraz opened the confirmation mail in Gmail.
 */
export function confirmEmail(confirmUrl: string, siteName: string) {
  const text = [
    "תודה שנרשמתם לפוסטים שלי.",
    "",
    "כדי לאשר את ההרשמה, פתחו את הקישור הזה:",
    confirmUrl,
    "",
    "אם לא נרשמתם, אפשר להתעלם מהמייל הזה - בלי אישור לא נשלח לכם שום דבר.",
    "",
    siteName,
  ].join("\n");

  const html = `<!doctype html>
<html lang="he" dir="rtl">
<body style="margin:0;padding:24px;background:#f4efe1;font-family:-apple-system,Segoe UI,Arial,sans-serif;color:#2e2822">
  <div dir="rtl" style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e2dac7;border-radius:8px;padding:28px 30px;text-align:right">
    <p style="margin:0 0 16px;font-size:17px;line-height:1.8">תודה שנרשמתם לפוסטים שלי.</p>
    <p style="margin:0 0 22px;font-size:17px;line-height:1.8">נותר רק לאשר, ואז כל פוסט חדש יגיע אליכם למייל.</p>
    <p style="margin:0 0 24px">
      <a href="${esc(confirmUrl)}" style="display:inline-block;padding:13px 26px;border-radius:6px;background:#1f3a5c;color:#ffffff;font-size:15px;font-weight:500;text-decoration:none">לאישור ההרשמה</a>
    </p>
    <p style="margin:0;font-size:14px;line-height:1.8;color:#5f5a4e">אם לא נרשמתם, אפשר להתעלם מהמייל הזה - בלי אישור לא נשלח לכם שום דבר.</p>
    <p style="margin:18px 0 0;font-size:14px;color:#5f5a4e">${esc(siteName)}</p>
  </div>
</body>
</html>`;

  return { text, html };
}
