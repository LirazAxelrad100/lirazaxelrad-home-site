import type {
  BookingContent,
  ContactPageContent,
  EnHomeContent,
} from "./types";

/*
 * The English one-pager at /en. This is the file Liraz edits to change a word.
 *
 * ⚠️ Every string here is Claude's placeholder EXCEPT the About prose (which
 * lives in src/content/en-home/about.md and is hers, verbatim) and the
 * credentials lead below. She rewrites the rest herself; do not polish it.
 *
 * ⚠️ No dashes in copy, in either language. A full stop, a comma or a colon
 * instead; ranges are "20 to 200", never "20-200".
 */

export const enHome: EnHomeContent = {
  seo: {
    title: "Liraz Axelrad: meditation for people with stressful jobs",
    description:
      "Mindfulness and meditation taught inside companies, by someone who spent twenty years shipping product. Talks, the eight-week MBSR course and weekly guided sessions, in Berlin or online.",
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "For companies", href: "#companies" },
    { label: "For individuals", href: "#individuals" },
    { label: "Contact", href: "#contact" },
  ],
  navCtaLabel: "Book a call",
  navCtaHref: "#contact",

  /*
   * ⚠️ The hero holds three blocks and no more. It briefly had four and she
   * read it as busy at a glance, correctly; tightening the spacing did not fix
   * it, only a real cut did.
   *
   * ⚠️ Voice is "we/us" here and "you/your" below. The plural puts her in the
   * same weather as the reader.
   *
   * ⚠️ "An invitation" survived six rejected eyebrows (wellbeing, meditation,
   * support, practice, toolbox, calling). Do not re-propose them.
   */
  hero: {
    eyebrow: "An invitation for people with stressful jobs",
    headline: "A big part of a long career is showing up. Every day, as new.",
    promise:
      "How we meet the pressure in our lives, in beneficial ways or in ways that are not, is up to us.",
    promiseSecond: "And that is something we can learn.",
    ctaLabel: "Book a free 30-minute call",
    ctaHref: "#contact",
    secondaryLabel: "What this looks like",
    secondaryHref: "#companies",
  },

  /*
   * Three photographs, all hers, all untouched. ⚠️ Do not swap one for
   * another when adding: she lost the shop window that way once and asked for
   * both back, correctly.
   *
   * ⚠️ The captions are Claude's placeholders, there to show where the dry
   * lines go. Hers would be better. The alt text is for a reader who cannot
   * see the picture and is a separate job from the caption.
   */
  photos: {
    doves: {
      src: "/assets/en/doves.webp",
      alt: "Birds over a Berlin park, a man walking away down a path that forks out of the picture",
      width: 2480,
      height: 1306,
    },
    shopWindow: {
      src: "/assets/en/shop-window.webp",
      alt: "A row of wooden nutcracker soldiers standing to attention in a shop window",
      caption:
        "A shop window on my street. Everyone standing to attention, nobody breathing.",
      width: 2480,
      height: 1153,
    },
    saris: {
      src: "/assets/en/saris.webp",
      alt: "Women in bright saris dancing in the street, passers-by watching",
      caption:
        "Christmas morning, Berlin. Not everyone is having the same week you are.",
      width: 2480,
      height: 1153,
    },
  },

  /*
   * ⚠️ This section no longer announces an audience. It was flagged "If you
   * manage a team" until 2026-12-21, when she changed it to "The problem": a
   * label naming a reader is a sign on a door saying "not for you", and most
   * readers obey one. The prose still speaks to whoever manages people, and
   * "your best people" tells them so inside four words, without fencing
   * anyone else out.
   *
   * The shop-window photograph sits straight after it on purpose, wooden
   * soldiers against the paragraph about people going quiet.
   */
  band: {
    eyebrow: "The problem",
    /*
     * ⚠️ Hers, 2026-12-21. Replaced "Your best people don't tell you they're
     * running out. They just get quieter."
     *
     * ⚠️ It is IMPERSONAL on purpose, her call: "the best", not "your best",
     * and no "you" anywhere in it. The section turns to address the reader
     * two paragraphs later ("your team"), which is deliberate, a wide shot
     * before the camera turns. ⚠️ Do not "fix" the quote to match the prose
     * below it, and do not re-propose "tell you": the second person was taken
     * out of this sentence deliberately.
     *
     * ⚠️ "Running out", not "burning out", her call the same day. Burnout
     * faintly accuses the manager reading it; see docs/english-repositioning.md.
     */
    quote:
      "The best people don't say they are running out. They keep coming, but stop showing up.",
    paragraphs: [
      "Pressure doesn't usually arrive as a crisis. It arrives as a slow narrowing: shorter patience, worse decisions, the same meeting three times because nobody is really in the room.",
      "This isn't a perk and it isn't a day off. It's a trainable skill, keeping your judgment when the pressure doesn't let up, and the people it works for are the ones building something to a deadline. Which is to say, your team.",
    ],
    pull: "Your team won't have to explain their week to me.",
  },

  /*
   * About is third, not seventh, and merged with the credentials: the page
   * used to answer "who is this person" twice. ⚠️ It speaks to BOTH readers,
   * so nothing here addresses "your team".
   */
  about: {
    eyebrow: "About me",
    heading: "I needed this myself, first.",
    portrait: "/assets/about-liraz.jpeg",
    portraitAlt: "Liraz Axelrad",
    /*
     * ⚠️ Hers, settled 2026-12-19, and a hold rather than a verdict: "that"
     * reaches back to the hero's "showing up, every day, as new", and the
     * rejected alternative said "in tech", which would commit the page to one
     * industry before she has decided whether that is who she sells to.
     * Do not re-propose "I know the cost of a long career in tech".
     */
    credentialsLead: "I know what that costs. I've done it longer than most.",
    credentials: [
      {
        title: "Twenty years in product",
        body: "Hands-on PM at startups, hypergrowth and large companies: EasyPark, Taxfix and others. Nobody will have to explain a reorg, a slipped deadline or a bad quarter to me.",
        linkLabel: "More on my product management career",
        href: "/en/pm",
      },
      {
        title: "Fifteen years of practice",
        body: "Buddhist insight practice since 2011, retreats, three years living in India, and a certified MBSR teacher, trained with the Institute for Mindfulness-Based Approaches. You will be taught by someone who still does this daily, not from a curriculum.",
        linkLabel: "More on my meditation practice",
        href: "/en/meditation",
      },
    ],
  },

  /*
   * Two ladders, not one. ⚠️ The companies box is wider and white; the
   * individuals column has no card of its own, because two matching white
   * boxes claimed the two audiences matter to her equally and they do not.
   * Companies are the business. (Her call after seeing both live; do not
   * "restore" the equal pair, and do not tint the second column either.)
   *
   * ⚠️ MBSR is a companies offer only. "Or join an open course" was tried and
   * is dead: "if i offer it to private people i will add it then."
   *
   * ⚠️ No numbers on the offers. 01 to 06 across two side-by-side boxes reads
   * as one sequence when it is two separate ladders; a drawn mark marks each.
   */
  offers: {
    companies: {
      id: "companies",
      /*
       * ⚠️ The "in Berlin or online" half is LOGISTICS, not a label, and it is
       * here by her instruction 2026-12-20. It used to be a line of its own
       * under both ladders (`offers.availability`, now deleted), which put it
       * nowhere near the thing it qualifies. A company deciding on an
       * eight-week course needs to know she can be in their room, and an
       * English reader cannot tell from her name whether she is in Tel Aviv,
       * London or Berlin.
       */
      eyebrow: "For companies and teams, Berlin or online",
      offers: [
        {
          mark: "talk",
          title: "A talk",
          body: "Forty-five minutes on what attention actually is, why it goes first under pressure, and what to do about it. No incense, no jargon, no asking anyone to sit on the floor.",
          note: "One session · 20 to 200 people",
        },
        {
          mark: "mbsr",
          title: "Eight-week MBSR",
          body: "The standard, evidence-based programme. Your people get a weekly group session and a short daily practice to do on their own time, and by week eight, a different relationship with load.",
          note: "8 weeks · up to 20",
        },
        {
          mark: "weekly",
          title: "Guided sessions",
          body: "A weekly half-hour of guided practice that sits in the calendar like any other meeting. Run inside three companies so far, through their busy quarters. This is the version that survives one.",
          note: "Weekly · 30 to 60 minutes",
        },
      ],
    },
    individuals: {
      id: "individuals",
      eyebrow: "For individuals",
      offers: [
        {
          mark: "starting",
          title: "Starting, or keeping going",
          body: "If you want to practice but don't know how to begin, or how to continue, we'll find a framework that fits your actual life, not an ideal one.",
          note: "1:1 · ongoing or a few sessions",
        },
        {
          mark: "mentoring",
          title: "PM mentoring",
          body: "Strategy, discovery, roadmaps, stakeholders, a difficult manager, or simply somewhere to think out loud and work out what to do next.",
          note: "1:1 · Product League and Give & Tech alumni",
        },
        {
          mark: "reading",
          title: "Reading and practice group",
          body: "If you already practice and want company and a text, a small group works slowly through the Satipaṭṭhāna Sutta.",
          note: "Small group · by invitation",
        },
      ],
    },
  },

  contactSection: {
    eyebrow: "Get in touch",
    heading: "Let's talk. Pick a time slot that suits you or send me a message.",
  },
};

