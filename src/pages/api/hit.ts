import type { APIRoute } from "astro";
import {
  SHOW_FROM,
  flooding,
  isRealPost,
  looksLikeRobot,
  readerMark,
  recordView,
} from "../../lib/counter";

export const prerender = false;

/**
 * Records one read of one post, and answers with that post's running totals.
 *
 * It both writes and reads so the page can do this in a single request: the
 * reader is counted and the number they see is the one they just became part
 * of. A separate read would double the traffic for no gain.
 *
 * Unlike the three form endpoints, there is no form token and no honeypot
 * here. Those exist to stop a bot *sending* something — a message, a booking,
 * a subscription. Nothing is sent here, and the realistic abuse is somebody
 * inflating a count, which the rate limit and the robot check already blunt.
 * Adding a token would mean a second request on every page view to defend two
 * integers.
 */
export const POST: APIRoute = async ({ request }) => {
  // Nothing here is worth an error message. A page that cannot get a number
  // simply shows no number, so every refusal answers the same quiet 204.
  const quiet = () => new Response(null, { status: 204 });

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return quiet();

  const { slug } = body as Record<string, unknown>;
  if (!(await isRealPost(slug))) return quiet();

  // Meta's link-preview fetcher would otherwise inflate exactly the posts she
  // promotes hardest. See the note in lib/counter.ts.
  if (looksLikeRobot(request.headers.get("user-agent"))) return quiet();

  if (flooding(request)) return quiet();

  const secret = import.meta.env.BOOKING_SECRET;
  if (!secret) {
    console.error("BOOKING_SECRET is not set — post views cannot be counted.");
    return quiet();
  }

  const counts = await recordView(slug as string, readerMark(request, secret));
  if (!counts) return quiet();

  // Whether the number is worth showing is decided here, not in the page, so
  // the threshold lives in one place. See SHOW_FROM for why there is one.
  return new Response(JSON.stringify({ ...counts, show: counts.readers >= SHOW_FROM }), {
    status: 200,
    headers: {
      "content-type": "application/json",
      // Every reader's answer differs, and a cached one would be wrong the
      // moment the next person arrives.
      "cache-control": "no-store",
    },
  });
};
