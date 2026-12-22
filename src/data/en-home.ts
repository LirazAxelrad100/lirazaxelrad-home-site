import type {
  BookingContent,
  ContactPageContent,
  EnHomeContent,
} from "./types";

/*
 * The English one-pager at /en. This is the file Liraz edits to change a word.
 *
 * ⚠️ MOST OF THIS COPY IS HERS, and the list of what is not has got short.
 * Still Claude's, as of 2026-12-22: the offers section's own eyebrow, the nav
 * and button labels, and the booking and form strings below. ⚠️ The three
 * PHOTO CAPTIONS and the offers HEADING came over to her later the same day.
 * ⚠️ The three ALT texts are still Claude's words but she has READ AND
 * APPROVED them, so they are no longer placeholder. ⚠️ The SEO block is
 * half and half: the title is hers, the description was drafted here from her
 * longer one and she chose it. Everything
 * else is hers and settled: the hero (headline, eyebrow and both promise
 * lines, from the mockup she chose 2026-12-18, the headline reworked with her
 * on the 21st), the About prose (in src/content/en-home/about.md, verbatim),
 * the credentials lead and both credential boxes, the problem section, the
 * contact heading, and all six offer titles, outcomes, bodies and notes.
 *
 * ⚠️ Only misspellings were corrected in her text; the fragments, the lists
 * and the rhythm are hers and are the point. Do not polish them.
 *
 * ⚠️ This file said for two days that the hero was placeholder, after she had
 * already settled it. Check this list against the git history before trusting
 * it, and correct it in the same commit as any copy change.
 *
 * ⚠️ No dashes in copy, in either language. A full stop, a comma or a colon
 * instead; ranges are "20 to 200", never "20-200".
 *
 * ⚠️ THE SEO TITLE AND DESCRIPTION ARE LENGTH-BOUND, and both are near the
 * edge: 55 characters against Google's ~60 for the title, 153 against ~155
 * for the description. Add a word to either and the end stops being shown.
 * The description also feeds the card when a link is shared on Facebook,
 * which is her only channel. ⚠️ "stressful jobs" in it is deliberately the
 * hero eyebrow's own phrase, so someone arriving from a search reads the
 * same words at the top of the page they clicked. ⚠️ The title uses a
 * COLON, not the hyphen she first typed: her no-dashes rule, and the title
 * pattern settled 2026-12-20 when every page title dropped its em-dash.
 *
 * ⚠️ NO TERMINAL FULL STOP on anything a reader sees as a line rather than a
 * paragraph: headings, the hero, captions, the band quote, the pull quote,
 * card bodies and the booking and form messages all end bare. Her rule
 * 2026-12-21: "i kind of like lines ending without dots when possible and not
 * viewed as a mistake". Full stops BETWEEN sentences inside one string stay,
 * because dropping those would run the sentences together. ⚠️ That includes
 * the one after "showing up" in the headline, even though a hand-set break
 * follows it on a wide screen: it closes the first of two sentences, and
 * below 860px, where the breaks are hidden, it is all that divides them.
 * Two deliberate exceptions, both of which WOULD read as a mistake: the two
 * long problem paragraphs below, which are real running prose, and the seo
 * description, which is not on the page at all but in a Google result.
 */