/*
 * The booking and message forms are the shared React components, so they take
 * their copy as props. These are the one-pager's own labels rather than
 * site.en.ts's, because the topics here are the offers above and /en/contact
 * is still on the old design with the old list.
 */
export const enHomeBooking: BookingContent = {
  tabBook: "Book a call",
  tabWrite: "Send a message",
  // ⚠️ Deliberately empty: the section heading above the two columns says it
  // for both of them, so a lead over the slot list only repeats it. Her call,
  // 2026-12-20: "to much lines fonts and text". BookingPicker renders no
  // paragraph at all for "".
  intro: "",
  loading: "Loading available times…",
  noSlots:
    "No open times just now. Send me a message instead and we'll find one.",
  pickTime: "Choose a time",
  timeZoneNote: "Times shown in your local time ({zone}).",
  changeSlot: "Change time",
  name: "Name",
  namePlaceholder: "Your name",
  email: "Email",
  emailPlaceholder: "you@example.com",
  phone: "Phone",
  phonePlaceholder: "So I can reach you if anything changes",
  topic: "What would you like to talk about?",
  submit: "Request this time",
  sending: "Sending…",
  successTitle: "Request sent",
  successBody:
    "I'll confirm by email shortly. Nothing is booked until you hear from me, so please don't put it in your calendar just yet.",
  errorMessage: "That didn't send. Please try again, or use the message form.",
  moreDates: "More dates",
};

export const enHomeContact: ContactPageContent = {
  title: "Contact",
  intro: "",
  formLabels: {
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@example.com",
    topic: "What are you interested in?",
    topicPlaceholder: "Select a topic",
    topicOptions: [
      "A talk for my team",
      "Eight-week MBSR",
      "Weekly guided sessions",
      "Meditation, one to one",
      "PM mentoring",
    ],
    message: "Message",
    messagePlaceholder: "Tell me a bit…",
    submit: "Send",
    successMessage: "Thank you. Your message was sent.",
    errorMessage:
      "Something went wrong. Please try again, or email me directly.",
  },
  directEmailLabel: "hello@lirazaxelrad.com",
};
