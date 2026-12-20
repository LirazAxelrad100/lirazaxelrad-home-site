# Project: Liraz Axelrad personal site

> **This file is working memory, not a changelog.** It holds what is true now and what would cause a mistake if forgotten. Everything else is in git — `git log -- CLAUDE.md` has the full history, including the long-form version of this file up to 2026-12-07.

## What it is

Personal site for Liraz Axelrad — product management + meditation + migration/life-transitions mentor. **Astro + TypeScript + Tailwind**, `output: "static"`. Repo: https://github.com/LirazAxelrad100/lirazaxelrad-home-site — **live at https://lirazaxelrad.com**.

Two **independent** language versions, not translations: Hebrew (RTL) at `/`, English (LTR) at `/en`. Menu order, item count and copy may all differ. Not Astro's i18n routing (which assumes parity) — plain duplicate route trees.

- **Menu items are content collections**: one `.md` per item per locale, `src/content/menu/{he,en}/*.md`, schema in `src/content.config.ts`. Adding/reordering an item = adding a file or changing its `order`. Each also gets a real page via `src/pages/[item].astro` + `src/pages/en/[item].astro`.
  - ⚠️ **`unlisted: true` takes an item off the menu WITHOUT deleting it** — out of the homepage menu (`buildMenuItems` filters) and out of the sitemap, but the page is still built and the URL still returns 200. `getStaticPaths` in `en/[item].astro` deliberately does **not** filter; that is what keeps the page alive. Restoring an item is deleting the one line. Use this rather than deleting a `.md`: the copy survives and no link already shared breaks.
- **The body is just paragraphs.** `firstParagraph()` in `src/lib/menu.ts` pulls the first one out as the homepage teaser; the page shows all of them. No separate excerpt field to keep in sync.
- **Hebrew blog**: `src/content/writing/he/*.md` (collection `writingHe`), rendered at `/posts` and `/posts/<slug>`. English has its own at `/en/writing` (collection `writingEn`, labelled "Posts" since 2026-09-07 — ⚠️ **the URL is still `/en/writing` on purpose**; renaming a live indexed URL costs redirects for no gain).
- Short strings (name, tagline, nav labels, footer, contact, newsletter copy) live in `src/data/site.he.ts` / `site.en.ts`, shapes in `src/data/types.ts`.
- `design/` holds the original 2026 prototype, reference only. `design/reference-assets/` is deliberately **not** named `assets/`, so it can't be confused with `public/assets/` (she once dropped a file in the wrong one).

**JS on the page:** zero, except `HomeMenu.tsx` on the English homepage and `ContactTabs`/`BookingPicker`/`ContactForm` on the contact page. Keep it that way — `SubscribeBox` is plain Astro with one inline script for exactly this reason.

## Working with Liraz

- **Claude writes the code; Liraz reviews and tests in the browser.** Git used to be hers alone; since 2026-11-30 she sometimes asks Claude to commit and push — **ask, don't assume**.
- **She does every dashboard action herself** (Vercel, Resend, Cloudflare, Google), even when Claude offers to do it via API or browser. ⚠️ **Ask before using her browser at all** — she said 2026-12-07 that it feels risky even read-only.
- **Screen-by-screen, one instruction at a time** on dashboard tasks. She screenshots each screen and asks; answer that screen only, never hand her a checklist. When two dashboards are in play she loses the thread — say "you're done in X, everything left is in Y."
- ⚠️ **A push to `main` IS a release.** Vercel builds every push; there is no staging.
- ⚠️ **No pull requests here — commit to `main` and push.** She works alone, so a PR only parks the change and adds a review step with no reviewer. The app's **Create PR** button sent one in 2026-12-09; she had not asked for it, and the branch was merged and deleted. `gh` is not installed on her Mac (nor Homebrew), so a PR cannot be opened from a session anyway.
- ⚠️ **Don't kill whatever is on port 3000** — it's her `npm run dev`. Point the preview at it (`preview_start` with a `url`, not `name`).
- **Don't re-attempt a CMS/admin UI.** Keystatic was built and reverted 2026-08-25; she found it confusing and is happy with plain files.

## Status

**The Hebrew site is finished and live.** Warm-paper palette, white nav bar and reading card, offer panels, the blog at `/posts`, the rebuilt homepage, the contact page, the newsletter and the analytics are all in production and verified there. Reviewed on her own phone 2026-11-29.

**The English homepage is the new one-pager** (built 2026-12-20, on `main`, **not pushed**): cool off-white and navy at `/en`, copy in `src/data/en-home.ts`, her About prose in `src/content/en-home/about.md`, styles under `.en-*` in `global.css`, components in `src/components/en/`. Booking and the message form are the same shared React components, side by side instead of tabbed. ⚠️ **Contact is the one DARK band on the page** and the footer under it stays pale, both her call; `BookingPicker` takes an optional `daysShown` so English lists one week plus a "More dates" link while **Hebrew, which passes nothing, is unchanged**. ⚠️ **The contact heading names BOTH actions** ("Let's talk. Pick a time slot that suits you or send me a message."), so neither column carries a lead line of its own: `BookingPicker` renders no intro paragraph at all when `intro` is `""`, and the English one-pager passes `""`. **Hebrew passes a real line and is unchanged.** ⚠️ **The message form is COMPACT here**, tighter than the same React component is on the Hebrew contact page, and entirely from outside: `.en-contact form` overrides its own `gap-[18px]` and `gap-1.5`, fields are 40px, the textarea is pinned to 76px with `height` as well as `min-height` (it carries `rows={5}`, which beats a min-height alone). Re-space ContactForm and those numbers stop matching. The topic dropdown **stays** (asked 2026-12-20): it is the only thing that says which offer brought the person, and booking asks the same question.

⚠️ **The two credential boxes under About MIRROR the offer ladders below, and each carries the site's own mark.** Bare box with a faded cap on the left, white card with a solid cap on the right; the ladders are the other way round. The fill and the solid cap always sit on the same box, because they are one signal. Matching the two sections was built and rejected (*"i liked it more when the rules were not the same"*, then *"mirroring i mean"*), and so were two equal panel-filled boxes: the panel is one step off the page ground, so a panel box on the ground barely reads as a box.

⚠️ **The mark in each box is `EnMark.astro`, the browser-tab icon redrawn in CSS colours, and the two are NOT the same.** The bare box gets the circle left EMPTY, the filled box the solid navy disc with a white ring: the mark mirrors the box it sits in, so it repeats the signal the fill and the cap already make rather than adding a second one. Her verdict 2026-12-20: *"i like it, it pull the eye there and makes it more interesting"*. ⚠️ **Fill and ring move together** — the empty mark's ring must be navy because it sits on the page, the full one's must be white because it sits on navy. ⚠️ **The outer circle is drawn at r=30.56 with a 2.88 stroke, not filled at r=32**, so both versions share an outer edge and come out the same size; the geometry is copied from `scripts/make-icons.mjs` and the two must change together. ⚠️ **The ring is NOT the favicon's warm paper** — English is the cold version.

⚠️ **The mark's size is the height of the title and body beside it**, never a fixed px: `align-self: stretch` plus `aspect-ratio: 1`, capped at 104px, and a fixed 54px once the boxes stack. Her instruction: *"in the size of the text (title and text)"*. The "More on..." link is deliberately outside that measurement, or the mark would be the height of the whole box.

