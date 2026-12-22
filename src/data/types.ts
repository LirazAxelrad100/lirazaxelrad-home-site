export type Locale = "he" | "en";
export type Direction = "rtl" | "ltr";

export interface WritingPost {
  slug: string;
  title: string;
  date: string;
  body: string[];
}

export interface WritingListContent {
  title: string;
  subtitle: string;
  allPostsLabel: string;
  readMoreLabel?: string;
  posts?: WritingPost[];
}

export interface ContactPageContent {
  title: string;
  intro: string;
  formLabels: {
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    topic: string;
    /** Shown as the pre-selected first option, so no real topic is picked by default. */
    topicPlaceholder: string;
    topicOptions: string[];
    message: string;
    messagePlaceholder: string;
    submit: string;
    successMessage: string;
    errorMessage: string;
  };
  directEmailLabel: string;
}

/** Copy for the "book a call" tab on the contact page. */
export interface BookingContent {
  tabBook: string;
  tabWrite: string;
  intro: string;
  loading: string;
  noSlots: string;
  pickTime: string;
  /** `{zone}` is replaced with the visitor's own timezone. */
  timeZoneNote: string;
  changeSlot: string;
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  topic: string;
  submit: string;
  sending: string;
  successTitle: string;
  successBody: string;
  errorMessage: string;
  /*
   * Reveals the day groups beyond `daysShown`. Optional: without it (Hebrew)
   * the picker lists every free time it was given, as it always has.
   */
  moreDates?: string;
}

/** One row in the homepage's "בואו נעבוד ביחד" list. */
export interface Offering {
  label: string;
  href: string;
  /** The offer in one line. */
  line: string;
  /** The small print under it — shape, length, what it is not. */
  note: string;
  /** Optional thumbnail, e.g. "/assets/offerings/meditation.jpg". */
  image?: string;
}

/** The Hebrew homepage: newest post, three more, the offerings. */
export interface HomeContent {
  readMoreLabel: string;
  moreHeading: string;
  /** `{count}` is filled in from the collection. */
  allPostsLabel: string;
  /** `{year}` — the oldest post's. Hidden below 640px. */
  allPostsFrom: string;
  offeringsHeading: string;
  offeringsIntro: string;
  offerings: Offering[];
}

/** Copy for the Hebrew blog — the post page and the archive. */
export interface PostsContent {
  /** The archive page's own <h1>, and its nav label. */
  title: string;
  /** Heading over the three cards at the foot of a post. */
  moreHeading: string;
  /** Link beside it, to the archive. */
  allLabel: string;
  /** The archive's full list: heading and the line under it. */
  allTitle: string;
  allNote: string;
  /** Byline: her photo, and where she writes from. */
  authorImage: string;
  authorLocation?: string;
  /**
   * Lifetime readers, on the byline's brown line, e.g. "{count} קוראים".
   * Hidden until the post has enough readers to be worth saying — see
   * SHOW_FROM in lib/counter.ts.
   */
  readersLabel?: string;
}

/** The newsletter signup box, and the two outcomes of a confirm link. */
export interface NewsletterContent {
  /** The box: heading, the field and the button. */
  heading: string;
  /**
   * The compact mid-article strip has no heading, so this one line is the
   * whole of what it says. The other variants carry the heading alone.
   */
  panelLine: string;
  fieldLabel: string;
  placeholder: string;
  button: string;
  /** After a successful submit — the confirmation mail is on its way. */
  sentTitle: string;
  sentBody: string;
  errorEmail: string;
  errorGeneric: string;
  /** Shown only with JavaScript off, where the form cannot work. */
  noscript: string;
  noscriptLink: string;
  /** /newsletter/confirm — the brown label over both states. */
  confirmLabel: string;
  confirmedTitle: string;
  confirmedBody: string;
  /** `{count}` is filled in from the collection. */
  confirmedArchive: string;
  confirmedToPosts: string;
  confirmedToHome: string;
  badLinkTitle: string;
  badLinkBody: string;
  /** Holds a link, so it is rendered as HTML. */
  badLinkHelp: string;
  badLinkCta: string;
}

/** One link in the white nav bar. */
export interface NavLink {
  label: string;
  href: string;
}

/** The navy band that closes every text page — one ask per page. */
export interface InvitationContent {
  ctaLabel: string;
  ctaHref: string;
  /** Names the offer in prose, beside the button. Buttons do actions. */
  text: string;
}

/** Which brand glyph `SocialIcon.astro` draws for a footer link. */
export type SocialNetwork = "linkedin" | "instagram" | "facebook";

export interface FooterContent {
  email: string;
  contactLabel: string;
  contactHref: string;
  /**
   * Shown as logos, not words. `label` is no longer painted — it is the
   * accessible name on the link, so a screen reader still says "LinkedIn".
   */
  socials: { label: string; href: string; icon: SocialNetwork }[];
  mirrorHref: string;
  mirrorLabel: string;
  copyrightText: string;
}

