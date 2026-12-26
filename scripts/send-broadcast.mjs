#!/usr/bin/env node
/*
 * Turns the newest Hebrew post into a Resend broadcast DRAFT.
 *
 *   node scripts/send-broadcast.mjs            # the newest post
 *   node scripts/send-broadcast.mjs <slug>     # a specific one
 *   node scripts/send-broadcast.mjs --dry-run  # print it, touch nothing
 *   node scripts/send-broadcast.mjs --test <address>   # one real mail, to that
 *                                                      # address ONLY
 *
 * --test sends a single ordinary email, not a broadcast: the segment is never
 * touched, so there is no way for it to reach the list. It is the only way to
 * see the mail in a real client before the list sees it. Resend fills
 * {{{RESEND_UNSUBSCRIBE_URL}}} in broadcasts only, so in a test that
 * placeholder is swapped for the homepage and the footer line says so.
 *
 * It never sends. Resend's dashboard is where the draft is read and sent by
 * hand — an automated send of a post that was just published is exactly the
 * mistake you cannot take back.
 *
 * The mail carries two or three paragraphs and a link, not the whole post:
 * the point of moving off Substack was to get readers onto the site, where the
 * offerings are, and mailing the full article defeats it.
 *
 * Needs RESEND_API_KEY and RESEND_SEGMENT_ID in .env (or the environment).
 */

import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import { Resend } from "resend";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const POSTS_DIR = path.join(root, "src/content/writing/he");

const SITE = "https://lirazaxelrad.com";
const FROM = "לירז אקסלרד <noreply@lirazaxelrad.com>";
const REPLY_TO = "hello@lirazaxelrad.com";
/** Her own wording, 2026-11-30 — don't paraphrase it. */
const BYLINE = "לירז אקסלרד, כותבת (מברלין) על החיים עצמם";
const PORTRAIT = "/assets/about-liraz.jpeg";
const TEASER_PARAGRAPHS = 3;

/* ------------------------------------------------------------------ */