⚠️ **`subgrid` locks the two boxes to each other** — two rows, the title-and-body block then the link, each cell spanning both. So both links sit on one line, both text blocks occupy one area and both marks come out the same size whatever the copy does (*"when it's not aligned in disturbes the eye"*). The bare box carries a **transparent 1px border** to match the filled box's real one, or every row in them sits 1px out. Do not restore `margin-top: auto` on the link; the row line places it.

**Four visuals were built and rejected here in one sitting 2026-12-20** before this one, and the reasons still hold for anything new: a drawn mark over the heading at 26px ("adds nothing, too small, placed without correlation to the text"), the same mark beside the text at 44px ("same issue... very generic"), and two of her own square photographs beside the text at 76px ("this is weird"). A meditation cushion and a tool icon came up and were argued down as the stock images of those two worlds. **What finally worked was hers, was already the site's own mark rather than a drawing invented for the section, and differed between the two boxes.** This is the section the repositioning doc means when it says a page that feels like it is not selling has credentials that are too quiet.

⚠️ **Every English MENU ITEM page is now in the new design** (2026-12-20): `/en/about`, `/en/pm`, `/en/meditation`, `/en/migration`, `/en/berlin`, all through one route, `src/pages/en/[item].astro` → `EnArticle.astro`, passing `palette="en2026"`. Her copy was not touched: *"same text, adapt design to this new one"*. `MenuItemContent.astro` was the legacy renderer and is **deleted** — nothing used it.

⚠️ **`/en/contact`, `/en/about` and `/en/writing` are DELETED** (2026-12-20, her call). English is now the one-pager plus four item pages (`/en/pm`, `/en/meditation`, and the unlisted `/en/migration`, `/en/berlin`) and nothing else. ⚠️ **`/en/writing` was SIX urls**, not one: the index, her two English posts and two tag pages. All seven removed URLs redirect, listed at the top of the `redirects` block in `astro.config.mjs`. ⚠️ **Her two English posts are NOT deleted, only unpublished** — `src/content/writing/en/post-1.md` and `post-2.md` are still in the repo and the `writingEn` collection still loads them; only the routes went. Reviving the section means adding routes back, not rewriting anything.

⚠️ **The redirects are 301, not the 308 this file used to promise.** That is Astro's default for a string destination and it matches all 44 existing post redirects; mixing the two would be the odd thing. Google treats them identically. The global trailing-slash rule is still a 308, and it is what makes every one of these fire for the slashed URL Google may hold.

⚠️ **`legacy` STILL cannot go, and the reason is no longer English.** `HtmlShell.astro` takes a `palette` prop and `global.css` has a block for each. Exactly one page still falls back to `legacy`: **`src/pages/booking-review.astro`**, her own approve/decline screen for every booking. ⚠️ **Deleting `BaseLayout`, `Header` or `Footer` would break her booking approvals.** They are kept for that page alone. `ContactContent`, `WritingListContent` and `WritingPostContent` were orphaned by the deletions and ARE gone. `site.en.ts` keeps its now-unused `contact` and `writing` blocks; the type makes them optional and they cost nothing if English writing returns.

⚠️ **Inner pages share `EnNav` via a `base` prop.** The one-pager's links are bare fragments (`#about`); an inner page passes `base="/en"` so they become `/en#about`. Leave `base` out and the one-pager's output is unchanged. ⚠️ **A paragraph that is nothing but bold becomes an `<h2>`** in `EnArticle.astro`, the same promotion the Hebrew reading card makes. That is what gives `pm.md` its "Now" / "Mentoring" / "Also relevant, AI" sections; the legacy design rendered them as bold paragraphs and the page had no structure at all. ⚠️ **The title measure sits on the `h1`, not the header around it** — `ch` is read against the element's own font-size, and 20ch on the header meant 20 characters of the 16px body font, breaking the PM title over five lines.

⚠️ **Page titles are `Title: Liraz Axelrad`, not an em-dash.** Changed 2026-12-20; a browser tab and a search result are places a reader sees.

Sitemap is **66 URLs**; the Hebrew archive is **47 posts**.

## Architecture and the rules that govern it

### Hebrew vs English components
Hebrew pages use `SiteLayout`, `ReadingCard`, `SiteNav`, `SiteFooter`, `ContactCard`. English still uses `BaseLayout`, `MenuItemContent`, `Header`, `Footer`, `ContactContent`. ⚠️ **The duplication is deliberate — do not try to generalise one component across both.** It ends when English is redesigned.

### Layout and CSS
- The reading card and its prose live in `global.css` as `.reading-card`, `.prose-he`, `.prose-post` — **not** in Tailwind class strings. A 600-character `class` attribute is unreadable and drifts.
- ⚠️ **`--card-pad` is what bleeding images cancel.** A photo inside the card uses `margin-inline: calc(-1 * var(--card-pad))`; the post cover also cancels `--card-top-pad`. Hard-code a pixel value anywhere and it silently stops lining up at phone width.
- ⚠️ **Panels and bands take their gutter from where they sit.** `OfferPanel` is inside `SiteLayout`'s `.page` wrapper, which already supplies side padding, so it only sets `max-width`. `InvitationBand` sits outside `.page` and carries its own 32px. Giving the panel padding too made it 40px narrower than the card at 375px.
- ⚠️ **Viewport-relative padding belongs on unbounded wrappers, never inside an element with a fixed `max-w`.** `px-[6vw]` inside a `max-w-[680px]` box eats the budget on wide screens; the rule is `px-[6vw] md:px-9`.
- `scrollbar-gutter: stable` on `html` prevents sideways shift between pages that do and don't scroll. `background: var(--color-bg)` on `html` is for first paint.
- ⚠️ **No `<ClientRouter />`.** Astro view transitions broke the browser back button on iOS Safari (exits the site instead of going back) and did **not** reproduce in Chromium. Removed 2026-09-01. Don't re-add without testing back navigation on a real iPhone.

### Content authoring rules
- ⚠️ **Subtitles are `## כותרת`, never `**כותרת**`.** VS Code has no RTL mode, so a closing `**` glued to the last Hebrew letter puts the cursor somewhere other than where it looks and she couldn't delete a character without deleting the markers. Applies in `.md` bodies and inside `:::panel` blocks. `.vscode/settings.json` goes with it: word wrap on, `files.trimTrailingWhitespace` **off** (the updates page uses a trailing double-space as a line break).
- **A paragraph that is entirely bold still renders as `<h2>`** (legacy support for her older files). A paragraph that merely *starts* bold is left alone — that's what keeps the updates page's heading-plus-subtitle paragraphs working.
- **Offer panels are fenced in the `.md`:** `:::panel` … `:::`. First bold line is the heading, each bold line after starts a column of bullets, a trailing paragraph becomes the closing line. Parser: `src/lib/panels.ts`. Panels always render under the card whatever their position in the file. Four pages have one: תרגול, ניהול מוצר, הגירה, ברלין — **אודותי deliberately has none.**
- ⚠️ **Markdown bullet lists need a blank line before the first `-`**, or `marked` won't start a list block.
- ⚠️ **Frontmatter is hand-written YAML — watch for Hebrew gershayim `״` closing a straight `"`.** Looks identical, breaks the glob loader with "can not read a block mapping entry". Check this first on any YAML load error.
- **Item body text is parsed as Markdown in both places it appears** — `marked.parse()` on the page, `marked.parseInline()` in the homepage teaser panel.
- ⚠️ **No dashes in copy, in either language.** Her rule, 2026-12-18: never an em-dash or en-dash as punctuation, anywhere a reader sees it. Use a full stop, a comma or a colon instead; number ranges are "20 to 200", not "20–200". Hyphens *inside* a compound word are not dashes and stay (`eight-week`, `30-minute`, `Mindfulness-Based`). This replaces the older Hebrew-only version of the rule.
- ⚠️ **Hebrew is never italic.** Browsers fake it by slanting. Her overheard-on-the-street lines are quote blocks; `cite` carries `font-style: normal`.