export const enHome: EnHomeContent = {
  seo: {
    title: "Liraz Axelrad: MBSR, mindfulness and meditation teacher",
    description:
      "MBSR, mindfulness and meditation for stressful jobs. Companies, groups and individuals, taught by someone with twenty years in product. Berlin or online.",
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
   *
   * ⚠️ The promise line was "in beneficial ways or in ways that are not" from
   * the 2026-12-18 mockup until 2026-12-22, when she replaced the abstraction
   * with "whether we increase it or reduce it". Two plain verbs, and it says
   * stress reduction without the jargon. She offered it as "do we increase it
   * or reduce it"; "whether" is the only word of it that is not hers, because
   * a question between commas does not hold in that slot.
   */
  hero: {
    eyebrow: "An invitation for people with stressful jobs",
    /*
     * ⚠️ The "|" are hand-set line breaks for desktop, her call 2026-12-21.
     * ⚠️ ONE LINE PER SENTENCE, and the promise below follows the same rule.
     * That is the whole hero's shape, two blocks under one logic; before
     * 2026-12-22 the headline broke mid-phrase and the promise broke per
     * sentence, which is two logics stacked.
     *
     * ⚠️ It is ONE break now, not two: "A big part of a long career is
     * showing up." sits on one line. ⚠️ That is what the 51px cap in
     * .en-hero h1 is FOR. At the old 56px the sentence needs ~1450px and the
     * page gives it 1352, so it wrapped and the headline took three lines,
     * putting six big lines in the hero. Her call: "now it's six lines. i
     * dont know....maybe A big part of a long career is showing up. in one
     * line?" Raise the cap back to 56 and the hero goes back to six.
     * Verified two lines at 880, 1000, 1150, 1280 and 1440.
     *
     * Below 860px the breaks are hidden and it wraps naturally.
     * ⚠️ Keep a space either side of each "|".
     */
    headline:
      "A big part of a long career is showing up. | Every day, as new",
    promise:
      "How we meet the pressure in our lives is up to us. | Do we increase it, or reduce it? | We can learn and train ourselves to respond wisely",
    /*
     * ⚠️ EMPTY, and the hero renders nothing for it. The second line used to
     * be set apart at 25px in the dark ink, one of the three "turn lines".
     * 2026-12-22: "no no no to many fonts!" Once the line grew from one beat
     * to two sentences it was a second paragraph in a second treatment, and
     * the hero was carrying five: eyebrow, headline, this, the turn line and
     * the buttons. It is four now. ⚠️ The turn-line treatment itself is NOT
     * dead: the problem band and About still use it, and it is still one
     * treatment for both, which was her point on 2026-12-21.
     */
    promiseSecond: "",
    ctaLabel: "Book a free 30-minute call",
    ctaHref: "#contact",
    secondaryLabel: "Training",
    secondaryHref: "#companies",
  },

  /*
   * Three photographs, all hers, all untouched. ⚠️ Do not swap one for
   * another when adding: she lost the shop window that way once and asked for
   * both back, correctly.
   *
   * ⚠️ THE CAPTIONS ARE HERS NOW, and they are not three of a kind. The
   * FIRST one carries the credit and the reason; the other two carry only a
   * place. Her ruling 2026-12-22: the only reason to credit these at all is
   * to explain why photographs are on this page, and a reader asks that at
   * the first one. A credit in the footer, which was the other plan, answers
   * the question in the one place nobody is asking it.
   *
   * ⚠️ So do NOT even them out. Making all three the same length was the
   * earlier plan, on the grounds that a uniform set reads as deliberate.
   * Hers is better: the first caption teaches the reader how to read the two
   * after it, which is what lets those two be one word.
   *
   * ⚠️ Only two misspellings were corrected in her line ("colore", and
   * "in this page" for "on"). The rhythm and the aside about liking to take
   * pictures are hers and are the point.
   *
   * ⚠️ The captions sit OVER the photograph now, in a part-transparent
   * black bar across its foot, so a long one costs image. See `.en-wide
   * figcaption` in global.css before lengthening any of these.
   *
   * The alt text is for a reader who cannot see the picture and is a separate
   * job from the caption. ⚠️ Do not let the two say the same thing: the
   * caption said what the alt already said for a day, and that is what made
   * the photographs read as random to her.
   */
  photos: {
    doves: {
      src: "/assets/en/doves.webp",
      alt: "Birds over a Berlin park, a man walking away down a path that forks out of the picture",
      caption:
        "Berlin, a photo taken by me, like all photos on this page. I like taking pictures and I wanted some color between the words",
      width: 2480,
      height: 1306,
    },
    shopWindow: {
      src: "/assets/en/shop-window.webp",
      alt: "A row of wooden nutcracker soldiers standing to attention in a shop window",
      caption: "Berlin",
      width: 2480,
      height: 1153,
    },
    /*
     * ⚠️ Tel Aviv, not Berlin, and summer, not Christmas. This caption read
     * "Christmas morning, Berlin" for two days, which Claude invented under a
     * real photograph of hers; she corrected it. Never write a fact under a
     * picture she took without asking her what it is.
     */
    saris: {
      src: "/assets/en/saris.webp",
      alt: "Women in bright saris dancing on a seafront promenade, passers-by watching",
      caption: "Tel Aviv",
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
     * ⚠️ "The best of us", hers 2026-12-21, and the whole section is now one
     * voice: no "you" anywhere, and she is inside the group rather than
     * grading it. It went "Your best people" to "The best people" to this.
     * ⚠️ Do not re-propose "tell you" or "your best people": the second
     * person was taken out of this sentence deliberately, twice.
     *
     * ⚠️ "Running out", not "burning out", her call the same day. Burnout
     * faintly accuses the manager reading it; see docs/english-repositioning.md.
     */
    quote:
      "The best of us don't say we are running out. We keep coming, but stop showing up",
    /*
     * ⚠️ Hers, 2026-12-21, dictated almost whole. Only obvious typos were
     * corrected; the rhythm, the sentence fragments and the list are hers and
     * are the point. Do not join the fragments into sentences.
     *
     * ⚠️ These paragraphs speak as "us" and "we", not to a manager about his
     * team. That is a change of audience for this section, made through the
     * copy rather than decided in advance, and it has NOT been reconciled
     * with the quote above (which observes other people) or the pull line
     * below (which still addresses a manager). See the open question in
     * docs/english-repositioning.md.
     */
    paragraphs: [
      "Stress does not fall on us one day out of the sky. It creeps on us slowly. It builds on the small stuff. The commute to work. Standing in line waiting for the coffee machine to be available. Fixing the presentation yet again. Writing the KPIs. Selling them to the boss, and the boss's boss. Navigating our own and other people's egos. Not getting acknowledgment when we think we should. Feeling misunderstood, unappreciated.",
      "And then, suddenly, as if out of the blue, it's there: not wanting to go to work. Dreading the end of the weekend. Feeling tired all the time. Counting days until the next vacation. Scrolling the LinkedIn jobs section. Looking for a way out.",
    ],
    /*
     * ⚠️ Hers, 2026-12-21. This is the section's only turn: her two paragraphs
     * are both problem, and the old "it's a trainable skill" sentence went with
     * the paragraph that carried it. Replaced "Your team won't have to explain
     * their week to me.", which addressed a manager and no longer fit.
     */
    pull: "It does not have to be this way. We can learn to notice stress early. We can train ourselves to respond better. Smarter. Kinder to ourselves",
  },

  /*
   * About is third, not seventh, and merged with the credentials: the page
   * used to answer "who is this person" twice. ⚠️ It speaks to BOTH readers,
   * so nothing here addresses "your team".
   */
  about: {
    eyebrow: "About me",
    heading: "I needed this myself, first",
    portrait: "/assets/about-liraz.jpeg",
    portraitAlt: "Liraz Axelrad",
    /*
     * ⚠️ Hers, settled 2026-12-19, and a hold rather than a verdict: "that"
     * reaches back to the hero's "showing up, every day, as new", and the
     * rejected alternative said "in tech", which would commit the page to one
     * industry before she has decided whether that is who she sells to.
     * Do not re-propose "I know the cost of a long career in tech".
     */
    credentialsLead: "I know what that costs. I've done it longer than most",
    credentials: [
      {
        title: "Twenty years in product",
        body: "Hands-on PM at startups, hypergrowth and large companies: EasyPark, Taxfix, SoundCloud and others. Been fired, been promoted, managed people, led teams. Planning, grooming, arguing, convincing, pushing and being pushed back, giving and receiving feedback. I've walked it before",
        linkLabel: "More on my product management career",
        href: "/en/pm",
      },
      {
        title: "Practice since 2011",
        body: "Insight meditation and mindfulness, with more than 1,500 hours of silent retreat practice, including a three month personal retreat. A certified MBSR teacher, trained with the Institute for Mindfulness-Based Approaches. I still sit every day. I teach from experience, not just curriculum",
        linkLabel: "More on my meditation practice",
        href: "/en/meditation",
      },
    ],
  },

  /*
   * Two ladders, not one. ⚠️ The companies box is white and the individuals
   * column has no card of its own, because two matching white boxes claimed
   * the two audiences matter to her equally and they do not. Companies are
   * the business. (Her call after seeing both live; do not tint the second
   * column either.) ⚠️ The box WIDTHS are now equal, her instruction
   * 2026-12-22 that all six items be one size, so fill and cap weight are the
   * only thing carrying the hierarchy. See the note in global.css.
   *
   * ⚠️ MBSR is a companies offer only. "Or join an open course" was tried and
   * is dead: "if i offer it to private people i will add it then."
   *
   * ⚠️ No numbers on the offers. 01 to 06 across two side-by-side boxes reads
   * as one sequence when it is two separate ladders; a drawn mark marks each.
   *
   * ⚠️⚠️ ALL SIX ITEMS MUST BE THE SAME SIZE, and that is a rule about the
   * TEXT, not about the CSS. Her ruling 2026-12-22, after the grid was made to
   * force it and she rejected that on sight: "the way to make the box align is
   * to edit the text not all this visual tricks", then "title = title, text =
   * text, one line at the end = one line at the end. all aligned please."
   *
   * What that means in practice, and it is narrow:
   *   - `title` and `outcome` are printed as ONE heading, "title: outcome",
   *     so it is the PAIR that must fit: 43 characters or under keeps it on
   *     one line at every width,
   *   - every BODY is 251 to 267 characters, so all six wrap to the same
   *     number of lines at every width,
   *   - every NOTE is one line in the narrowest two-column layout.
   *
   * ⚠️ The band is that tight because the column width changes with the
   * window: the body measure runs from 283px at 901px (just above the 900px
   * stacking breakpoint) to 468px from 1280px up, so the same six strings have
   * to break identically at 7, 6, 5 and 4 lines in turn. One word more or less
   * puts one item a line out, which is exactly what she keeps catching.
   * Verified at 901, 1024 and 1440.
   *
   * ⚠️ ONE narrow band, around 1180, is deliberately left uneven: four of the
   * six headings are over 43 characters and wrap there. Trimming them to fix
   * it was offered and refused, hers and mine alike ("why trim?"), because a
   * window width between a small laptop and a full one is not worth shortening
   * good words for. Do not quietly "fix" this.
   *
   * ⚠️ So if you edit ONE of these six strings you must re-check all six.
   * Count characters first; the fastest check in the browser is to compare
   * offsetHeight / lineHeight for each .en-offer-title, -body and -note.
   */
  offers: {
    /*
     * ⚠️ The section heading, over both ladders, added 2026-12-22 when she
     * asked why this band had no title when every other one does. It is
     * Claude's, not hers, and her words replace it in place. ⚠️ The HERO is
     * not in that boat and this comment used to say it was: the hero is hers
     * and settled. She did rule on the heading here, though, on the day it
     * went in: it must stay on ONE line, which is why .en-offers h2 carries a
     * 40ch measure rather than the 20ch to 24ch the other headings use.
     * The two column labels below are the second level and keep no rule of
     * their own, because each box's 3px cap already draws one.
     */
    eyebrow: "What I offer",
    heading: "For companies, groups, teams and individuals",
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
          body: "An interactive talk about stress and how better to deal with it, including examples, a short practice and time for questions and answers. Topics vary and cover everything from modern stress reduction techniques to how the Buddha perceived those topics",
          outcome: "Learning what else is possible for us",
          note: "One time session · 45, 60, 90 min · 20 to 200 people",
        },
        {
          mark: "mbsr",
          title: "MBSR",
          body: "The standard eight-week MBSR course, an evidence-based programme with practical exercises to move us from automatic reaction to wise responding, with whatever we meet in work and life. Online or in your office (if in Berlin). No need to sit on the floor",
          outcome: "Mindfulness-Based Stress Reduction",
          note: "8 weeks · up to 20",
        },
        {
          mark: "weekly",
          title: "Guided sessions",
          body: "A weekly session of silence practice. Meditation time that sits in the calendar like any other meeting. Not mandatory, for those who want it. Allowing and supporting starting the day with a full breath. Run inside three companies, with high participation levels",
          outcome: "An island of peace at work",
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
          title: "Starting, going deeper",
          body: "One on one session to support creating a daily meditation habit, or, if it exists already, to go deeper. For those who want to practice but don't know how to begin, or how to continue, we'll find a framework that fits your life, not the ideal version but the real one",
          outcome: "Improving your day to day",
          note: "1:1 · ongoing or a few sessions",
        },
        {
          mark: "mentoring",
          title: "PM mentoring",
          body: "Strategy, discovery, KPIs, roadmaps, stakeholders, a difficult manager, a dysfunctional team. Feeling not heard, being pulled in contradicting directions, too much to do, where did the time fly? Or somewhere to think out loud and work out what to do next",
          outcome: "Become a better product manager",
          note: "1:1 · four or five sessions · every two weeks",
        },
        {
          mark: "reading",
          title: "Reading group",
          body: "For those who want to go deeper into the Buddha's teaching: reading, reflecting and practicing with the original Pali Canon sutras. Why do we feel bad? How can we feel better? What are the 4 Noble Truths or the Eightfold Path and why do they matter to me?",
          outcome: "Experience the Buddha's teaching",
          note: "Small group · Online · 7 weeks · topics vary",
        },
      ],
    },
  },

  contactSection: {
    eyebrow: "Get in touch",
    heading: "Let's talk. Pick a time slot that suits you or send me a message",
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
    "No open times just now. Send me a message instead and we'll find one",
  pickTime: "Choose a time",
  timeZoneNote: "Times shown in your local time ({zone})",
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
    "I'll confirm by email shortly. Nothing is booked until you hear from me, so please don't put it in your calendar just yet",
  errorMessage: "That didn't send. Please try again, or use the message form",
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
    successMessage: "Thank you. Your message was sent",
    errorMessage:
      "Something went wrong. Please try again, or email me directly",
  },
  directEmailLabel: "hello@lirazaxelrad.com",
};
