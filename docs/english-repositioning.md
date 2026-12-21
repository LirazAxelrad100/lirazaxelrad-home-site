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
- ⚠️ **`IMG_4540`, the headless suit, is OUT as of 2026-12-18c.** Her call, and the reason is sharper than the one first flagged: it sat in the left column of the **manager** section, so the joke landed on the person who signs while he was reading the paragraph about his team going quiet. The picture argued against the sentence beside it. ⚠️ **Do not re-propose it for that slot.** The file stays on disk and three other mockup pages still use it.

**Image pipeline.** `sips` on this machine cannot write WebP and there is no `cwebp` or Python PIL, but **`sharp` is available through Astro's `node_modules`** and is what to use. Her photographs arrive as HEIC (the iPhone default) and must be converted for any browser but Safari. Final files are 1200px wide at quality 58 for the hero, 800px for the strip. ⚠️ **Dense foliage does not compress**: at the post images' usual settings these came out at 800KB each, so the numbers in this folder are not a guide for ordinary photographs.
- ⚠️ **`design/english-2026/photos/` and `photos-web/` are gitignored.** The originals are hers and live in her own library; only the four optimised files in `img/` are committed.

### What the page is, after the long design session of 2026-12-18

Two files, identical but for the hero's alignment: `design/english-2026/onepager.html` (hero left) and `onepager-centred.html` (hero centred). **She prefers centred**, and her reason is the right one: once the photograph moved out of the hero, left-aligned text left a dead area on the right.

**Running order:** hero text, doves full width, the manager section (quote left, prose right), the shop window full width, About with her portrait floated into the text, the saris full width, the two offer boxes, contact.

- **About is third, not seventh**, merged with the credentials. The page used to answer "who is this person" twice, once as a credentials band high up and once as About low down, so About arrived as an appendix. One section now: her three paragraphs, then *"I know what that costs. I've done it longer than most."* introducing the three facts that prove it.
- **The two offer boxes are grid items of one parent and take their rows from it with `subgrid`.** ⚠️ This is what keeps the rules between offers aligned across the two boxes; without it they sit at different heights because the texts differ in length, and she spotted it immediately. Padding nudges would not survive an edit; this does.
- ⚠️ **No numbers on the offers.** 01 to 06 running across two side-by-side boxes reads as one sequence when it is two separate ladders. A filled accent dot marks each instead.
- ⚠️ **The offer boxes are NOT equal width, as of 2026-12-18b.** See the section below: she chose the uneven pair after seeing both live. An earlier session had settled on equal, so do not "restore" it.