### Design rules (settled with her word by word — don't re-litigate)
- **Palette:** ground warm paper `#F4EFE1`, white cards `#FFFFFF`, panel `#EAE3D2`, hairline `#E2DAC7`, divider `#DED4BE`, navy accent `#1F3A5C` (hover `#16293F`), warm ink `#2E2822`, body `#3B4653`, muted `#5F5A4E`, brown `#84573F`, on-band text `#CBD8E6`. Everything is warm **except the navy** — one cold mark on warm paper. ⚠️ Whatever the ground, it must stay a visible step below `#FFFFFF`, or the white card stops reading as a layer.
- ⚠️ **Brown marks the metadata that says what a thing is — never anything clickable, never body text, never a heading.** Every date (hero date, post byline, card dates, archive rows and year headings, contact slot-day headings) and the reader counts. (The kind-label `הפוסט האחרון` over the hero was removed 2026-12-09 — her call, "over dramatic", and the date says it already.) Navy is for things you click. **Do not quietly drop it** — it was deleted once when she asked to remove "the orange background" and meant the sand *panel*, not the lettering. It is the only thing keeping the page from reading cold.
- **Every photo gets a 1px hairline.** Her archive is mostly grey Berlin, with Israel and India coming — **photo separation must not depend on tonal contrast with the ground.**
- **Every photo in a post is the width of the white card, including the cover, bleeding to the card's edges.** No full-bleed: her photos are 4:3 phone shots and a wide crop loses the top and bottom third. Captions stay inside the padding.
- **A photo stays only where the photo is the content**: her portrait on אודותי (round, centred, after the text), the city on ברלין. תרגול, ניהול מוצר and הגירה have none — there a photo only pushes the offer further down.
- **Buttons and tabs say the action:** `לקביעת שיחה`, `לשליחת הודעה`. The offer is named once per page in the prose beside the button. ⚠️ **Plain hyphen, never an em-dash, in Hebrew copy.** `חינם` is on no button. Spelling: **היכרות** with the yod, **עידכונים** with the yod.
- **Nav labels are one word each**, set in `site.he.ts` in reading order, not the items' `order`. They are **not** the long comma-list labels the `.md` files carry (those still feed the 404 page). Every nav link reserves the current-page underline as a 2px transparent border, or adding a hover line shifts the text.
- ⚠️ **The nav bar aligns name and links by BASELINE, not by box** (`align-items: baseline`, button `align-self: center`), only above 640px. Hebrew has flat tops and no real ascenders, so a shared baseline is what reads as level.
- ⚠️ **`לקביעת שיחה` and `צרו קשר` promise different things.** The nav button and closing band go to `/contact` (calendar) via its own `navCtaHref`; the footer goes to `/contact#message` (form) via `footer.contactHref`. They used to share one key — separating them is what stops the footer dragging the button with it.
- **Invitation bands:** the six item pages have one. `/posts`, each post, the homepage and `/contact` deliberately do **not**.
- **`/posts` has no visible `<h1>`** — `sr-only`, so the page still has exactly one for crawlers. Cards start 34px below the nav bar, matching `.reading-card` everywhere else; 20px at phone width.
- **Offering thumbnails show all or none** — one photo among three blanks reads as a bug. Regenerate with `node scripts/make-offering-thumbs.mjs <photo> <name>`.
- **The archive lists posts 7 onwards** (the six above it are the cards). The three cards at the foot of a post are the three newest others.
- **Phone-width menu collapses behind a hamburger.** ⚠️ **Progressive enhancement on purpose**: an inline script sets `data-js` on the bar and only then does the CSS collapse anything, so without JS every link is still there. Real `<button aria-expanded aria-controls>`, not a checkbox hack. Header is 69px at phone width, 81px above 640px.
- **On mobile the homepage menu navigates straight to the item's page** instead of opening the teaser panel — below `md` the panel renders off-screen below the menu, so tapping looked like nothing happened. `HomeMenu.tsx` just skips `e.preventDefault()` when `(min-width: 768px)` doesn't match. Bonus: the links work without JS. Don't "unify" this with desktop.
- **Footer stacks and centers below `md`; every footer link is `whitespace-nowrap`.** The fix was not a smaller font — that keeps the mid-label breaks and makes them harder to read.
- **The three social links are logos, not words** (`SocialIcon.astro`, one file for all three marks, used by both footers). Three glyphs read as one group; four named networks competed with `צרו קשר` and `English site`, the two links that matter down there. ⚠️ **Both footer rows are `align-items: baseline`, NOT center, and the marks are 14px.** A word's box holds empty space under the baseline for descenders, and none of these words has one, so centring dropped the logos 3.5px below the line the letters sit on - she read the row as crooked twice before this was found. Aligned this way a logo's bottom edge lands on the text baseline, because an icon link holds no text and a flex item without text takes its baseline from its bottom margin edge; the negative margin on `.social` puts that edge exactly at the glyph. **Change either half and the row goes crooked again.** ⚠️ **Both words are 14px and the marks are 11px — the LETTER height, not the font size.** Letters do not fill their font size: at 14px Heebo the ascenders of `English site` reach 10.5px and `Contact` about 10.2, so marks set to 14 stood 3.5px proud and she read that as "less space above the logos" even with the bottoms exact. At 11 the tops sit within 1px of the Latin letters. ⚠️ **Hebrew cannot also be matched** — `צרו קשר` is 8px tall because Hebrew has no ascenders, so a mark always stands ~3px above it. That is the script, not a fault. ⚠️ **Do not propose writing each footer in one script** (`אנגלית` on Hebrew, `Hebrew` on English) to dodge this — she thought of it herself 2026-12-09 and dropped it: a language switch is labelled in the language you are switching TO, so a visitor who reads no Hebrew could not find the English site. She wants to build English out properly one day, and that reader matters more then, not less. The English mirror link was 13px against Contact's 14px, and that one pixel was part of what read as crooked; the Hebrew row was always uniform, which is why that one looked right to her longest. ⚠️ **To check this, never trust canvas font metrics** (`actualBoundingBox*`) — they put the baseline up to 3.5px out here and sent two sessions after the wrong fault. Append an empty `<span style="display:inline-block;width:0;height:0">` to a text element instead: with no line boxes of its own it sits with its bottom margin edge exactly on the baseline. Measured that way all five bottoms match to 0. ⚠️ **The marks are `fill="currentColor"` on purpose** — each footer sets its own colour and hover, so the icons work in the warm palette and in English's legacy one without either knowing the other exists. The network name survives as `aria-label` and `title`. ⚠️ **Substack is out of both footers but stays in `sameAs`** (`PROFILES` in `seo.ts`) — that is identity proof for search engines, not a place to send a reader.
- **The contact page's tabs, fields and slot chips are restyled from outside** by a `.contact-card` wrapper in `global.css`, because those components are still shared with English. No React was changed, so `/en/contact` is byte-identical. ⚠️ The slot-chip rule excludes `.underline`, which keeps "לשינוי הזמן" a link rather than a chip.

