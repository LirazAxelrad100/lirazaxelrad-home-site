# Publishing a new post

Four steps. Steps 1–3 put the post on the site; step 4 mails it to your list.

---

## 1. Write the post

Create one file: `src/content/writing/he/<slug>.md`

The slug is the web address, so keep it short and **in English letters**
(`walking-in-november`, not Hebrew — Hebrew turns into unreadable `%D7%` soup
when you share the link).

```
---
title: "כותרת הפוסט"
date: 2026-12-14
cover: "/assets/posts/walking-in-november/cover.webp"
---

הפסקה הראשונה.

הפסקה השנייה.

## כותרת ביניים

עוד פסקה.
```

- **Paragraphs** are separated by a blank line. That is all the formatting you need.
- **Subheadings** are a line starting with `## ` — never `**bold**`. With `##` the
  marks sit at the start of the line, away from your Hebrew, so the cursor
  behaves in VS Code.
- **A bulleted list needs a blank line before the first `-`**, or it comes out as
  one run-on line.
- `cover:` is optional. Leave it out and the post simply has no photo at the top.
- Use a plain hyphen `-`, never an em-dash.

### Photos

Put them in `public/assets/posts/<slug>/` and refer to them like this:

```
![](/assets/posts/walking-in-november/01.webp)
```

The first photo in that folder is usually the cover. `.webp` keeps them small;
a phone photo straight off the camera is often 3MB, which is slow to load.

**To put a caption under a photo**, write it on the very next line, with no
blank line between:

```
![](/assets/posts/walking-in-november/01.webp)
ברלין, דצמבר 2026
```

Leave a blank line between them and it becomes an ordinary paragraph instead.

---

## 2. Look at it before anyone else does

```bash
npm run dev
```

Then open `http://localhost:3000/posts/<slug>` in your browser.

Check the Hebrew reads correctly, the photos appear, and the subheadings look
like headings. Stop the server with `Ctrl+C` when you are done.

---

## 3. Publish it

```bash
git add -A
```

```bash
git commit -m "פוסט חדש: כותרת הפוסט"
```

```bash
git push
```

⚠️ **The push is the release.** Vercel rebuilds the site on every push to
`main` and it is live about a minute later. There is no staging step and no
undo button — so step 2 is not optional.

Check it: open `https://lirazaxelrad.com/posts/<slug>`.

---

## 4. Send it to the mailing list

Only after step 3, because the mail links to the live post.

```bash
node scripts/send-broadcast.mjs
```

This takes your newest post and writes a **draft** in Resend: the subject, the
cover photo, the first two or three paragraphs, your byline, and a link to read
the rest on the site. It prints a link ending in `resend.com/broadcasts/...`.

Open that link, read the mail, and **you** press Send. The script never sends
anything by itself.

**Before you press Send, mail it to yourself.** On that same Resend page there
is a **Test email** button at the top right. It sends you one copy, and that is
the last chance to catch something. Do this after step 3, never before: the
cover photo and the link are both fetched from the live site, so in a mail made
before the push they come out blank and broken.

You can also send yourself a copy from the terminal, which does not create a
draft or touch the list at all:

```bash
node scripts/send-broadcast.mjs --test your@email.com
```

Same warning applies: run it before the push and the photo and the link are
dead.

To draft an older post instead of the newest:

```bash
node scripts/send-broadcast.mjs walking-in-november
```

To see what the mail will say without creating anything at all:

```bash
node scripts/send-broadcast.mjs --dry-run
```

---

## Things worth knowing

- **Publish here first, not on Substack.** Two copies of the same post compete
  with each other in Google, and the one that was published first usually wins.
  Your own site should be the original now.
- **The mail carries two or three paragraphs and a link, not the whole post.**
  That is deliberate: the point of the move was to bring readers to the site.
- **Readers who arrive from the mail see no signup box** — they are already
  subscribed, so asking again would be odd.
- **You get a mail at `hello@lirazaxelrad.com` whenever someone new subscribes**
  (`הרשמה חדשה לפוסטים`), with their address and how many people are on the list
  now. Only genuinely new readers — someone signing up twice does not mail you.
- **If a signup ever fails**, you get a different mail, `הרשמה לניוזלטר שלא
  נשמרה`, with the address and the reason. Nobody is lost silently; you can
  add them by hand in Resend.

---

## Seeing how a post did

Three places, and they answer different questions.

- **Umami** (cloud.umami.is) — the one to open day to day. Each post listed
  separately, where readers came from, last six months.
- **Vercel → Analytics → the Pages tab** — same idea, last month only. Note the
  **Pages** tab, not **Routes**: Routes lumps every post together as
  `/posts/[slug]`, which is why it looked like it was telling you nothing.
- **The number on the post itself** — lifetime readers, on the line with the
  date. It only appears once a post has passed 25 readers, because a small
  number under an article reads as "nobody is reading this".

To see every post's totals, including the quiet ones:

```bash
node scripts/post-counts.mjs
```

Two words that mean different things there: **views** is every time a page was
opened, so one person reading twice counts twice. **readers** counts a person
once a day — which is close to "how many people", but someone who comes back on
another day counts again. Neither number counts Facebook's link preview or
Google's crawler.