**Three photographs, all untouched** (2026-12-18c, down from four). Doves over a Berlin park, the nutcracker shop window, women dancing in saris, plus her portrait in About. ⚠️ **Do not swap one for another** when adding: she lost the shop window that way and asked for both, correctly, since it was already colourful and already working.
- The shop window sits straight after the manager section on purpose: wooden soldiers standing to attention, against the paragraph about people going quiet.
- **With the suit gone, the manager section is two text columns**: eyebrow and the quote *"Your best people don't tell you they're running out"* on the left (40%), the prose and the pull quote on the right. The quote does what the photograph did, which is give the eye somewhere to land before the paragraphs. `.band p` is capped at 56ch. The `.suit` and `.cap` CSS went with it.
- ⚠️ **A square photograph cannot be a full-width band.** The dog-walker picture (nine dogs, tangled leads, the best single image of the page's argument) is 3120x3119. Cropped to a strip it lost the street and the man and became just dogs, and stretched edge to edge on a large screen it went soft. She rejected it on both counts. It needs a slot shaped for it, or none. The same is true of the man sharing a bench with a heron, the funniest of her pictures and the best fit for *"they just get quieter"*.
- ⚠️ **Full-width bands need 2480px, not 1700.** 1700 was already a correction of 1200 and it is still not enough: a full-width band on her retina screen asks for about twice its CSS width, and at 1700 she read the doves as *"very pixel"*. Re-cut from the original (`photos/*.JPG`, 3024x4032), never upscaled from an existing web file.
- ⚠️ **Crop in the file, not with `object-fit`.** The first doves band was the whole portrait photograph with CSS cropping a strip out of the middle, so most of the pixels in the file were never shown and the ones that were had been downscaled twice.

**Captions are placeholders in Claude's voice**, there to show where the dry lines go: *"Berlin, on the way to work. He is fine. He said so."*, *"Everyone standing to attention, nobody breathing."*, *"Christmas morning, Berlin. Not everyone is having the same week you are."* Hers would be better.

### 2026-12-18c: the doves band, and her doubts about the photographs

**The doves band is 1.9:1, cut from the original at 2480px** (`img/wide/dovesH.webp`, crop y1500 to y3092 of the rotated 3024x4032 file). It keeps the sky with the birds, the walker with his plastic bag, the benches and the path forking out of the bottom edge.

- **Why not taller.** A 1.35:1 version held more of the scene and she rejected it in one word, *"it is very big"*: at 1440px wide it was about 1070px tall, a whole screenful of photograph straight after the hero.
- ⚠️ **The geometry is fixed and will come up again.** The photograph is portrait and the band is full width. Its useful content, sky down to path, is about 1.4 times wider than it is tall, so **a full-width band shorter than 1.9:1 has to drop something**: raise it and the road goes, lower it and the sky full of birds goes. The only escape is making the photo narrower than the page, which breaks the full-bleed language every other band uses. Not worth it for one picture.
- **How it was settled, her method again:** `design/english-2026/doves-crop.html`, the real page with a slider for the band height and three buttons for what shortening eats, sky or road or both. ⚠️ **Reach for that file if the crop is reopened**, the same way `palette-switch.html` settled the colour.
- Trial crops A to I were deleted. `dovesG.webp` stays only because the slider needs a tall file to crop from.

**Her second thoughts about the photographs, and the answer, because they will return.** She asked whether they look *"amature, out of context, not selling what i want to sell"*. Three separate worries and they do not all hold:

- **Amateur: set it aside.** The alternative is stock, and stock is worse for her specifically: the sunlit office and the hands on the keyboard are the page of every wellbeing vendor her buyer has already refused. Her pictures are the one thing a competitor cannot buy. ⚠️ **What makes a snapshot read as amateur is being treated as decoration**, not the camera: hairline, consistent crop and a line of her own under it make it authored.
- **Out of context: half true, and the useful half.** The shop window argues the page's case and sits beside the text it comments on. The doves and the saris are atmosphere. ⚠️ **The doves photograph quietly says flight and getting away, while the whole pitch says stay** — the nature-imagery problem in city clothes. Tolerable at three photographs; it was costing too much at four.
- **Not selling: true, but no photograph was going to.** What answers the buyer's two fears is the institute named in full, twenty years of shipping product, and **how many times she has taught the eight-week course**, which she still owes. ⚠️ **If the page feels like it is not selling, suspect the credentials are too quiet, not the pictures.**

**Order of work, her call 2026-12-18c: build it in Astro first, then write the copy there.** This confirms the plan below rather than changing it. ⚠️ **The photograph question stays open until the copy is hers** — every word on the mockup is Claude's, and some of what reads as wrong in the pictures is the writing underneath them.

### Directions that were tried and rejected, so they are not tried again

She asked for bolder and more colourful several times, and every bolder answer was refused. The refusals were consistent and worth keeping:

- ⚠️ **Duotoning her photographs** into the palette: "it makes everything weak and, well, tint". The reason it was wrong: a dyed photograph stops reading as a photograph and starts reading as a design effect. Her pictures are worth having because they are real and hers.
- ⚠️ **A collage of bordered boxes** in six colours: "too much boxes, not flow".
- ⚠️ **Eight palettes to choose from**, in the flat-fields layout: refused outright. ⚠️ Every sample carried the same decorative circle behind the headline, which she named as weird; a comparison is worthless if every option shares a fault.
- ⚠️ **Huge type as the whole idea**, and **the flat colour-field layout**: of the four bold studies she said "the best one is version 1, and I don't like the colors", so the shape of Block survives and its palette does not.
- **What she did accept** came from inside the quiet page: real edges on the two offer boxes, her portrait small with text around it, photographs that carry the colour themselves, and section-level background bands so a reader can tell where one part ends.

⚠️ **The colour question is still open and is the one thing repeated guessing has not solved.** She was asked for one or two reference sites whose look she likes and had not sent them when the session paused. **Ask for a reference before inventing a ninth palette.**

**Nothing is built in Astro.** These are standalone files in `design/`, which is never built into the site.

### The palette, settled 2026-12-18, OVERTURNED 2026-12-20

⚠️ **This section is kept for the method, not the colours. The colours below are dead.** See "The palette, really settled" further down.

**Off-white `#FBFAF7` with a clay accent `#B0533A`.** Ink `#2A2724`, muted `#67625B`, hairline `#E8E3DA`, warm sand panel `#F2EBE3`, cards white, accent hover `#8E4129`.

How it was settled matters, because nothing else that day worked: she stopped the search for a look and asked for **the same page, colour only, switched live**. `design/english-2026/palette-switch.html` is that page, with her four candidates on a bar at the foot: this one, the Hebrew site's warm paper and navy, the current English site's cream and burnt orange, and the grey Harbour it replaces. ⚠️ **If the colour is ever reopened, reach for that file, not a fresh set of mockups.** Eight abstract palettes in a stripped-down layout told her nothing; the real page with one variable told her at once.

- **Why this one.** Her three words were clear, reading-friendly and warm. The cream is warm but it is the exact background she said she can no longer look at; Harbour is clear and cold; the Hebrew navy is arguably the best-looking of the four. It lost on identity, not on looks: choosing it makes the two sites siblings, which she had explicitly left open, and she may put English on a different address. ⚠️ **That is a decision to put to her, not one to make.**
- **It also leaves her photographs alone.** The saris and the shop window carry strong colour; a yellow ground pulls everything towards it. This matters more here than on the Hebrew site, where the photographs are mostly grey Berlin.
- ⚠️ **Off-white sits close to Harbour in lightness, so it only works if the accent does real work.** A short clay rule opens every section (which also answers her older complaint that a reader cannot tell where one part ends), and the marks, the booking chips, the pull quote, the buttons and the sand bands all carry it. **Reduce the clay to three buttons and the page goes straight back to the verdict of boring.**

**The two offer boxes are both white, capped by a 3px clay bar.** ⚠️ The second box used to be tinted; she disliked it, and there is a second reason not to restore it: a tinted box beside a white one says the one-to-one offers are a lesser class of thing. The boxes are defined by their edge, not their fill.

**Each offer row carries a small hand-drawn SVG mark**, and each means something: a speaker for the talk, **eight dots for the eight weeks of MBSR**, a repeating beat for the weekly sessions, a dot with a dashed line continuing for starting or keeping going, two points joined for mentoring, an open book for the reading group. ⚠️ **Drawn, not taken from an icon set** — a row of stock icons is one of the things that makes a page look like every other page, and no icon set can say "eight weeks" with eight dots.

### 2026-12-18b: the offers and About sections, settled live in the browser

Her method again, and it worked again: **both options on one real page with a switcher at the foot**, `design/english-2026/offers-switch.html`. Three layouts were built and two were dropped in minutes, which no static mockup had managed.

**The offers are two uneven columns.** Companies in a wide white card (1.5fr, 698px at 1280), individuals narrower beside it (1fr, 466px) **with no card of its own**: it sits on the warm panel, a paler top rule, titles 17px against 20px.
- **Why she chose it:** two matching white boxes claimed the two audiences are equally important to her, and they are not. Companies are the business.
- ⚠️ **This reverses the earlier "equal boxes" decision and also the earlier "do not tint the second box" one.** The old objection was to a *tinted* box; what she accepted is a box with **no fill at all**. Not the same thing.
- ⚠️ At phone width the white card needs its own side padding (`26px 22px 24px`). The mockup's mobile rule strips side padding from both columns, which was invisible while both were white and flush.

⚠️ **MBSR is a companies offer only.** The session started from "MBSR is for both" and that turned out to be wrong: *"if i offer it to private people i will add it then."* Two layouts built on the for-both premise (a third "In a group" box; MBSR as a full-width card above both columns) are therefore dead. **Do not reintroduce "or join an open course" anywhere.**

**About is two boxes now, not three.** The MBSR box is gone at her request; its credential survives as one clause inside the practice box. Each box ends in a link to the page behind it, `/en/pm` and `/en/meditation`, labelled in her own words: *More on my product management career*, *More on my meditation practice*. Career, not offering: that page opens with her career and keeps mentoring far down, and the mentoring offer is already on this page.

**Her portrait is a circle.** `about-liraz.jpeg` is a circular crop on a **pure white square**, so shown as a rectangle it put four white corners on the off-white ground. 210x210 with `border-radius:50%` clips them; the circle in the file is inscribed exactly, so no white rim is left. `shape-outside:circle()` wraps the text round the curve. Centred, same size, on a phone. This also matches the Hebrew site, where her portrait is already round.

**What the About section is for, agreed with her:** kill the doubt that stops a booking, which is *"does she understand my world, or is she going to be woo at me?"* So: why she practices (the strongest thing she has, she needed it for the reason they do), one clause on Berlin, one human line, credentials in the two boxes rather than the prose, and **no offers**, which are directly underneath.

⚠️ **About speaks to BOTH readers.** A paragraph was added saying "to tell your team how to live" and she caught it at once: the hero addresses the person with the stressful job, and the band is the one section whose prose speaks to whoever manages people. The page keeps its two audiences apart by section; About is not one of the places that picks a side.

⚠️ **The band no longer LABELS that audience.** Its eyebrow was *"If you manage a team"* until 2026-12-21, when she replaced it with *"The problem"*. She opened it by doubting the section itself ("the site is for users, not hr... it is directed to very little number of users"); what was wrong was the signpost, not the section. A label naming a reader reads as "not for you" to everyone else, and the prose identifies its reader inside four words anyway (*"your best people"*). ⚠️ **Do not re-propose an audience eyebrow here.**

⚠️ **She remembered a decision that "the site is for users, not HR", and it is NOT in this document** (which instead has L&D as the reader the MBSR certification is for). It was never written down, so treat it as unsettled rather than as either confirmed or overruled. It sits under the bigger open question below: whether she sells to tech specifically or more broadly.

**Her MBSR certification, from her, 2026-12-18b: the Institute for Mindfulness-Based Approaches (IMA), three semesters, 2019 to 2020, the last one interrupted by covid.** ⚠️ **She gave the years as "I think" and they are not verified against her certificate.** The institute is worth naming in full rather than saying "certified": founded 2001 by Dr Linda Lehrhaupt, it is the oldest training institute for mindfulness-based approaches on the European continent, so an L&D team that looks it up finds something real. Its site is https://www.institute-for-mindfulness.org/.

**What she still has to supply, and nobody else can:** how many times she has taught the eight-week course. She asked what other credentials would help and those are the two a stranger cannot assume. Her teachers by name (Christopher Titmuss, Steve and Rosemary Weitzman) and the three companies are already in her own pages. ⚠️ **Three or four credentials, not six**: more reads as a CV and undoes the tone.

⚠️ **Every word on the one-pager is Claude's placeholder and she knows it.** She will rewrite it herself, **after it is built in Astro**, so that she writes it once into a content file rather than twice into two HTML mockups. ⚠️ **Do not polish the mockup's copy in the meantime**, beyond fixing something wrong like the "your team" slip.

### Building it in Astro: the plan, not yet started

The design is settled and the next session builds it. Decided with her 2026-12-18: **do the wording in Astro, not in the mockup**, because copy lives in content files there, she can edit it herself, and editing the mockup means making every change twice.

1. **Routes.** `src/pages/en/index.astro` becomes the one-pager. ⚠️ **Decide with her what happens to `/en/about`, `/en/pm`, `/en/meditation` and `/en/writing`** — real indexed URLs that one page replaces. ⚠️ **Her decision 2026-12-18b: `/en/pm` and `/en/meditation` STAY.** The About boxes link to them and she likes their text as it is; they get the new design later, same words. So the redirect question is only about `/en/about` and `/en/writing`. `unlisted: true` is not enough for a page that is genuinely going: those still build and still return 200.
2. **Copy out of the markup.** Hero, offers and the band lines into `site.en.ts` or a content collection; the About prose into a `.md`. The point is that she can change a sentence without touching a component.
3. **Components.** The mockup's CSS belongs in `global.css` under its own class names, the way `.reading-card` and `.prose-he` do, not in a long Tailwind class string.
4. **The social links become `SocialIcon.astro`**, which exists and both footers already use. She asked for marks rather than words; in the mockup they are words only because a standalone file cannot reach the component.
5. **Contact and booking** point at the real `api/slots`, `api/book` and `api/contact`. ⚠️ The three antispam layers must be re-tested in a real browser afterwards: a broken form-token flow silently 400s every genuine visitor.
6. **Delete the legacy palette** block in `global.css`, `data-palette="legacy"` in `HtmlShell.astro`, and the English-only `BaseLayout`, `Header`, `Footer`, `MenuItemContent` and `ContactContent`. ⚠️ **All together** — see CLAUDE.md.
7. **Photographs** move from `design/english-2026/img/` to `public/assets/`, and the four `alt` texts get written. These are new images with no backlog, so there is no reason to repeat the empty-alt problem the Hebrew archive has.
8. **Her own `alt` and captions.** The four captions in the mockup are Claude's placeholders.

⚠️ **Building it is not publishing it.** It is reviewed at `localhost:3000/en`; a push to `main` is the release.

### 2026-12-19: the About copy, in her own words

**She is writing the English copy herself, in chat, ahead of the Astro build.** She asked for the build to wait (weekly token quota), so the text is being shaped in conversation and will go into content files when the build happens. ⚠️ **Claude does not write her sentences here.** It reacts; she writes. She said plainly "i dont like your writing", and she was right about the specific fault she named.

**The fault, and it is now a rule she stated herself: a sentence does one job.** She caught *"I live in Berlin and I worked as a product manager for more than twenty years"* as two unrelated facts joined by "and", which tells the reader neither mattered enough to get its own sentence. ⚠️ The same knife cuts her own opening, *"an ex Senior Product Manager and an MBSR certificate teacher, and an avid meditation participator"*: three things, one "and" chain, and it is why that paragraph reads flat while the rest of her draft does not.

⚠️ **Claude rewrote her paragraphs and labelled them "your words except where marked". Do not do this.** The edit split one of her sentences into three, cut a clause and changed her wording, while claiming two changes. She spotted it. If a line is being changed, show it as a change.

**What survives from her first draft, and it is the best writing on the page:**
- **Waking at four in the morning arguing with her boss in her head.** Every reader this page wants has done exactly that.
- **The retreat exchange**: a developer asks how to carry the calm of the retreat back to work, and the teacher answers that it may not be possible, that some jobs do not allow peace of mind, and that sometimes a person needs to change jobs. She refused that internally. ⚠️ **This is the page's whole argument as a story**: the hero says stay, not escape, and this is the scene that proves she means it. ⚠️ **Keep "change jobs" explicit.** The placeholder softened it to "wisdom includes knowing when to change something", which is vaguer and loses the reader's actual fear. ⚠️ **Keep the developer as the one who asks**, so her objection is silent and internal, which is how it really goes in a room.

**What comes out of the About prose:**
- **The list of her three offers.** They are printed directly below the section.
- **The credentials.** The two boxes under the prose already carry twenty years, fifteen years of practice and IMA named in full, and they link to `/en/pm` and `/en/meditation`. ⚠️ Prose credentials are a *weaker* second copy, met first. This corrects an earlier note in this session that the credentials were too quiet: in her draft's prose they are, but the section as a whole is not short of them. **Cut, do not add.**
- ⚠️ **Her closing line "this is what I want to share with you" is too soft** for what the paragraph before it just earned, and "share" is the wrong verb for something she sells.

**Berlin moves out of About and down to the offers and contact, as availability, her call 2026-12-19.** Three reasons:
1. It is logistics, not biography. A company deciding on an eight week course needs to know she can be in their room, and an English-speaking reader cannot tell from her name whether she is in Tel Aviv, London or Berlin. It answers that question at the moment it is asked.
2. In the opening line of About it is a fact with no job, which is exactly how it ended up glued to the twenty years with an "and".
3. ⚠️ **On the Hebrew site Berlin carries migration, a whole subject with its own page. English deliberately dropped migration**, so "I live in Berlin" at the top of About invites a story the page then refuses to tell.
- ⚠️ **The placeholder says Berlin three times** (the first line, "walk the city daily", Prenzlauer Berg). Too much weight for a fact that only matters at booking time. Wording for the offers is hers to write; the shape is "in Berlin, or online".

**Her English fixes, noted so a reviewer does not re-flag them as style:** participator → participant, expertees → expertise, particing → practising, particpan → participant, "in this site" → "on this site". ⚠️ **"0400" reads as military**; the time of day is the point, not the notation.

### 2026-12-19: the About copy is finished, and it is hers

**This is the About text as she settled it on 2026-12-19: final for now, not frozen.** Her words: "in any case it's not final, just final for now." She wrote it, it is not a placeholder, and she expects to come back to it. ⚠️ **Do not rewrite it, tighten it or "improve" it unasked.** Four rounds of feedback are already in it and the things that look like faults are decisions. Paste it into the content file when the page is built.

```
Hi, I'm Liraz. I am happy you found your way here.

I started practicing meditation to help myself deal better with the stress I felt while working as a senior product manager in a highly ambitious startup. After waking up at four in the morning arguing with my boss in my head, I realized I needed a better way to deal with my stress levels. So I went on a vipassana retreat.

During the retreat, a group of participants and I met with the teacher for a conversation. One participant, a developer, asked how he could take the calmness he felt after days of meditation to his work life. The teacher said that might not be possible. That there are jobs that don't allow peace of mind and that sometimes one needs to change jobs.

I rebelled internally. I don't want to change jobs, I thought. And if I do change, I don't want it to be because things are difficult for me. I want to find a way to deal better with stress. My way, the way I found that worked for me, includes mindfulness and Buddhist meditation.

It helped me. I stayed on the job and progressed further up the ladder. This is what I teach.
```

⚠️ **One word differs from what she sent**, with her standing invitation to fix spelling: *"I don't want to change job"* is written here as **change jobs**, which is the English idiom and also the teacher's own words two sentences earlier. Everything else is verbatim, smart quotes and all.

**What she chose to keep, after it was raised and she decided against changing it. Do not raise these again:**
- ⚠️ **"deal with stress" appears three times**, and **"stress levels"** is one of them. Flagged twice, kept.
- ⚠️ **"My way, the way I found that worked for me, includes mindfulness and Buddhist meditation"** says one idea twice and "includes" hedges. Flagged twice, kept.
- ⚠️ **"I rebelled internally"** is not standard English. **Keep it.** It is clear, it has force, and it sounds like a person rather than a website. An earlier attempt to smooth it to "Something in me refused" was wrong.
- **US spellings throughout** (practicing, realized), used consistently.

**Why it works, so a later edit does not quietly remove the load-bearing parts:**
- **"waking up at four in the morning arguing with my boss in my head"** is the most credible sentence on the page. Every reader it wants has done exactly that.
- **The teacher says "change jobs", and three paragraphs later she answers him with "I stayed on the job."** ⚠️ That is the page's whole argument as a story: the hero says stay rather than escape, and this is the scene that proves she means it. **Keep "change jobs" explicit** and **keep the developer as the one who asks**, so her objection is silent and internal.
- ⚠️ **"and progressed further up the ladder" answers a fear the reader will not say out loud**, which is that the practice makes you softer, slower and less ambitious, that calm is bought by giving something up. It is also the only line where the practice produces a result a finance team recognises. **Do not cut it as immodest.**
- **"It helped me." stays flat and undramatic on purpose**, right after a teacher told a room it might not be possible. A bigger word undoes the understatement.
- ⚠️ **"This is what I teach." is the close and nothing follows it.** Present simple, no "want to", no "will", no "you". The offers directly below are where the page addresses the reader.

**The credentials line above the boxes stays exactly as it is: *"I know what that costs. I've done it longer than most."*** Her call, 2026-12-19. She drafted a replacement, *"I know the cost of a long career in tech. I've done it longer than most"*, and decided against it. ⚠️ **Do not re-propose it as a copy fix.** Two things were weighed and are worth keeping on record: the current line's "that" has to reach back to the hero's *showing up, every day, as new*, which is now several bands up the page; and **"in tech" narrows her** to one industry when the hero sells to people with stressful jobs and the offers go to companies generally. ⚠️ **That last point is a positioning decision, not a wording one, and it is OPEN.** She said 2026-12-19 that she is not sure whether she is selling to tech specifically or more broadly, and will decide later. **Keeping the current line is a hold, not a verdict**: it stops the page committing to tech before she has. The "in tech" wording comes back only when that question is answered, and then it is a question about who the whole page is for, not about this sentence.

**Also settled here: Berlin is out of the About prose** (see the entry above) and the About section carries **no offer list and no credentials in the prose**, because the two boxes and the offers sit directly below it.

### 2026-12-20: built in Astro. It is on `main` but NOT pushed.

**The one-pager is real at `localhost:3000/en`** and replaces the old numbered-menu English homepage. ⚠️ **Everything above that says "nothing is built in Astro" is now out of date.** Reviewed in the browser at desktop and 375px: CLS 0, no console errors, `astro check` clean, 66 URLs in the sitemap (unchanged), exactly one `<h1>`.

**Where things live, so a word can be changed without opening a component:**
- `src/data/en-home.ts` — the hero, the band, the offers, the captions, the alt text, the contact leads, the page title and description, and the booking/message form labels. ⚠️ All still Claude's placeholders and she knows it.
- `src/content/en-home/about.md` (collection `enHome`) — **her own About prose, verbatim**, with a comment at the top saying not to rewrite it.
- `src/data/types.ts` — `EnHomeContent` and the small shapes under it.
- `src/styles/global.css` — one `:root[data-palette="en2026"]` block and every `.en-*` class, with the reasons in comments.
- `src/components/en/` — `EnNav`, `EnFooter`, `WidePhoto`, `OfferMark` (the six drawn marks), `EnContact`.

**How the palette is switched.** `HtmlShell.astro` now takes a `palette` prop. `/en` passes `"en2026"`; everything else English still defaults to `"legacy"`, so `/en/pm`, `/en/meditation`, `/en/about`, `/en/writing` and `/en/contact` are untouched and still cream. ⚠️ **The legacy block cannot be deleted yet** — `/en/pm` and `/en/meditation` are staying, by her decision, and still wear it.
- The block also maps `--font-heebo` onto Rubik, so the shared React forms are set in Rubik without forking them, and `/en` preloads **one** font file instead of two.

**Booking and the message form are the SAME components, unchanged**, side by side instead of behind tabs: `BookingPicker` and `ContactForm`, posting to the real `/api/slots`, `/api/book` and `/api/contact` with all three antispam layers. They are restyled from outside by `.en-contact` in `global.css`, exactly the way `.contact-card` restyles them for Hebrew. ⚠️ **Do not fork them.** Verified live: `/api/slots` returned 35 real slots, the chips and the booking form render in the new palette, "Change time" stays a link. Nothing was submitted, so no booking or message was sent.

**Photographs are in `public/assets/en/`.** `doves.webp` is the committed 2480x1306 crop; `shop-window.webp` and `saris.webp` were **re-cut from the originals** at 2480x1153 (2.15:1, centre), because the mockup's files were 1800 and 1700px wide and were being cropped by `object-fit`. Same visible frame, twice the pixels, and the crop is now in the file as the rule requires.

**Three departures from the mockup, all deliberate:**
1. ⚠️ **The About portrait is 300px, not 210, and the prose is NOT capped.** Her own text is longer than the mockup's placeholder, so the paragraphs below the portrait ran to about 93 characters a line. An 800px cap was tried and **she refused it on sight: "half screen is empty"**, and she was right: the credentials row directly below is full width, so a narrow prose column above it reads as a mistake rather than as a measure, and the floated portrait stranded a second gap to its right. ⚠️ **Do not re-propose the cap.** The portrait is what controls the measure instead: at 300px it shortens four of the five paragraphs and its right edge lands level with the credentials row. It drops back to 210 and centres below 900px, where 300 leaves almost no gutter.
2. ⚠️ **The credentials lead "I know what that costs. I've done it longer than most." runs on ONE line.** Her call, 2026-12-20. It was capped at 26ch like a paragraph and broke after "I've done it", splitting the two sentences; it is a line, not a measure. **Do not restore the cap.**
3. **The page title and description are the one-pager's own**, in `en-home.ts`, not `name — tagline`. That tagline is the old English positioning this page replaces, and the composed title carried an em-dash, which her no-dashes rule covers wherever a reader sees it.

**Still open, and none of it was decided here:**
- ⚠️ **`/en/about` and `/en/writing` still build and still return 200**, now unlinked from the homepage. The plan says redirect them to `/en`; she has not been asked yet. `unlisted: true` is not enough for a page that is genuinely going.
- The captions and the alt text are Claude's. ⚠️ **The saris caption says "Christmas morning, Berlin" and the photograph looks like Tel Aviv** (Hebrew signage). The alt no longer names a city; the caption is hers to fix.
- Berlin as availability is one placeholder line under the offers, "In Berlin, in your own offices, or online."
- How many times she has taught the eight-week course, which only she can supply.
- The English nav bar has **no hamburger**: below 900px the anchor links and the Hebrew link are hidden, as in the mockup, and the footer carries the language switch.

### 2026-12-20b: the contact band is dark, and the slot list is a week

**Her diagnosis, and it was right:** the offers band and contact were both the sand panel, so they read as one block and *"it has the same background like the part above it and therefore really does not jump to the eye."*

**Settled with a live switcher on the real page**, her method for the third time: five grounds on `/en`, dev-server only, gone now. Sand (the old one), zebra back to the page ground, pure white, a white card on sand, and a dark band; a sixth, dark band plus dark footer, was added after she narrowed it to zebra or dark.

- **She chose the plain dark band**, `#2A2724`, the one dark section on the page. ⚠️ **The FOOTER stays pale** — "Dark + footer" was offered and she turned it down, so the page goes dark for the ask and returns to paper to end. Do not carry the dark into the footer without asking.
- ⚠️ **Zebra lost on the right grounds**: it separates the two sections but emphasises neither, and her complaint was about emphasis, not separation. **Pure white lost because she could not see it**: `#FFFFFF` is two per cent off the `#FBFAF7` ground, and her words were "i can't test the white option".
- ⚠️ **The old "not black either" note above was about a whole-page dark DIRECTION in a different palette.** One closing band is a different question and it was put to her as one. It does not overrule this.
- The clay lifts to `#E08C6E` on dark and the submit button's own label goes dark on it; the chips and fields become outlines. Two traps, both hit: `background: var(--color-text-primary)` resolves to the NEW light value because the redefinitions apply to the same element, so the band must use a literal; and `color` has to be set as well as the variable, because `.en-home` already resolved the dark ink and the `<h2>` inherits that computed value.

**The slot list shows one week, with a "More dates" link.** Her call, in the same breath as the dark band, "to make the bank less fat": nine days of chips made the band enormous.
- `BookingPicker` takes an optional **`daysShown`**; `/en` passes 7. ⚠️ **Leave it out and nothing changes**, which is what the Hebrew contact page does, so it still lists every day. Verified: Hebrew shows all 10 day groups and no link.
- ⚠️ **The fallback matters.** If she is away for the whole window the cut would leave an empty list under a lead saying "pick a time", which reads as broken rather than as busy, so an empty window falls back to the first two day groups.
- The link carries the `underline` class, which both locales' restyling rules exclude, so it stays a link rather than becoming a slot chip.
- `moreDates` in `BookingContent` is **optional**, and without it the link never renders even when days are hidden.

---

## The palette, really settled 2026-12-20

**Ground `#f7f8f9`, second surface `#e9edf2`, hairline `#d8dfe8`, accent navy `#1f3a5c`, hover `#16293f`, ink `#222a33`, muted `#5e6873`, cards white.** The contact band is `#16293f` with a lifted `#9dc0e3` for anything clickable on it.

**Why the clay died.** It had been settled two days earlier on `palette-switch.html` and looked right there. Seen on the finished Astro page it did not: *"something less common, like the hebrew site maybe, not the sand brownish like all sites made by claude"*, then *"tired of those, show me options without them"*. ⚠️ **The lesson is about the test, not the colour.** A mockup page with placeholder copy is not the real page. The palette only failed once her own words, her own photographs and the real offer boxes were under it. **Settle colour on the finished page, not on the way to it.**

**How this one was settled.** Her method a third time: the real page, one variable, a switcher at the foot. Five alternatives, all cool or neutral, no beige anywhere: navy, stone green, slate violet, oxblood, and the whole page dark.

**What lost, and why it matters more than what won:**

- ⚠️ **Stone green was a genuine contender and lost on POSITIONING, not looks.** Green signals meditation, and her line leads with the twenty years in product: the credibility comes from the working half and the meditation is the surprise. Green sells the wrong half, and sells it into the more crowded market. **Do not re-propose it as "the warmer option".**
- ⚠️ **The whole-dark page was the one she was drawn to** ("i like the dark because it's different but maybe i am losing focus") and was argued down on four counts: her photographs are pale, so each one glows out of a dark ground and the page becomes a row of lightboxes; it undoes her own decision from the same day that contact is the ONE dark band, which only works because the page around it is pale; dark reads as tech product against a page about meeting pressure; and her About is five paragraphs of personal prose, the worst thing to read on dark. **"Different" was never the goal — "not machine-made" was.** Dark personal sites are a different cliché, not an escape from one. If she asks again, it is a real project: the contact band needs its own new colour, the photographs need a darkening treatment, and the accent needs testing against her pictures.
- **Navy won on identity.** It is the Hebrew site's own accent, so a visitor who sees both pages sees one person, and it is the colour of the working world rather than of wellness.

⚠️ **Warm paper is now a dead end for English, permanently.** She has named it twice as the thing that makes a page look machine-made. Hebrew keeps its warm paper and its navy; English is the cold one. The two sites share the accent, not the ground.

## The credential boxes under About, settled 2026-12-20

**Two mirrored boxes, each capped by a 3px accent bar, each carrying the site's own mark: one empty, one full.**

⚠️ **This heading used to read "no visual inside".** That was true for one afternoon and is the most-reversed line in this document, so what follows is the whole sequence rather than just the answer.

Her complaint was that the section was not interesting or eye-catching, and she asked about borders, a background, or a visual per box. The borders and the background worked. ⚠️ **Four visuals were built and rejected in one sitting:**

1. A drawn mark over each heading at 26px: *"adds nothing, it's too small and placed without correlation to the text"*.
2. The same mark beside the text at 44px: *"same issue, now it's on the side... also it very generic"*.
3. Two of her own photographs, square, beside the text at 76px, sized to three lines as she asked: *"no this is wired"*.
4. A meditation cushion and a tool icon, which she proposed herself and which were argued down before building: they are the stock images of those two worlds and would have failed exactly as the drawings did.

⚠️ **The conclusion is structural: the weight has to come from the BOX.** Two hairline columns could not carry the section whatever was placed beside the words. ⚠️ **Also still true: no big accent numerals over small labels.** "20" and "15" set large is the obvious move and it is the SaaS stat row that was cut from this section at the design stage.

**One real bug came out of it.** The round-portrait rule was written `.en-about img`, which is every image in the section, so the credential photographs were floated right and clipped to circles, coming out as tall ovals outside their own grid column. It is `.en-about-top > img` now. **The section also had zero bottom padding** — invisible while it ended in a small text link, obvious the moment the boxes had a fill, because their edge sat flush on the photograph band below. It is 56px.


## How the mark finally got in, 2026-12-20

Four visuals had already been refused in these boxes (above), and the conclusion written down at the time was that the weight had to come from the box, not from anything put inside it. That conclusion was right about those four and wrong as a general rule. What changed it:

**It was her idea, and it was the site's own mark.** *"we have the site icon (that is the icon used in the tab) maybe we use that hear as thumbnail, in the size of the text (title and text)"*. Every rejected visual had been a drawing invented for the section or a photograph chosen for it. The tab icon is neither: it already stands for the site, so it is recognised rather than interpreted.

**It was sized to the copy, not to a number.** The earlier attempts were 26px, 44px and 76px, and all three read as something dropped beside the words. Stretching the mark to the exact height of the title and body is what made it look placed rather than added. ⚠️ **If this is ever rebuilt, do not substitute a fixed px size.** That single difference is most of why this one survived.

**Two identical marks were still not enough.** Shown the first version, she said she could not tell and needed to live with it. The honest objection at that point was that the same mark twice carries no information: it does not say which box is product and which is practice, so it is texture. She solved it herself in two messages: *"maybe we try the color change we have with the background and the rules there? one dark one bright?"*, then *"one full one empty? (just this border)"*. The mark now mirrors its own box, so it repeats the signal the fill and the cap already make instead of introducing an unrelated one. Her verdict: *"i like it, it pull the eye there and makes it more interesting"*.

**The alignment mattered as much as the mark.** *"the link in both items need to be in the same spot and the text take the same area, when it's not aligned in disturbes the eye"*. The two boxes are now locked together with `subgrid`, the same mechanism holding the offer ladders below, so the longer block of copy sets the height for both and the two links share a row line. She intends to even the two texts up by hand; the layout no longer depends on her getting that exact.

**The general lesson, replacing the earlier one:** a visual in this section works if it is already hers, if its size is derived from the copy rather than chosen, and if the two boxes differ. Anything failing one of those three has been tried and refused.
