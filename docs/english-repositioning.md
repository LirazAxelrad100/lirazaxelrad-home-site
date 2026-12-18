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