export interface MenuItem {
  key: string;
  label: string;
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
  href: string;
}

/** A locale that has a writing section — currently English only. */
export type SiteDataWithWriting = SiteData & { writing: WritingListContent };

export interface SiteData {
  locale: Locale;
  dir: Direction;
  name: string;
  tagline: string;
  description: string;
  homeHref: string;
  /** The nav bar. Hebrew only for now — English still uses the old header. */
  nav?: NavLink[];
  /** Label on the nav bar's call-to-action button. */
  navCtaLabel?: string;
  /** Where that button goes. It promises the calendar, so it is not the
   *  footer's contact link, which promises the message form. */
  navCtaHref?: string;
  invitation?: InvitationContent;
  /** Hebrew only for now — English's blog is the older `writing` section. */
  posts?: PostsContent;
  /** Hebrew only — English still uses the numbered-menu homepage. */
  home?: HomeContent;
  /** Hebrew only — the signup box and the confirm page. */
  newsletter?: NewsletterContent;
  /** English-only: Hebrew has no writing section. */
  writing?: WritingListContent;
  contact: ContactPageContent;
  booking: BookingContent;
  footer: FooterContent;
}

/* ------------------------------------------------------------------ *
 * The English one-pager (/en), redesigned 2026-12.
 *
 * English is an independent site, not a translation, and since 2026-12-18 it
 * is a single page: hero, a band for the manager, About, the two offer ladders
 * and contact. Its copy lives in `src/data/en-home.ts` and the About prose in
 * `src/content/en-home/about.md`, so a sentence can be changed without
 * touching a component.
 *
 * ⚠️ Everything here except the About prose and the credentials lead is still
 * Claude's placeholder wording, and Liraz knows it — see
 * docs/english-repositioning.md. Do not polish it; she rewrites it herself.
 * ------------------------------------------------------------------ */

/** A full-width photograph band. Captions are hers to write. */
export interface EnPhoto {
  src: string;
  alt: string;
  caption?: string;
  /** Her photographs are cut to shape in the file, never with object-fit. */
  width: number;
  height: number;
}

/** One row of an offer ladder. `mark` picks a drawn SVG in OfferMark.astro. */
export interface EnOffer {
  mark: "talk" | "mbsr" | "weekly" | "starting" | "mentoring" | "reading";
  title: string;
  /** The offer in a sentence or two. */
  body: string;
  /**
   * The second half of the heading, after the colon: what the thing is, or
   * what it gives. ⚠️ It is NOT rendered on its own; the page prints
   * `title: outcome` as one heading, so `title` and this together are what
   * must fit, not either alone. Keep the pair at 43 characters or under and
   * it stays on one line at every width.
   */
  outcome: string;
  /** The small print: shape, length, who it is for. */
  note: string;
}

/** One of the two ladders. Companies are the business; individuals sit beside. */
export interface EnOfferGroup {
  /** Anchor id, so the nav can point at this ladder. */
  id: string;
  eyebrow: string;
  offers: EnOffer[];
}

/** One of the two credential boxes under the About prose. */
export interface EnCredential {
  title: string;
  body: string;
  linkLabel: string;
  href: string;
}

export interface EnHomeContent {
  /*
   * The browser tab, the search result and the social card. Placeholder like
   * the rest, but it cannot simply be `name — tagline` any more: that tagline
   * is the old English positioning this page replaces, and it carries an
   * em-dash, which her no-dashes rule covers wherever a reader sees it.
   */
  seo: { title: string; description: string };
  nav: NavLink[];
  navCtaLabel: string;
  navCtaHref: string;
  hero: {
    eyebrow: string;
    headline: string;
    /** Two sentences, the second set off on its own line. */
    promise: string;
    promiseSecond: string;
    ctaLabel: string;
    ctaHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  photos: {
    doves: EnPhoto;
    shopWindow: EnPhoto;
    saris: EnPhoto;
  };
  /** Addressed to the person who signs, and the only section flagged that way. */
  band: {
    eyebrow: string;
    quote: string;
    paragraphs: string[];
    pull: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    portrait: string;
    portraitAlt: string;
    /** ⚠️ Reaches back to the hero's "showing up, every day, as new". */
    credentialsLead: string;
    credentials: EnCredential[];
  };
  offers: {
    /* ⚠️ The section's own eyebrow and heading, over BOTH ladders. Every other
       section on the page has this pair; the offers had only the two column
       labels until 2026-12-22, when she noticed it was the odd one out. */
    eyebrow: string;
    heading: string;
    companies: EnOfferGroup;
    individuals: EnOfferGroup;
    /** Where she can be. Logistics, which is why it is not in About. */
  };
  contactSection: {
    eyebrow: string;
    heading: string;
  };
}
