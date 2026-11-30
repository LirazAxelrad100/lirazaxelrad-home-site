import type { APIRoute } from "astro";
import { Resend } from "resend";
import { honeypotTripped, rateLimited, tooLong, verifyFormToken } from "../../lib/antispam";
import { confirmEmail, looksLikeEmail, normalizeEmail, signSubscription } from "../../lib/newsletter";
import { he } from "../../data/site.he";

export const prerender = false;

/**
 * Step one of the double opt-in: send a confirmation mail.
 *
 * Nothing is stored here. The address is signed into the confirm link and
 * only reaches Resend's segment when that link is opened — so a typo, a bot,
 * or someone signing up a colleague's address never adds a contact.
 */
export const POST: APIRoute = async ({ request }) => {
  const generic = () => new Response(JSON.stringify({ error: "invalid payload" }), { status: 400 });

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return generic();
  const record = body as Record<string, unknown>;

  if (typeof record.email !== "string") return generic();

  // The same three cheap defences as the contact and booking endpoints, and
  // for the same reason: no CAPTCHA on a site whose job is being easy to reach.
  if (honeypotTripped(record)) {
    console.warn("Subscribe rejected: honeypot");
    return generic();
  }
  if (tooLong(record, { email: 200 })) return generic();
  if (rateLimited(request)) {
    console.warn("Subscribe rejected: rate limited");
    return new Response(JSON.stringify({ error: "too many requests" }), { status: 429 });
  }

  const secret = import.meta.env.BOOKING_SECRET;
  if (!secret) {
    // Unlike the contact form, this cannot degrade gracefully — the secret is
    // what signs the confirm link, so without it there is no subscription.
    console.error("BOOKING_SECRET is not set — newsletter signup cannot be confirmed.");
    return new Response(JSON.stringify({ error: "not configured" }), { status: 500 });
  }

  const verdict = verifyFormToken(record.formToken, secret);
  if (verdict !== "ok") {
    console.warn("Subscribe rejected: form token", verdict);
    return generic();
  }

  const email = normalizeEmail(record.email);
  // Told apart from the rejections above on purpose: this one is feedback for a
  // person who mistyped, and it gives a bot nothing it didn't already know.
  if (!looksLikeEmail(email)) {
    return new Response(JSON.stringify({ error: "invalid_email" }), { status: 400 });
  }

  const apiKey = import.meta.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set — newsletter confirmation was not sent.", { email });
    return new Response(JSON.stringify({ error: "email not configured" }), { status: 500 });
  }

  // PUBLIC_SITE_URL can arrive as an empty string on Vercel (it was once
  // auto-imported from .env.example that way), so `||` not `??`.
  const origin = import.meta.env.PUBLIC_SITE_URL || new URL(request.url).origin;
  const confirmUrl = new URL("/newsletter/confirm", origin);
  confirmUrl.searchParams.set("t", signSubscription(email, secret));

  const { text, html } = confirmEmail(confirmUrl.href, he.name);

  try {
    const resend = new Resend(apiKey);
    // The SDK resolves rather than throwing when the API refuses a send — see
    // the bug noted in api/contact.ts. Always read `error`.
    const { error } = await resend.emails.send({
      from: `${he.name} <noreply@lirazaxelrad.com>`,
      to: email,
      replyTo: he.footer.email,
      subject: "לאישור ההרשמה לפוסטים",
      text,
      html,
    });
    if (error) {
      console.error("Resend rejected the confirmation send", { error, to: email });
      return new Response(JSON.stringify({ error: "send rejected" }), { status: 502 });
    }
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (err) {
    console.error("Newsletter confirmation send failed", err);
    return new Response(JSON.stringify({ error: "send failed" }), { status: 502 });
  }
};
