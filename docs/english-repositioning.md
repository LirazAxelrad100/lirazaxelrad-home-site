# English site: repositioning around meditation teaching

Decided 2026-09-07 in a consulting session. **Nothing has been built** — the English site is still the old cream palette and the old layout. This is the plan of record for when it is picked up.

Her goal: **paid work as a meditation / dharma teacher inside tech companies** — Berlin, Israel, anywhere English-speaking.

- **The reframe that reversed her own diagnosis:** the PM/meditation split isn't the problem — the PM career is the *only* reason the meditation pitch is credible to this buyer. Plenty of teachers can sell mindfulness to tech; almost none have shipped product under that pressure for twenty years. The fault was presenting two identities on a menu rather than one argument.
- **Decision: English becomes the professional pitch and replaces the current English homepage; Hebrew stays exactly as it is.** PM remains a credential and a footnote. The locales were always independent, which is what makes this cheap. She named the cost herself; the framing that settled it was that she's closing a storefront, not a capability, and git makes it reversible.
- **The line (hers, sharpened):** *A big part of a long career is showing up. Every day, as new. I know what that costs — I've done it longer than most.* ⚠️ Two words are deliberately absent: **"just"** (makes the work sound easy and contradicts the cost claim) and **"keep"** (redundant — "Every day, as new" carries the repetition better).
- **Positioning statement, internal, never on the page:** *For people building things under pressure, I teach the practice that makes a long career possible — as a licensed MBSR teacher who spent twenty years in product, and needed it myself.*
- **"Showing up" is the bridge word** and probably the talk title — the one phrase fully at home in both her worlds. **"Every day, as new"** is beginner's mind with no dharma vocabulary; don't let it be edited out for being plain.
- **"Long" beat "successful" deliberately** — everyone promises successful, nobody promises long, and long is the only one she can prove. ⚠️ **But "long" must never be the promise**: a long career benefits the *employee*, sold to an *employer* who may not get the payoff. The customer-facing promise is **capacity** — near *"keep your judgment when the pressure doesn't let up."* Rejected: "productive" (reads as extraction) and "happy" (unmeasurable, no budget holder buys it).
- **Lead with longevity, not burnout.** "Burnout" is tired in L&D and faintly accuses the buyer. Naming the cost is fine when it's *her own*.
- **Two people read the page:** the buyer signs, the participants must turn up. The buyer's real fear is "we paid for a wellbeing thing and nobody came" — so writing in the practitioner's voice is *evidence* for the buyer. **Headline = her. Next line = their problem in their words. Then the offer.** The line under the headline should name a fear, not an aspiration: *"Your best people don't tell you they're running out. They just get quieter."*
- ⚠️ **Nobody is impressed by tenure as an achievement.** They care whether her engineers will take her seriously, and the page must make that translation explicitly: *"Your team won't have to explain their week to me."*
- **Her two credentials aim at different buyers:** twenty years **fills the room** (a founder cares), the MBSR licence **justifies the invoice** (L&D cares).
- **Offer ladder, not four equal doors:** the **talk** (cheapest yes, suits startups) → **8-week MBSR** (the credential and the money, suits corporates) → **guided sessions** → **1:1**. ⚠️ The 1:1 is bought by *an individual*, the rest by *a company* — keep it separate.
- **Her instinct "I'm always the oldest in the room"** was flagged as an ageism liability and she chose herself to drop the explicit age and let "longer than most" imply it. If it ever returns: any sentence naming her age must prove she is *still in it* in the same breath, and every example stays present-tense.
- **Open:** the page outline and copy, and what happens to the English PM/Berlin/Migration pages (recommendation: fold PM's substance into the credibility framing and **delete** the English PM page rather than orphan it; drop Berlin/Migration from English). The booking CTA is the natural next step for a corporate buyer. LinkedIn-surface variant discussed: *"Meditation for people who ship — taught by someone who did."*

---

## 2026-12-18: the page is designed. Mockup at `design/english-2026/onepager.html`

Still nothing built in Astro. The mockup is a standalone HTML reference file; `design/` is never built into the site, so it cannot affect anything live. Open it with `file://`, not the dev server.

**Shape: one page, no blog.** Her call, "no blog, notes, texts, as I am not writing them really." English gets no `/en/writing` equivalent at all. Order of bands: nav, hero, the manager band, credentials, offers for companies, offers for individuals, about, contact with booking, footer.

**The offer split changed from September.** Main offering is **wellbeing for people with stressful jobs**, sold to companies, as the September ladder: a talk, the eight-week MBSR, weekly guided sessions. ⚠️ **PM mentoring is now a named sub-offer, not a footnote**, which reverses "PM remains a credential and a footnote" above. It is deliberately placed in the **individuals** row, away from the company offers, so the top of the page still makes one argument instead of two. Also for individuals: meditation one to one, and the Satipaṭṭhāna reading and practice group.

**Hero copy, settled word by word with her:**

> An invitation for people with stressful jobs
> **A big part of a long career is showing up. Every day, as new.**
> How we meet the pressure in our lives, in beneficial ways or in ways that are not, is up to us.
> And that is something we can learn.

- ⚠️ **The hero holds three blocks and no more.** It briefly had four (eyebrow, headline, signature, promise) and she read it as busy at a glance, correctly. Tightening the spacing did **not** fix it; only a real cut did.
- **"I know what that costs. I've done it longer than most." now heads the credentials band**, where the three facts (20+ years, MBSR, 15+ practice) read as its evidence. In the hero it was a claim with nothing under it. ⚠️ This splits the three-sentence line the September session settled as one unit. Deliberate.
- ⚠️ **Headline is hers, the next line must be the reader's.** Credentials in that slot made the whole top of the page about her. They belong in the strip below, never in the hero.
- ⚠️ **"beneficial" or "not beneficial", never "harmful" or "hurtful".** Her call, and it is the kusala/akusala framing: "not beneficial" avoids the moral verdict. In English **"hurtful" means hurting someone else**, so it is simply the wrong word for self-damage.
- **skilful / unskilful** is the accurate English for akusala and implies trainable, but it is dharma vocabulary and stays **out of the hero**, which must read to someone who has never opened a dharma book (the same reasoning that protects "Every day, as new"). Not yet placed lower down.
- ⚠️ **Voice is "we/us" in the hero and "you/your" below it.** The plural puts her in the same weather as the reader, which is a teacher's voice rather than a vendor's; the offers then address the reader directly. The seam is known and not yet reviewed.

**The eyebrow took six rejected words, all for different reasons. Do not re-propose them:**
*wellbeing* (the most worn word in the market, what L&D stops reading), *meditation* and *MBSR* (a technique, and the technique must not be at the centre: it is proof, not the promise), *support* (the vocabulary of EAPs and benefits portals, casts the reader as needing help and her as passive, contradicting a page about capacity), *practice* (⚠️ **תרגול carries real weight in Hebrew and "practice" alone carries almost none in English**: her verdict, "it says nothing"), *toolbox* (a tool is picked up and put down, which argues with "every day, as new", and "your toolkit for managing stress" is standard Headspace and Calm copy), *an offer* (reads as a discount on a website), *calling* (false friend: *a calling* is a vocation, *calling for* is a tannoy announcement). **"An invitation" won** because it is already her word on six Hebrew pages, it does not promise a technique, and it is the one option that does not contradict the headline.

**Palette, not yet reviewed with her:** deep teal ink `#15323B` as the anchor and hero ground, warm paper `#FBF8F3`, clay `#C1603C` for anything clickable, sand `#F2E7D2` and white for alternating bands, sage `#7F9A8A` for small marks. Colour arrives as whole section bands rather than decoration, so the page is colourful scrolled through and calm on any one screen. Deliberately **not** the Hebrew warm-paper palette: English is its own site. Type is Fraunces (display) over Inter.

- ⚠️ **A hand-set `<br>` in the hero is a desktop decision.** `.wide-break` is `display:none` below 860px, or the line strands a word on a phone, and it needs a space beside it or the words run together when it is hidden.

**Still open:** the near-duplicate between "I know what that costs" and the pull quote "Your team won't have to explain their week to me", now about a screen apart; where skilful/unskilful goes; the we/you seam; what happens to `/en/about`, `/en/pm`, `/en/meditation` and `/en/writing` when this becomes one page (redirect to `/en`, probably); and whether the reading group belongs on an English page at all.

### The visual design, settled 2026-12-18

**Palette: "Harbour", and it was taken from a photograph rather than chosen.** Ground `#EFF2F3`, ink `#1A2328`, muted `#5C6971`, accent `#C2561F`, hairline `#DBE1E3`, panel `#E3E8EA`. The ground is the sky in her own photograph of birds over a Berlin street (`IMG_4736`, whose dominant colour measures `#D5D9DA` across 22% of the frame) and the accent is the hi-vis orange worn by the workers in the same picture. That is why the photograph sits in the page instead of on it.

- ⚠️ **No warm cream, ever.** Her verdict 2026-12-18: "not this same yellow brownish background, I can't see it anymore." The first four directions all used one (`#F2EEE8`, `#F5F2EA`, `#EFEDE5`) and she spotted that the only thing I had actually varied was the accent. Warm off-white is also the current house style of AI-generated pages, so it fails twice. ⚠️ **Not black either.** A dark direction was tried (deep green `#13302A` with gold) and lost to Harbour because its green fought the grey sky in the photographs.
- **Typeface is Rubik throughout**, one family at three weights, large sizes at 300. ⚠️ **This is not a rule and carries no meaning**: she said explicitly that the English site does not have to resemble the Hebrew one, and that she is considering a different URL for it. Do not justify any choice here by what the Hebrew site does.

**The de-templating moves, which matter more than the palette.** She asked how to make it "less like one more site that Claude designed". The tells that were removed, and must not come back:

- ⚠️ **No rows of three equal cards.** Both card rows became a numbered list, `01` to `06`, hairline between rows, four columns: number, name, description, who it is for. This is the single loudest template signal and the page used it twice.
- ⚠️ **The hero is left-aligned, not centred.** A centred hero over a dark band with two pill buttons is the default composition of every landing page since 2022.
- **No pills and no rounded corners.** Square button, square photo edges, hairlines instead of filled boxes and shadows.
- **No stat row.** The credentials were big accent numerals over small labels, which is SaaS marketing furniture; they are now three plain columns divided by hairlines.
- **The photograph bleeds off the right edge of the hero** rather than sitting in a frame.

**Photography: not landscapes.** ⚠️ Her first batch was eighteen nature photographs and she asked herself whether that was interesting. It was not, for two reasons worth keeping: calm water and meadows are the single most predictable imagery in this category, and more seriously **nature imagery says escape, while the whole pitch says stay**. The page argues that you can keep your judgment inside a demanding job; a page of forests quietly takes the other side.
- The set that works is **mixed and urban**: `IMG_4736` birds over a Berlin street (hero), `IMG_4753` nutcrackers in a shop window, `IMG_4540` a headless figure in a suit standing in bushes, `IMG_4782` a snowed-on statue. A set that varies looks like one person's eye; a set that is all one thing looks like a mood board.
- ⚠️ **`IMG_4540` is the risk worth revisiting.** A suit with no head, on a page for people with stressful jobs, is a good joke that could also read as cynical about the buyer. Flagged to her, not resolved.

**Image pipeline.** `sips` on this machine cannot write WebP and there is no `cwebp` or Python PIL, but **`sharp` is available through Astro's `node_modules`** and is what to use. Her photographs arrive as HEIC (the iPhone default) and must be converted for any browser but Safari. Final files are 1200px wide at quality 58 for the hero, 800px for the strip. ⚠️ **Dense foliage does not compress**: at the post images' usual settings these came out at 800KB each, so the numbers in this folder are not a guide for ordinary photographs.
- ⚠️ **`design/english-2026/photos/` and `photos-web/` are gitignored.** The originals are hers and live in her own library; only the four optimised files in `img/` are committed.

### What the page is, after the long design session of 2026-12-18

Two files, identical but for the hero's alignment: `design/english-2026/onepager.html` (hero left) and `onepager-centred.html` (hero centred). **She prefers centred**, and her reason is the right one: once the photograph moved out of the hero, left-aligned text left a dead area on the right.

**Running order:** hero text, doves full width, the manager section with the suit beside the whole block of text, the shop window full width, About with her portrait floated into the text, the saris full width, the two offer boxes, contact.

- **About is third, not seventh**, merged with the credentials. The page used to answer "who is this person" twice, once as a credentials band high up and once as About low down, so About arrived as an appendix. One section now: her three paragraphs, then *"I know what that costs. I've done it longer than most."* introducing the three facts that prove it.
- **The two offer boxes are grid items of one parent and take their rows from it with `subgrid`.** ⚠️ This is what keeps the rules between offers aligned across the two boxes; without it they sit at different heights because the texts differ in length, and she spotted it immediately. Padding nudges would not survive an edit; this does.
- ⚠️ **No numbers on the offers.** 01 to 06 running across two side-by-side boxes reads as one sequence when it is two separate ladders. A filled accent dot marks each instead.
- **Equal-width boxes.** An asymmetric split was tried, to keep companies ahead of the one-to-one work; she asked for equal and that is what reads.

**Four photographs, all untouched.** Doves over a Berlin street, the suit standing in the bushes, the nutcracker shop window, women dancing in saris. ⚠️ **Do not swap one for another** when adding: she lost the shop window that way and asked for both, correctly, since it was already colourful and already working.
- The shop window sits straight after the manager section on purpose: wooden soldiers standing to attention, against the paragraph about people going quiet.
- ⚠️ **A square photograph cannot be a full-width band.** The dog-walker picture (nine dogs, tangled leads, the best single image of the page's argument) is 3120x3119. Cropped to a strip it lost the street and the man and became just dogs, and stretched edge to edge on a large screen it went soft. She rejected it on both counts. It needs a slot shaped for it, or none. The same is true of the man sharing a bench with a heron, the funniest of her pictures and the best fit for *"they just get quieter"*.
- Full-width images are re-encoded at 1700px. ⚠️ **Scaling a 1200px file to fill a wide screen looks soft** and she will see it.

**Captions are placeholders in Claude's voice**, there to show where the dry lines go: *"Berlin, on the way to work. He is fine. He said so."*, *"Everyone standing to attention, nobody breathing."*, *"Christmas morning, Berlin. Not everyone is having the same week you are."* Hers would be better.

### Directions that were tried and rejected, so they are not tried again

She asked for bolder and more colourful several times, and every bolder answer was refused. The refusals were consistent and worth keeping:

- ⚠️ **Duotoning her photographs** into the palette: "it makes everything weak and, well, tint". The reason it was wrong: a dyed photograph stops reading as a photograph and starts reading as a design effect. Her pictures are worth having because they are real and hers.
- ⚠️ **A collage of bordered boxes** in six colours: "too much boxes, not flow".
- ⚠️ **Eight palettes to choose from**, in the flat-fields layout: refused outright. ⚠️ Every sample carried the same decorative circle behind the headline, which she named as weird; a comparison is worthless if every option shares a fault.
- ⚠️ **Huge type as the whole idea**, and **the flat colour-field layout**: of the four bold studies she said "the best one is version 1, and I don't like the colors", so the shape of Block survives and its palette does not.
- **What she did accept** came from inside the quiet page: real edges on the two offer boxes, her portrait small with text around it, photographs that carry the colour themselves, and section-level background bands so a reader can tell where one part ends.

⚠️ **The colour question is still open and is the one thing repeated guessing has not solved.** She was asked for one or two reference sites whose look she likes and had not sent them when the session paused. **Ask for a reference before inventing a ninth palette.**

**Nothing is built in Astro.** These are standalone files in `design/`, which is never built into the site.

### The palette, settled 2026-12-18

**Off-white `#FBFAF7` with a clay accent `#B0533A`.** Ink `#2A2724`, muted `#67625B`, hairline `#E8E3DA`, warm sand panel `#F2EBE3`, cards white, accent hover `#8E4129`.

How it was settled matters, because nothing else that day worked: she stopped the search for a look and asked for **the same page, colour only, switched live**. `design/english-2026/palette-switch.html` is that page, with her four candidates on a bar at the foot: this one, the Hebrew site's warm paper and navy, the current English site's cream and burnt orange, and the grey Harbour it replaces. ⚠️ **If the colour is ever reopened, reach for that file, not a fresh set of mockups.** Eight abstract palettes in a stripped-down layout told her nothing; the real page with one variable told her at once.

- **Why this one.** Her three words were clear, reading-friendly and warm. The cream is warm but it is the exact background she said she can no longer look at; Harbour is clear and cold; the Hebrew navy is arguably the best-looking of the four. It lost on identity, not on looks: choosing it makes the two sites siblings, which she had explicitly left open, and she may put English on a different address. ⚠️ **That is a decision to put to her, not one to make.**
- **It also leaves her photographs alone.** The saris and the shop window carry strong colour; a yellow ground pulls everything towards it. This matters more here than on the Hebrew site, where the photographs are mostly grey Berlin.
- ⚠️ **Off-white sits close to Harbour in lightness, so it only works if the accent does real work.** A short clay rule opens every section (which also answers her older complaint that a reader cannot tell where one part ends), and the marks, the booking chips, the pull quote, the buttons and the sand bands all carry it. **Reduce the clay to three buttons and the page goes straight back to the verdict of boring.**

**The two offer boxes are both white, capped by a 3px clay bar.** ⚠️ The second box used to be tinted; she disliked it, and there is a second reason not to restore it: a tinted box beside a white one says the one-to-one offers are a lesser class of thing. The boxes are defined by their edge, not their fill.

**Each offer row carries a small hand-drawn SVG mark**, and each means something: a speaker for the talk, **eight dots for the eight weeks of MBSR**, a repeating beat for the weekly sessions, a dot with a dashed line continuing for starting or keeping going, two points joined for mentoring, an open book for the reading group. ⚠️ **Drawn, not taken from an icon set** — a row of stock icons is one of the things that makes a page look like every other page, and no icon set can say "eight weeks" with eight dots.

### Building it in Astro: the plan, not yet started

The design is settled and the next session builds it. Decided with her 2026-12-18: **do the wording in Astro, not in the mockup**, because copy lives in content files there, she can edit it herself, and editing the mockup means making every change twice.

1. **Routes.** `src/pages/en/index.astro` becomes the one-pager. ⚠️ **Decide with her what happens to `/en/about`, `/en/pm`, `/en/meditation` and `/en/writing`** — real indexed URLs that one page replaces. Recommendation: redirect all four to `/en` in `astro.config.mjs`, alongside the 48 redirects already there. `unlisted: true` is not enough: those pages still build and still return 200.
2. **Copy out of the markup.** Hero, offers and the band lines into `site.en.ts` or a content collection; the About prose into a `.md`. The point is that she can change a sentence without touching a component.
3. **Components.** The mockup's CSS belongs in `global.css` under its own class names, the way `.reading-card` and `.prose-he` do, not in a long Tailwind class string.
4. **The social links become `SocialIcon.astro`**, which exists and both footers already use. She asked for marks rather than words; in the mockup they are words only because a standalone file cannot reach the component.
5. **Contact and booking** point at the real `api/slots`, `api/book` and `api/contact`. ⚠️ The three antispam layers must be re-tested in a real browser afterwards: a broken form-token flow silently 400s every genuine visitor.
6. **Delete the legacy palette** block in `global.css`, `data-palette="legacy"` in `HtmlShell.astro`, and the English-only `BaseLayout`, `Header`, `Footer`, `MenuItemContent` and `ContactContent`. ⚠️ **All together** — see CLAUDE.md.
7. **Photographs** move from `design/english-2026/img/` to `public/assets/`, and the four `alt` texts get written. These are new images with no backlog, so there is no reason to repeat the empty-alt problem the Hebrew archive has.
8. **Her own `alt` and captions.** The four captions in the mockup are Claude's placeholders.

⚠️ **Building it is not publishing it.** It is reviewed at `localhost:3000/en`; a push to `main` is the release.