### Fonts and performance
**Rubik** (name, headings, nav) + **Heebo** (body, forms), self-hosted via Fontsource. ⚠️ **`@fontsource/david-libre` is imported in `global.css` in three weights and nothing uses it** — delete it; every visitor downloads three files for nothing.

**CLS is 0 on production, and it took two halves:**
- `HtmlShell.astro` **preloads** the four files actually used (Rubik + Heebo, hebrew + latin; English gets the two latin), imported with Vite's `?url` so the href is the same hashed file the CSS points at.
- `vercel.json` caches `/_astro/*` as `public, max-age=31536000, immutable`. ⚠️ Vercel was serving hashed assets as `max-age=0, must-revalidate` — the default, and wrong for content-hashed filenames.
- ⚠️ **`vercel.json` is schema-validated and rejects any key it doesn't know, including `"comment"`.** A build failed on exactly that, which meant the preloads never shipped either. Only `source`, `headers`, `has`, `missing` in a headers rule. **Reasoning goes here, not in the JSON.**
- To re-measure: a `PerformanceObserver` on `layout-shift` with `buffered: true`, plus `performance.getEntriesByType('resource')` for woff2 start/end against FCP. The shift only shows if a font finishes *after* first paint. `heebo-math` / `heebo-symbols` are still fetched cold and deliberately not preloaded.

⚠️ **`_jsxDEV is not a function` = a stale Vite dep cache**, not a bug in the component that rendered blank. A dev server left running across hours of edits does this. Fix: stop it, `rm -rf node_modules/.vite`, start again. Also check for multiple stray `astro dev` processes.

## SEO, redirects and old URLs

- **Per-page `<title>`/description, `src/pages/sitemap.xml.ts`, `public/robots.txt`, hreflang alternates.** Descriptions on item pages and posts derive from their own opening paragraph via `toDescription()` in `src/lib/seo.ts`.
- **Structured data** (`src/lib/seo.ts`): `ProfilePage` + `Person` on both homepages, `BlogPosting` per post, `Blog` on the index. This is what gives Google and AI answer engines an *entity* to attach her name, role, Berlin location and profiles to. `sameAs` lists all four profiles including Substack even on English pages — it proves identity, it isn't a display list.
- **Canonical URLs are trailing-slash-free** (root aside), normalised in one `absolute()` helper in `HtmlShell.astro` used for canonical, hreflang and og:image alike.
- **`alternateHref` is `string | null`** — passing `null` emits no hreflang at all, correct for a page that exists in one language only. `hreflang="x-default"` points at the Hebrew URL wherever a real pair exists.
- **Social cards are generated**: `node scripts/make-og.mjs` writes `public/og-{en,he}.png`. ⚠️ **The SVG renderer does right-to-left reordering correctly, but only if left alone** — adding `direction="rtl"` or pre-reversing the Hebrew both produce mirrored gibberish. Right-alignment is `text-anchor="end"` and nothing else.
- **Favicons**: `node scripts/make-icons.mjs public` draws and encodes all three (there is no ImageMagick on this machine). Ring warm paper `#F4EFE1` on navy `#1F3A5C`. ⚠️ **Stroke width is optically hinted per size** — her preferred 0.045 is 0.7px at 16px and dissolves, so 16px uses 0.10, 32px 0.07, 48px 0.055. Never hand-edit the binaries. The constants are at the top of the script and **must be read from, not retyped** — a past bug had both colours typed out by hand, so editing them changed only the `.ico`.
- ⚠️ **`trailingSlash: "never"` is what makes every redirect fire.** Astro collapses `/about-me` and `/about-me/` into one regex `^/about-me$`, which does **not** match the trailing-slash URL Google indexed. `trailingSlash: "never"` emits a global `^/(.*)/$` → 308 that runs first, giving a two-hop chain Google follows happily. **Don't remove this setting.**
- **48 redirects live in `astro.config.mjs`**: 44 old WordPress post URLs → her own `/posts/*`, plus `/about-me` → `/about`, `/mbsr` → `/meditation`, the mindfulness category, `/my-mindfulness-offering*`, and `/page/2`–`/page/3`. Generated by `node scripts/make-post-redirects.mjs`; the Substack↔local mapping is committed at `scripts/substack-slug-map.json` (nested: `bySubstackSlug` and `byPostId` — a deleted post must come out of **both**).
  - ⚠️ **A dynamic pattern (`"/[year]/[month]/[day]/[slug]"`) does NOT work** — with `output: "static"` Astro fails the build on a `[param]` route with no `getStaticPaths`. The explicit list is the only route.
  - The Hebrew category is listed twice, literal and percent-encoded, because clients may send it **lowercase**-encoded, which the uppercase regex misses.
  - ⚠️ **Verify redirects by following the whole chain and comparing exactly** — a first check compared only curl's first hop with a substring match, so two-hop chains looked broken while `/about-me/` falsely passed (`/about-me` contains `/about`). Use `-L` and compare the final URL. Check `.vercel/output/config.json`, not `dist/`.
  - **Query strings pass straight through** and need no handling.
- **`data-nosnippet` on the homepage menu** (`HomeMenu.tsx`, on the number and label spans). Google was building the homepage snippet by scraping the menu — `01אודותי, מי אני?02ניהול מוצר` — instead of the meta description. ⚠️ **Display only: the text is still indexed and still counts for ranking.** The numbers are also `aria-hidden`.
- **`src/pages/404.astro`** is Hebrew (the old site was Hebrew), lists every Hebrew menu item plus contact, one LTR line pointing English visitors at `/en`. `noindex`, out of the sitemap.
- **Search Console is a Domain property**, verified by a TXT record at the apex added by hand. ⚠️ **That TXT must never be deleted**, and never *edit* the SPF record beside it. The Sitemaps field needs the **full URL**. ⚠️ **"Validation failed" on the 404 list is permanent and is not a fault** — `/wp-*.php`, `/*` and `/wp-content/*` are old `robots.txt` Disallow patterns Google logged as pages; they can never return 200. **Don't re-run validation.** Old post URLs moving to "Page with redirect" is the success state.
- ⚠️ **Always re-test a reported 404 live before changing anything** — Google's data often predates a fix.

## Infrastructure

**Registrar + DNS: Cloudflare.** Transferred from WordPress.com 2026-09-03, expiry 2027-12-12. Only follow-up ever noted: confirm auto-renew is on.

