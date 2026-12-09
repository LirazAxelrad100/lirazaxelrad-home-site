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
  /** Brown label over the newest post. */
  latestLabel: string;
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
  /** The box: heading, the line under it, the field and the button. */
  heading: string;
  blurb: string;
  /** The shorter one, for the homepage hero card's narrow column. */
  blurbShort: string;
  /** The compact mid-article strip says it in one line instead. */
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