/** Minimal .env reader — the project has no dotenv, and this needs two keys. */
function loadEnv() {
  const file = path.join(root, ".env");
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const match = /^\s*([A-Z0-9_]+)\s*=\s*(.*)$/.exec(line);
    if (!match) continue;
    const [, key, raw] = match;
    if (process.env[key]) continue;
    process.env[key] = raw.trim().replace(/^["']|["']$/g, "");
  }
}

/** Enough YAML for this frontmatter: flat `key: value`, quoted or not. */
function parseFrontmatter(source) {
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(source);
  if (!match) throw new Error("no frontmatter");
  const data = {};
  for (const line of match[1].split("\n")) {
    const kv = /^([A-Za-z][A-Za-z0-9_]*):\s*(.*)$/.exec(line);
    if (!kv) continue;
    data[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, "");
  }
  return { data, body: match[2] };
}

function readPost(slug) {
  const { data, body } = parseFrontmatter(
    readFileSync(path.join(POSTS_DIR, `${slug}.md`), "utf8"),
  );
  return { slug, data, body, date: new Date(data.date) };
}

function allPosts() {
  return readdirSync(POSTS_DIR)
    .filter((name) => name.endsWith(".md"))
    .map((name) => readPost(name.replace(/\.md$/, "")))
    .sort((a, b) => b.date - a.date);
}

/**
 * The opening prose. Images, pull-quotes, headings and rules are skipped —
 * a teaser that opens on a blockquote reads as a fragment of someone else's
 * writing, which is the opposite of the point.
 */
function teaser(body) {
  return body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => p && !/^(!\[|>|#{1,6}\s|---|\|)/.test(p) && !/^\*\*[^*]+\*\*$/.test(p))
    .slice(0, TEASER_PARAGRAPHS);
}

function plain(markdown) {
  return markdown
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/*
 * A link she wrote as `/posts/...` works on the site, where the browser knows
 * what site it is on, and is DEAD in a mail client, which does not. So every
 * root-relative href gets the domain put in front of it on the way into the
 * mail. Links that already carry a scheme, and mailto:, are left alone.
 */
function absoluteLinks(html) {
  return html.replace(/href="\/([^"]*)"/g, (_, rest) => `href="${SITE}/${rest}"`);
}

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hebrewDate(date) {
  return new Intl.DateTimeFormat("he-IL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/* ------------------------------------------------------------------ */

/*
 * ⚠️ dir="rtl" and text-align belong on the CONTENT div, not on <html> or
 * <body>. Gmail discards those two elements and keeps only what is inside, so
 * a mail that sets direction there renders Hebrew left-aligned.
 */
function build(post) {
  const url = new URL(`/posts/${post.slug}`, SITE);
  url.searchParams.set("utm_source", "newsletter");
  url.searchParams.set("utm_medium", "email");
  url.searchParams.set("utm_campaign", post.slug);
  const link = url.href;

  const paragraphs = teaser(post.body);
  if (paragraphs.length === 0) throw new Error(`no prose paragraphs in ${post.slug}.md`);

  const cover = post.data.cover ? new URL(post.data.cover, SITE).href : null;

  const bodyHtml = paragraphs
    .map(
      (p) =>
        `      <p style="margin:0 0 18px;font-size:16px;line-height:1.8;color:#3b4653">${absoluteLinks(marked.parseInline(p))}</p>`,
    )
    .join("\n");

  const html = `<!doctype html>
<html lang="he" dir="rtl">
<body style="margin:0;padding:24px;background:#f4efe1;font-family:-apple-system,Segoe UI,Arial,sans-serif;color:#2e2822">
  <div dir="rtl" style="max-width:600px;margin:0 auto;text-align:right">
    <div style="background:#ffffff;border:1px solid #e2dac7;border-radius:8px;overflow:hidden">
${
  cover
    ? `      <img src="${esc(cover)}" alt="" width="600" style="display:block;width:100%;height:auto;border-bottom:1px solid #e2dac7">\n`
    : ""
}      <div style="padding:28px 32px">
        <p style="margin:0 0 10px;font-size:13px;color:#84573f">${esc(hebrewDate(post.date))}</p>
        <h1 style="margin:0 0 18px;font-size:27px;font-weight:400;line-height:1.25;color:#2e2822">${esc(post.data.title)}</h1>
${bodyHtml}
        <p style="margin:24px 0 0">
          <a href="${esc(link)}" style="display:inline-block;padding:13px 26px;border-radius:6px;background:#1f3a5c;color:#ffffff;font-size:15px;font-weight:500;text-decoration:none">להמשך הקריאה באתר</a>
        </p>
        <table dir="rtl" role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:26px;border-top:1px solid #e2dac7;width:100%">
          <tr>
            <td style="padding-top:18px;width:56px" valign="middle"><img src="${esc(new URL(PORTRAIT, SITE).href)}" alt="" width="44" height="44" style="display:block;width:44px;height:44px;border-radius:22px"></td>
            <td style="padding-top:18px;font-size:14px;line-height:1.7;color:#5f5a4e" valign="middle">${esc(BYLINE)}</td>
          </tr>
        </table>
      </div>
    </div>
    <p style="margin:16px 0 0;text-align:center;font-size:12px;line-height:1.8;color:#5f5a4e">
      קיבלתם את המייל הזה כי נרשמתם לפוסטים שלי.
      <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:#1f3a5c">להסרה מרשימת התפוצה</a>
    </p>
  </div>
</body>
</html>`;

  const text = [
    hebrewDate(post.date),
    "",
    post.data.title,
    "",
    ...paragraphs.map(plain),
    "",
    `להמשך הקריאה באתר: ${link}`,
    "",
    BYLINE,
    "",
    "להסרה מרשימת התפוצה: {{{RESEND_UNSUBSCRIBE_URL}}}",
  ].join("\n");

  return {
    subject: post.data.title,
    previewText: post.data.subtitle || plain(paragraphs[0]).slice(0, 120),
    html,
    text,
    link,
  };
}

/* ------------------------------------------------------------------ */

async function main() {
  loadEnv();

  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");

  /* --test <address>, or --test=<address>. */
  const testIndex = args.findIndex((arg) => arg === "--test" || arg.startsWith("--test="));
  const testTo =
    testIndex === -1
      ? null
      : args[testIndex].includes("=")
        ? args[testIndex].slice(args[testIndex].indexOf("=") + 1)
        : args[testIndex + 1];
  if (testIndex !== -1 && (!testTo || !testTo.includes("@"))) {
    console.error("--test needs one email address: --test you@example.com");
    process.exit(1);
  }

  const positional = args.filter(
    (arg, i) => !arg.startsWith("--") && !(testIndex !== -1 && i === testIndex + 1),
  );
  const slug = positional[0];

  const post = slug ? readPost(slug) : allPosts()[0];
  const mail = build(post);

  if (dryRun) {
    console.log(`--- ${post.slug} ---`);
    console.log(`subject: ${mail.subject}`);
    console.log(`preview: ${mail.previewText}`);
    console.log(`link:    ${mail.link}`);
    console.log(`\n${mail.text}\n`);
    console.log(`(html: ${mail.html.length} characters; nothing was sent or created)`);
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const segmentId = process.env.RESEND_SEGMENT_ID;
  if (!apiKey || !segmentId) {
    console.error("RESEND_API_KEY and RESEND_SEGMENT_ID must both be set (.env or environment).");
    process.exit(1);
  }

  const resend = new Resend(apiKey);

  if (testTo) {
    /*
     * One ordinary email to one address. `broadcasts` and `segmentId` are not
     * used at all here, so this cannot reach the list however it fails.
     */
    const note =
      "זהו מייל בדיקה שנשלח לכתובת אחת בלבד. בדיוור האמיתי כאן יופיע קישור להסרה מרשימת התפוצה.";
    const { data, error } = await resend.emails.send({
      from: FROM,
      to: [testTo],
      replyTo: REPLY_TO,
      subject: mail.subject,
      html: mail.html.replace(
        /<a href="\{\{\{RESEND_UNSUBSCRIBE_URL\}\}\}"[^>]*>[^<]*<\/a>/,
        esc(note),
      ),
      text: mail.text.replace(
        "להסרה מרשימת התפוצה: {{{RESEND_UNSUBSCRIBE_URL}}}",
        note,
      ),
    });

    if (error) {
      console.error("Resend refused to send the test:", error);
      process.exit(1);
    }

    console.log(`Test mail sent to ${testTo} and to nobody else (id ${data.id}).`);
    console.log(`  subject:         ${mail.subject}`);
    console.log(`  link in the mail: ${mail.link}`);
    console.log("\nThe list was not touched: no broadcast was created.");
    return;
  }

  // No scheduledAt and no send: this leaves a draft.
  const { data, error } = await resend.broadcasts.create({
    name: `${post.data.title} (${post.slug})`,
    segmentId,
    from: FROM,
    replyTo: [REPLY_TO],
    subject: mail.subject,
    previewText: mail.previewText,
    html: mail.html,
    text: mail.text,
  });

  if (error) {
    console.error("Resend refused to create the broadcast:", error);
    process.exit(1);
  }

  console.log(`Draft created for "${post.data.title}" (${post.slug}).`);
  console.log(`  link in the mail: ${mail.link}`);
  console.log(`  read and send it: https://resend.com/broadcasts/${data.id}`);
  console.log("\nNothing was sent. Open that page, check it, then press Send.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