**DNS records** (both **DNS-only / grey cloud** — proxying breaks Vercel's cert):
- `A` `@` → `216.198.79.1`
- `CNAME` `www` → `8436b98fdcb2f138.vercel-dns-017.com`

⚠️ Vercel's dashboard is the source of truth; the widely-quoted `76.76.21.21` / `cname.vercel-dns.com` are legacy and the `www` target is **project-specific**. **Canonical is the bare domain**, and `astro.config.mjs` uses `site: process.env.PUBLIC_SITE_URL || "https://lirazaxelrad.com"` — ⚠️ `||` not `??`, because Vercel once auto-imported that var as an empty string and `??` doesn't fall back on `""`. If the canonical ever flips, change both places together.

**Email has two independent halves, deliberately:**
- **Receiving — Cloudflare Email Routing on the apex.** MX `route1/2/3.mx.cloudflare.net`, SPF `v=spf1 include:_spf.mx.cloudflare.net ~all`, Cloudflare-managed `cf2024-1._domainkey`. `hello@lirazaxelrad.com` → her personal Gmail. **Locked in the UI — don't edit.** Her Gmail lives only there, never in code.
- **Sending — Resend, verified, region Ireland, records on the `send.` subdomain.** MX `send` → `feedback-smtp.eu-west-1.amazonses.com`, TXT `send` → `v=spf1 include:amazonses.com ~all`, plus `resend._domainkey` and `_dmarc` on the apex.
- ⚠️ **Keep "Enable Receiving" OFF in Resend** — it would add Resend MX to the apex and break the `hello@` forwarding. Manual setup was chosen over auto-configure to avoid granting standing DNS write access.
- ⚠️ **Testing `hello@` from her own Gmail always looks broken** — it forwards to that same Gmail and Gmail deduplicates it away. Cloudflare emails a "Missing email from … to …" notice. **Test from any other address.** Not a DNS fault.
- `contact.ts` sends `from: "Website contact form <noreply@lirazaxelrad.com>"` (no inbox) with `replyTo` set to the visitor.

**Vercel env vars** — `RESEND_API_KEY`, `RESEND_SEGMENT_ID`, `BOOKING_SECRET`, `CALENDAR_ICS_URL`, `PUBLIC_UMAMI_WEBSITE_ID`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`. Traps, each of which cost a session:
- ⚠️ **Changes only apply to the NEXT deployment.** Set the variable, *then* push.
- ⚠️ **`PUBLIC_*` is inlined at BUILD time**, not read at runtime — a push made before the variable exists produces pages with no tag at all and looks like broken code.
- ⚠️ **Vercel's "Add Environment Variable" dialog has one Type radio for ALL rows.** `PUBLIC_*` must be **Config**, secrets must be **Secret**, so a mixed paste cannot be saved in one go and pasting a block also duplicates rows. **Add them one at a time.**
- ⚠️ **`BOOKING_SECRET` differs between `.env` and Vercel.** That is fine, and it's why a locally-signed confirm link is refused by the live site.
- ⚠️ **A stale `astro dev` is the first suspect when a new env var "doesn't work"** — Astro reads `.env` only at startup. Diagnose with `ps -o lstart= -p $(lsof -ti:3000)` against `stat -f %Sm .env`.
- **Function region is `fra1` (Frankfurt)**, matching the Redis database and her readers. ⚠️ **Hobby allows exactly one region and Save stays greyed out while two are ticked** — untick `iad1` first. Dashboard setting, not `vercel.json`.
- ⚠️ **Vercel's Hobby plan is non-commercial only** and her site sells mentoring and takes bookings. Flagged to her 2026-12-03; no decision. Vercel Pro ($20/mo) fixes it.

## Booking — live since 2026-09-07

Visitors book a free 30-minute call on `/contact` (tabs: book / send a message). **She approves every booking by hand.**

**There is no database, deliberately.** The whole booking travels inside an HMAC-signed token in the approval link, so nothing needs remembering between the request and her clicking approve. Her calendar is the record. ⚠️ If a DB is ever genuinely needed, use **Neon** (sleeps and wakes on demand), **not Supabase** — its free tier *pauses* after ~7 days of low activity, exactly wrong for a quiet page, and her website's public endpoint shouldn't share a project with her expense tool's data.

**Files:** `src/config/booking.ts` is **the only file Liraz edits** (timezone, duration, buffer, notice, horizon, weekly availability, blocked dates, location). `src/lib/booking.ts` does slots, signing and `.ics`. Routes: `api/slots.ts`, `api/book.ts`, `api/booking-decision.ts`, plus `booking-review.astro` (her approve/decline screen, `noindex`).

**Her real hours** (Europe/Berlin): Mon 09–12, Tue 14–17, Thu 09–12 + 14–18, Fri 09–12. ⚠️ **The last slot must start at least `duration` before the window ends** — re-check this whenever she changes hours. `dateAvailability` sets one-off hours for a single date and **replaces** that day's weekly windows (so it can open a day its weekday is normally closed); `blockedDates` still wins over it.

**Don't undo these:**
- ⚠️ **The approval email links to a page with buttons, not a one-click approve URL.** Mail providers follow links to scan them; a GET that confirmed a booking could be fired by a scanner. The buttons POST.
- ⚠️ **The slot is re-validated server-side** in `api/book.ts` against `availableSlots()`. Without it a crafted request could book 3am.
- **Slots step by duration + buffer (60 min)**, so 09:30 booked → next offered 10:30.
- ⚠️ **Timezone conversion is two-pass** (`zonedTimeToUtcMs`): the first pass uses the offset at the wrong instant, the second re-reads it at the corrected one. Verified against the real trap — Israel starts DST the Friday before the last Sunday of March, the EU waits for the Sunday, so for ~2 weeks the Berlin↔Jerusalem gap is **+2h, not +1h**. A non-existent wall-clock time resolves forward rather than crashing. **Never replace this with a fixed offset.**
- ⚠️ **An unanswered booking request is completely safe to leave.** Nothing is stored, `api/book.ts` emails **only Liraz**, and the approve/decline link **never expires**. Blocking the time changes nothing. When a request arrives for a day she can't do, the right move is a personal email, *not* clicking Decline — that sends a second, colder automated version of the same message.

**Calendar (Stage 2, live 2026-09-08):** reads Google Calendar's **secret iCal address** (`CALENDAR_ICS_URL`) — read-only, no OAuth, no Cloud project, no expiring tokens. Recurrence expanded with **`ical-expander`**, never hand-parsed. Busy periods are widened by `bufferMinutes` **on both sides**; overlap is strict, so a call ending exactly when a meeting starts is still offered.
- ⚠️ **Fails open on purpose.** Feed unreachable → offer everything and log. She approves by hand, so an outage costs one decline; failing closed shows an empty page that looks broken.
- **Her two manual overrides, no code needed:** mark an event **Free** in Google Calendar and it stops blocking; **all-day entries don't block by default** (`blockOnAllDayEvents: false` — they're usually birthdays). Real absences go in `blockedDates`.
- ⚠️ **Three traps when a block "doesn't work", in this order:** (1) an "out of office" event can be marked **FREE** and then blocks nothing — only Google's actual *Out of office event type* is busy-by-default, a plain event merely titled that takes the calendar default; (2) a busy period ending exactly at a slot's start still kills that slot, because busy is widened both sides; (3) the edge cache. Diagnose by reading the feed directly with `ical-expander` and printing `startDate/endDate`, `isDate` and `TRANSP`. Bypass the cache with a junk query param (`/api/slots?cb=123`) and check `x-vercel-cache: MISS`.
- **Edge caching took cold loads 8.1s → 0.12s.** `/api/slots` sends `Cache-Control: public, s-maxage=300, stale-while-revalidate=86400`. Her feed is 2.2MB, so the parsed intervals are also cached in module scope (5-min TTL) — caching only the download still cost ~0.7s re-parsing.
  - ⚠️ **The long stale window is long *because* the site has few visitors, not despite it.** With sparse traffic almost every visitor is a cold request. **Don't "tidy" it down to a few minutes.**
  - Safe to cache publicly because the response is identical for everyone (UTC instants; the browser converts). ⚠️ **If anything visitor-specific is ever added, this header must change.**

**Spam protection** (`src/lib/antispam.ts`) on booking, contact and subscribe. ⚠️ **No CAPTCHA, deliberately** — this site's job is being easy to reach, and reCAPTCHA would ship every EU visitor's data to Google. **Cloudflare Turnstile is the agreed escalation** if spam ever gets through. Three invisible layers: an **off-screen honeypot** named `website` (off-screen, not `display:none`, which bots detect); a **signed form token** from `/api/form-token` rejecting anything submitted under 3s or without loading the page; a **per-IP throttle** (5 per 10 min). Plus length caps.
- ⚠️ **All rejections answer the same generic 400** and never name the check that caught them.
- ⚠️ The rate limit is module scope, so on serverless it is **per-instance, not global** — a speed bump, not a wall. Right trade at this size.
- ⚠️ **If these forms are ever refactored, re-test in a real browser** by intercepting the outgoing request to confirm a valid token is attached. A broken token flow silently 400s every genuine visitor.

**Not built:** cancel/reschedule links. A visitor who needs to change a booking emails her. Hebrew booking copy in `site.he.ts` is Claude's and unreviewed.

## Newsletter — live and proven end to end 2026-11-30

Her posts are her only marketing, so the list ships with the blog. Email carries **2–3 paragraphs plus a link**, not the whole post — the point is to get readers onto the site where the offerings are. Resend segment: **37 contacts** (36 imported from the Substack export; 7 obvious bot signups were dropped, because sending reputation is shared with her contact form and booking mail).

- **`src/lib/newsletter.ts`** — the address travels inside the confirm link, HMAC-signed with `BOOKING_SECRET`, **no database**. Confirm links expire after 30 days (unlike the booking approve link, because a stale subscribe link in a forwarded mailbox is worth closing).
- **`src/pages/api/subscribe.ts`** — the three antispam layers. ⚠️ **It cannot degrade without `BOOKING_SECRET`** (contact can): the secret signs the subscription, so a missing one is a 500. Only a malformed address gets its own code; spam rejections stay identical.
- **`src/pages/newsletter/confirm.astro`** — ⚠️ **follows the SIGNATURE, not the Resend write.** A valid signature can only have come from a link this site mailed, so if Resend is down it still confirms, logs loudly, and **mails her the address**. Telling a genuine reader their link is broken is the one unrecoverable failure.
- ⚠️ **Any Resend `error` means NOT stored** → warning mail to `hello@` naming the error. A duplicate re-subscribe costs one needless mail; that is the right trade, because a silently lost subscriber is not recoverable. (Resend returns *success* for a repeat signup, so this fires rarely.)
- **`src/components/SubscribeBox.astro`** — four variants: `hero` (outlined button, since navy "להמשך הקריאה" sits right above), `card`, `panel`, `plain`. ⚠️ **One strip per post, after the third paragraph, and NONE at the foot** — catch the reader while they're still reading. The `card` variant is therefore currently unused; kept because this is the decision that gets revisited. **The box is a heading and a field — no explanatory line.** She cut it 2026-12-09 as clutter that restated the heading; `blurb`/`blurbShort` are gone from the type, not just unused. ⚠️ **`panel` is the exception** — it has no heading, so `panelLine` is all it says. The heading's own bottom margin is now the whole gap to the field.
  - ⚠️ **Every CSS rule is prefixed `.subscribe` on purpose.** The box renders inside `.prose-he`, and a bare-element rule ties on specificity with `.prose-he h2`. Don't tidy the prefixes away.
  - ⚠️ **`[hidden]` loses to `display: flex`** — `.subscribe [hidden] { display: none }` is what hides the form after a successful signup.
- **`?utm_source=newsletter` hides every box**, via an inline script in `HtmlShell.astro`'s `<head>` (it has to be in the head, or the box paints and then vanishes). It's an **exact match**, so any other `utm_source` value is inert.
- **`scripts/send-broadcast.mjs`** — newest post (or `--slug`) → subject, preview text, cover, opening paragraphs, UTM link, `{{{RESEND_UNSUBSCRIBE_URL}}}`, created as a **draft**. It never sends; she reads and sends from the dashboard. `--dry-run` prints and touches nothing. Skips images, headings and quote blocks when picking the teaser. **Her byline is her own wording** — `לירז אקסלרד, כותבת (מברלין) על החיים עצמם`. Don't paraphrase it.
- ⚠️ **`dir="rtl"` and `text-align` must sit on the CONTENT div, never on `<html>` or `<body>`.** Gmail discards those two elements. Applies to any new email template.
- ⚠️ **A Resend API key can have "Sending access" only; creating a contact needs full access.** This cost a real lost signup — mail sent fine, contact never arrived. **Check the key's permission before suspecting anything else.** Diagnosis shortcut: if `emails.list()` shows no mail for an attempt, the failure was in `api/subscribe` (token/honeypot/throttle), not the mail path.
- ⚠️ **The form token is fetched on LOAD, and a submit waits until it is 3.5s old.** It used to be fetched lazily on first focus, so anyone with autofill could submit without focusing the field and was rejected for being under the 3s minimum — a guaranteed failure for exactly the quickest visitors.
- **Not done:** no-JS visitors get a `<noscript>` line pointing at the contact form. The other two forms share this limitation.

## Analytics — three layers, live 2026-12-04

Vercel's own dashboard, Umami for the reading, and a counter of our own for the remembering.

- ⚠️ **Vercel's Routes tab groups every post as `/posts/[slug]`; the Pages tab shows each real URL.** Say this first if "I can't see per-post numbers" comes up again. The real ceiling is **retention**: Hobby keeps one month, Pro twelve.
- **Umami** (`PUBLIC_UMAMI_WEBSITE_ID` = `fbaafc74-5694-49e1-9726-fa1df2dd284d`, optional `PUBLIC_UMAMI_SRC`): one script in `HtmlShell.astro`, inert until the env var is set. Free plan keeps **6 months**. No cookies, so no banner — same reason GA4 was turned down. ⚠️ **`data-domains="lirazaxelrad.com"` is what keeps `npm run dev` out of her statistics** — without it every local page she opens while writing lands in the dashboard.
- **Lifetime counter** — `/api/hit` + Upstash Redis (`lirazaxelrad-post-counts`, **Frankfurt**, free plan, ⚠️ **eviction OFF** — eviction would silently drop the oldest posts' counts, the opposite of "lifetime").
  - ⚠️ **This is the first thing on the site that needs storage.** Booking and the newsletter dodge a database by hiding data in a signed link; counting *is* remembering, so there is no signing trick here.
  - `readers` is a **HyperLogLog** (`PFADD`/`PFCOUNT`): distinct readers in ~12KB per post however many. Three commands per view against 500k/month.
  - ⚠️ **The reader mark uses a DAILY-rotating salt** (`sha256(day + secret + ip + ua)`), so nothing identifies anyone and no banner is needed. **The cost: reading the same post on two days counts as two readers.** The number is honestly "readers", never "distinct humans".
  - **`facebookexternalhit` is the bot that matters**, not Googlebot — she shares every post there and Meta fetches each link for its card, which would inflate exactly the posts she promotes hardest.
  - **Slugs are validated against the real collection**, not a regex, so a script can't invent keys.
  - ⚠️ **`flooding()` in `lib/counter.ts` is NOT `rateLimited()` from `lib/antispam.ts`** — the forms allow 5 per 10 min, right for sending a message and wrong for reading. This one allows 60.
  - **No form token and no honeypot here, deliberately** — nothing is sent; the realistic abuse is inflating a count, and a token would mean a second request per page view to defend two integers.
  - **Fails open and silent.** No Upstash variables → no numbers, no error.
  - **`SHOW_FROM = 25`**, decided server-side so it lives in one place. "3 קוראים" under an article is worse than silence. The counter runs from day one; only the display waits.
  - **`node scripts/post-counts.mjs`** prints every post's totals, including ones below the threshold. ⚠️ **It prints the SLUG, not the Hebrew title.** A terminal has no RTL mode and prints Hebrew in logical order, so the words read backwards. **Do not reverse the string to compensate** — that is what produced mirrored gibberish on the social cards. `--titles` prints Hebrew for a terminal that handles it; either way the name goes **last** in the line or it drags the columns out of alignment.
  - ⚠️ **The counter starts from 2026-12-04, not from each post's publication date.** For the first months the numbers compare *recent attention*, not lifetime popularity.

**Moving to Cloudflare was considered and rejected 2026-12-03.** Its analytics keeps *less* (~90 days vs Umami's 6 months); ⚠️ **`/api/slots` would break** — free Workers allow 10ms CPU per request and parsing her 2.2MB feed measures ~700ms, so she'd need Workers Paid and the "free" move isn't free; and it would mean redoing 48 redirects, the cache headers that got CLS to 0, and re-verifying email, booking and the newsletter. The one real point in its favour is the commercial-use clause above.

### Bot traffic, and why the numbers looked wrong — 2026-12-07

Liraz saw 134 of 271 weekly page views on `/404`, 92% bounce, traffic from countries with no reason to visit. **It was a scanner sweep, not a broken link.** Checked first and all clean: every live page 200, every internal `/posts/...` link and all 44 redirect targets resolve.

- **The signature is worth memorising:** Singapore 49% + China 17% + Hong Kong 7%, **100% desktop, 96% Windows**. No real audience is that uniform — her readers come off Facebook and Instagram, so they're mostly mobile. One fixed fake user-agent produces exactly this.
- **Firewall → Bot Management** showed **81.4% of 12k daily requests were bots**: `ai_scraper` 2.5k, `headless_chrome` 1.4k, `automated_browser` 1k, `http_library` 701, `unknown_crawler` 499.
- ⚠️ **Only the headless-browser ones reach the analytics.** Vercel Analytics and Umami are client-side scripts, so a plain crawler is invisible to them while a headless Chrome counts as a visitor. That's why the Firewall's 81% is far higher than the pollution in Analytics.
- ⚠️ **Vercel labels every 404 as `/404`**, so it can't say which URL was tried. **Umami records the real path** — use it next time.
- Vercel's firewall already 403s the classic PHP exploits; the generic guesses (`/admin`, `/.env.production`, `/backup.zip`, `/.git/config`) fell through to her 404 page, which loads the analytics script. Nothing was ever at risk.

**Fix: Bot Protection → Challenge** (Firewall → Bot Management → Configure → Publish Changes). She set it herself 2026-12-07.
- **Hobby offers Off / Log / Challenge — no Deny.** Custom rules cap at 3 and weren't needed. Verified bots are excluded, so Google, Bing and `oai-searchbot` are unaffected.
- **Verified after:** curl gets a `Vercel Security Checkpoint` (429); a real browser loads `/posts` in full.
- ⚠️ **AI Bots stays on Allow, both toggles off.** She wants AI retrievers finding her. Don't "tidy" this while blocking bots.
- ⚠️ **The one open risk is Facebook link previews, UNVERIFIED.** Vercel's docs say `facebookexternalhit` is a verified bot and excluded, but several community threads report Meta's crawler getting 403 on Hobby anyway, from system-level DDoS mitigation that project rules can't override. Facebook and Instagram are her *only* channel, so **if a shared post stops showing its preview card, set Bot Protection back to Off first and ask questions after.** Those reports predate this change, so the risk may not be new.
- Her biggest *verified* crawler is `baiduspider` at ~468/day — useless to her, but it runs no JS so it never touched the analytics. Left alone.
- **The post reader counts were never affected** — `/api/hit` only fires on real post pages.

## Content

**Every menu item on both locales has real copy.** Hebrew has six (אודותי, ניהול מוצר, תרגול/מדיטציה, הגירה, ברלין, חדשות ועדכונים); English shows **four** (About, PM, Meditation, Posts). **Migration and Berlin were taken off the English menu 2026-12-09** — her call, "leave only 4 pages for now" — via `unlisted: true`, not deleted: the copy and the URLs are intact. ⚠️ **They are still indexable**: out of the sitemap and unlinked from the site, but the Hebrew הגירה and ברלין pages still point at them with `hreflang`, and anything Google already has stays until it re-crawls. Making them truly invisible to search means `noindex` on unlisted pages — offered 2026-12-09, she did not take it up. ⚠️ **`חדשות ועדכונים` is Hebrew-only** — per the independent-menus design that's expected, not a bug, but it was never confirmed whether English should have an equivalent. It is also where the reading-group invitation lives (six sections: התאריכים, המקום, השקעה, נוכחות, ספר, הרשמה), and she wants it there until she writes something new.

**English menu labels** were reworked 2026-09-03 — `label` and `eyebrow` are identical on all six. ⚠️ The useful test for a comma-list label is *what the comma is doing*: listing genuinely distinct things reads as scope ("Meditation, Buddhism, MBSR"); widening from concrete to emotional reads as voice (Hebrew's "הגירה, מעבר, שינוי"); **three near-synonyms read as hedging or SEO**, which is why "Migration, Relocation, Expats" became "Migration, Transition, Change". English navigation has a bias Hebrew doesn't — comma-lists there are strongly associated with keyword tagging.

**Heading structure:** every content page has exactly one `<h1>`, its own title. ⚠️ `Header.astro` used to wrap the site name in `<h1>` on every page, telling crawlers each page was about "Liraz Axelrad" *and* its own subject; it's a `<p>` with byte-identical styling now. **The homepage is the deliberate exception** — `HomeMenu.tsx` keeps the name as `<h1>` there.

### Substack

**All 47 posts live in this repo**, imported 2026-11-29 from her Substack export with 348 images in `public/assets/posts/<slug>/`. She has **not** closed the account but has stopped publishing there.

- ⚠️ **Slugs are English, never Hebrew** — her ruling ("sharing them creates endless and ugly url"), correct, they percent-encode. The 10 newest had meaningless Substack slugs (`275`, `d24`, `ai`…) and were renamed; the other 38 kept readable ones. Every post keeps `substackUrl` in frontmatter.
- **Her overheard-on-the-street lines are quote blocks**, since Hebrew can't be italic. Inline mid-sentence italic stays emphasis and is styled non-italic.
- ⚠️ **All 256 figcaptions are empty** and so is every `alt` — she never captions on Substack. **Don't invent them.** Images aren't lazy-loaded either.
- **Images were pulled through Substack's CDN resizer** at `w_1456,f_webp,q_auto:eco` (~110KB each, 46MB total); `q_auto:good` was 74MB for no visible gain at the 744px reading width. Covers also get a `thumb.webp`.
- **`node scripts/relink-to-local-posts.mjs`** rewrote all 54 links that pointed at Substack (the 44 redirects, 9 in `meditation.md`, 1 in `updates.md`). Idempotent, `--check` for a dry run. It deliberately leaves her Substack **profile** links alone (`about.md`, `sameAs` — the footer's was removed 2026-12-09).
- **Nine of the ten Substack-native posts were truncated by hand** to two paragraphs plus a link to her site; the tenth was deleted. This passes the established page's standing to hers without breaking links already shared. Deleting them outright was rejected — Substack won't redirect off-site.
- ⚠️ **Substack serves a STALE CACHED page at the plain URL for a while after an edit.** Add a junk query param (`/p/275?cb=123`) to see the truth. **Don't conclude an edit didn't save.**
- ⚠️ **Substack will not let a writer set a post's canonical elsewhere**, so for the back catalogue Google will usually keep the older Substack copy. Going forward it's solved: publish on her site first and let the newsletter carry a teaser plus a link.
- ⚠️ **Substack's archive API changed shape** — `GET /api/v1/archive?sort=new&limit=12` now returns `{posts, nextCursor}`, not a bare array, and rejects `limit=50`. Page with `cursor=`, not `offset`. It 403s `urllib` but not `curl`/`fetch`.

## Publishing routine

**`PUBLISHING.md` at the repo root is Liraz's own step-by-step** for publishing a post and mailing it: write the `.md`, check at `localhost:3000`, push (which IS the release), then `node scripts/send-broadcast.mjs` for a draft she sends by hand. **It is the one document here written for her rather than for Claude — keep it short and free of jargon**, and current whenever any of that changes.

## Repositioning the English site

**English is at the design stage, no longer parked** (2026-12-18): a one-page design with settled hero copy and four of her own photographs, mocked up at `design/english-2026/onepager-centred.html` (**she prefers the centred hero**; `onepager.html` is the same page with the hero left-aligned). Nothing is built in Astro yet. ⚠️ **A long session of bolder alternatives was refused one after another** (duotoned photographs, a collage of coloured boxes, eight palettes, oversized type) and the reasons are written down; read them before proposing a look. ⚠️ **The palette is COOL, and warm paper is now a dead end here.** Off-white `#FBFAF7` with clay `#B0533A` was settled on a mockup 2026-12-18 and then rejected on the real page 2026-12-20: *"something less common, like the hebrew site maybe, not the sand brownish like all sites made by claude"*, then *"tired of those, show me options without them"*. It is now ground `#f7f8f9`, second surface `#e9edf2`, accent **navy `#1f3a5c`** — the Hebrew site's own navy, so the two languages read as one person. Chosen live against stone green, slate violet, oxblood and a fully dark page. **Green was the runner-up and lost on positioning, not looks**: it signals meditation, while her line leads with the twenty years in product. **A whole-dark page was refused** because her photographs are pale and glow out of a dark ground, and because it would undo her own decision that contact is the one dark band. ⚠️ **Do not reintroduce beige, sand, clay or brown to English** — she has named warm paper twice as what makes a page look machine-made. Hebrew keeps its warm paper; English is deliberately the cold one. ⚠️ **If colour is reopened, swap one variable on the real page and give her a switcher** — abstract samples and fresh mockups told her nothing, both times. The plan of record — the line, the positioning statement, the offer ladder and the buyer analysis — is in [`docs/english-repositioning.md`](docs/english-repositioning.md). Decided 2026-09-07 and extended 2026-12-18. Read that file before any English work; it is deliberately out of this one so it doesn't load into every session.

## What's next

**Nothing is outstanding on Hebrew**, which is finished. **English is built and unpushed**: the one-pager works and every word on it except About is still a placeholder she will rewrite in `src/data/en-home.ts`. See the repositioning doc.

**The English rebuild is COMPLETE as of 2026-12-20 and is sitting unpushed on `main`.** The one-pager, the four item pages, the redirects for the three deleted pages. ⚠️ **Nothing of it is live** — lirazaxelrad.com still serves the old English site. **What is left is hers: the copy.** Every word on the one-pager except About is placeholder, in `src/data/en-home.ts`; the item pages carry her real copy already, in `src/content/menu/en/pm.md` and `meditation.md`.

**The three pages are gone, done 2026-12-20** — see the deletion note in the status section above for what replaced them. What the job turned up, worth keeping because the same traps apply to any future removal:
- ⚠️ **A section is more URLs than its name.** "Delete /en/writing" was six URLs: the index, two posts, two tag pages, all indexed and all in the sitemap.
- ⚠️ **Her own copy linked at the deleted page six times.** Every `[...](\/en/contact)` in `menu/en/*.md` was rewritten to `/en#contact` so readers go straight there instead of through a redirect.
- ⚠️ **hreflang had to be unpicked, in BOTH item routes.** `alternateHref` fell back to `"/en"` for any item with no English twin, so `/about` and `/updates` both claimed `/en` alongside the Hebrew homepage. It is `null` now, and `SHARED_IDS` in `src/pages/[item].astro` and `src/pages/en/[item].astro` are the two halves of one list: **change them together.**
- ⚠️ **The Hebrew `/contact` page lost its English twin** and passes `alternateHref={null}`. A fragment (`/en#contact`) cannot be an hreflang target.

**The legacy cleanup lands in the same commit as the redesign**: the `legacy` palette block in `global.css`, the fallback in `HtmlShell.astro`, and `BaseLayout`, `Header`, `Footer`, `MenuItemContent` and `ContactContent`. They exist only to serve these pages. ⚠️ **All together, or the build breaks.**

**Copy is hers.** Build the structure with the existing text as placeholder, the way the homepage was done; she rewrites in place afterwards without touching layout.

Two things to glance at, neither a task:

1. **The next post she shares on Facebook** — check the preview card renders. If not, Bot Protection → Off (see the bot section above).
2. **Search Console**, over the next week or two. Old post URLs moving to "Page with redirect" is the success state, not an error. One freshly broken URL is expected: `/posts/reading-group-and-berlin-sublet`, deleted on purpose (restore with `git show 2b0a4a2^:src/content/writing/he/reading-group-and-berlin-sublet.md`). Spot-checked 2026-12-04 — `/about-me`, `/mbsr`, `/2020/12/05/strolling`, `/page/2`, `/my-mindfulness-offering` all resolve.

Smaller, none urgent:
- **Every post image has empty `alt`** (256). Nothing to copy from and inventing them isn't Claude's call. Images aren't lazy-loaded.
- **Per-post Open Graph images** — posts fall back to their own cover, which is most of the win. `HtmlShell.astro` already takes an `image` prop.
- **Quote attributions** — her Substack quotes are one line with the attribution inside; the design splits them into quote + `cite`. Can't be split by machine without guessing. Manual, per post, whenever she feels like it.
- **Delete the unused `@fontsource/david-libre` import** from `global.css`.
- **`public/.DS_Store` is committed and served.** Harmless but untidy; offered 2026-09-01 and she didn't take it up.
- **Fix the missing blank line before the second bullet list** in `content/writing/en/post-1.md`.
- **Parked:** Hebrew `<h1>`s read slightly darker than English at identical CSS — a Rubik variable-font calibration quirk, not a bug. Fix would be `[dir="rtl"] h1 { font-weight: ~450 }`. She noticed it and deprioritised it herself.
- **`drafts/stress-addicts-2026.md`** is an unpublished draft of hers from 2026-11-30, deliberately untracked. **Ask before committing it.**
