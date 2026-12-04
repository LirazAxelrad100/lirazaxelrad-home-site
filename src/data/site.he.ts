import type { SiteData } from "./types";

// Page copy lives in the menu content collection; what's left here is the
// name/tagline, the contact page and the footer — all real copy.

const contactIntro =
  "לבדיקת אפשרות של עבודה ביחד, על כל אחד מהנושאים - ניהול מוצר, מדיטציה, הגירה, ביקור בברלין - צרו קשר או קבעו פגישה, ונבדוק אם יש התאמה ועניין ורצון להמשיך. שיחה ראשונה, חצי שעה, חינם.";

export const he: SiteData = {
  locale: "he",
  dir: "rtl",
  name: "לירז אקסלרד",
  tagline: "ניהול מוצר, מדיטציה, הגירה: ליווי ותמיכה",
  description: "לירז אקסלרד — ניהול מוצר, מדיטציה וחיים בברלין",
  homeHref: "/",
  // The nav bar's own labels: one word each, not the long comma-lists the menu
  // items carry, and in reading order rather than their `order` — content
  // first, אודותי last.
  nav: [
    { label: "פוסטים", href: "/posts" },
    { label: "מדיטציה", href: "/meditation" },
    { label: "ניהול מוצר", href: "/pm" },
    { label: "הגירה", href: "/migration" },
    { label: "ברלין", href: "/berlin" },
    { label: "עידכונים", href: "/updates" },
    { label: "אודותי", href: "/about" },
  ],
  navCtaLabel: "לקביעת שיחה",
  navCtaHref: "/contact",
  home: {
    latestLabel: "הפוסט האחרון",
    readMoreLabel: "להמשך הקריאה",
    moreHeading: "עוד פוסטים",
    allPostsLabel: "כל {count} הפוסטים",
    // Dropped at phone width, where the row has no room for it.
    allPostsFrom: ", מ-{year}",
    offeringsHeading: "בואו נעבוד ביחד",
    offeringsIntro:
      "אם משהו מזה מעניין אותכם, בואו נדבר. שיחה ראשונה, חצי שעה, בלי עלות ובלי התחייבות.",
    // Each row carries a 64px thumbnail. To change one, drop a photo in and run
    // `node scripts/make-offering-thumbs.mjs <photo> <name>`.
    offerings: [
      {
        label: "תרגול ומדיטציה",
        href: "/meditation",
        image: "/assets/offerings/meditation.webp",
        line: "להתחיל לתרגל, או להעמיק בתרגול שכבר יש",
        note: "MBSR - קורס בן שמונה שבועות · יחידים, קבוצות ומקומות עבודה",
      },
      {
        label: "ניהול מוצר ומנטורינג",
        href: "/pm",
        image: "/assets/offerings/pm.webp",
        line: "שיחות על עבודה, על קריירה, ועל מה שתקוע",
        note: "מנטורינג אחד על אחד · פגישות אונליין · ארבע לשמונה פגישות, בהתאם לצורך",
      },
      {
        label: "הגירה, מעבר, שינוי",
        href: "/migration",
        image: "/assets/offerings/migration.webp",
        line: "תנו לי להיות קבוצת ההתייחסות שלכם, לזמן מה",
        note: "שיחות אישיות · לא ייעוץ הגירה פרקטי",
      },
      {
        label: "ברלין, ברלין!",
        href: "/berlin",
        image: "/assets/offerings/berlin.webp",
        line: "בואו נשוטט ביחד. אני מאוד אוהבת את העיר הזאת",
        note: "שיטוט ברגל, בלי מסלול קבוע · לא סיור מודרך",
      },
    ],
  },
  posts: {
    title: "פוסטים",
    moreHeading: "עוד פוסטים",
    allLabel: "כל הפוסטים",
    allTitle: "כל הפוסטים",
    allNote: "הכל כאן, מהחדש לישן.",
    authorImage: "/assets/about-liraz.jpeg",
    authorLocation: "ברלין",
    readersLabel: "{count} קוראים",
  },
  // The newsletter. Her posts are her only marketing, so the box sits in the
  // homepage hero card, mid-article, at the foot of every post and on /posts.
  newsletter: {
    heading: "לקבל את הפוסטים במייל",
    blurb:
      "פוסט חדש מגיע אליכם במייל, שתי פסקאות ראשונות וקישור לקריאה באתר. אפשר להסיר את ההרשמה בכל רגע.",
    blurbShort: "שתי פסקאות ראשונות וקישור לקריאה באתר. אפשר להסיר את ההרשמה בכל רגע.",
    panelLine: "פוסט חדש, ישר למייל. בלי ספאם.",
    fieldLabel: "כתובת מייל",
    placeholder: "your@email.com",
    button: "להרשמה",
    sentTitle: "כמעט שם - שלחתי לכם מייל לאישור",
    sentBody: "לחצו על הקישור שבמייל וזה הכל. לא הגיע? כדאי לבדוק בתיקיית הספאם.",
    errorEmail: "זאת לא נראית כמו כתובת מייל. אפשר לנסות שוב.",
    errorGeneric: "משהו לא עבד. אפשר לנסות שוב בעוד רגע.",
    noscript: "להרשמה דרושה הפעלת JavaScript.",
    noscriptLink: "אפשר גם לכתוב לי",
    confirmLabel: "הרשמה לפוסטים",
    confirmedTitle: "ההרשמה אושרה",
    confirmedBody:
      "מעכשיו, כשאני מפרסמת פוסט חדש הוא יגיע אליכם למייל - שתי פסקאות ראשונות וקישור לקריאה כאן באתר.",
    confirmedArchive: "בינתיים יש כאן {count} פוסטים לקרוא.",
    confirmedToPosts: "לכל הפוסטים",
    confirmedToHome: "לדף הבית",
    badLinkTitle: "הקישור לא תקין",
    badLinkBody:
      "יכול להיות שהוא נחתך בדרך, או שהמייל נפתח במקום שמקצר קישורים. אפשר להירשם שוב ולקבל מייל אישור חדש.",
    badLinkHelp:
      'ואם זה ממשיך לא לעבוד, <a href="/contact#message">כתבו לי</a> ואני ארשום אותכם בעצמי.',
    badLinkCta: "להרשמה מחדש",
  },
  // The offer is named once per page, in the prose beside the button. Buttons
  // say the action; a noun on a button names a thing and leaves you guessing.
  invitation: {
    ctaLabel: "לקביעת שיחה",
    ctaHref: "/contact",
    text: "שיחת היכרות - בלי התחייבות, חצי שעה שיחה, נבדוק אם יש התאמה ורצון להמשיך",
  },
  booking: {
    tabBook: "לקביעת שיחה",
    tabWrite: "לשליחת הודעה",
    intro:
      "אפשר לבחור זמן שנוח לכם לשיחת היכרות של חצי שעה, ללא עלות. אני מאשרת כל בקשה באופן אישי, כך שתקבלו ממני תשובה ולא אישור אוטומטי.",
    loading: "טוען זמנים פנויים…",
    noSlots: "אין כרגע זמנים פנויים. אפשר לשלוח לי הודעה ונמצא מועד יחד.",
    pickTime: "בחרו זמן",
    timeZoneNote: "הזמנים מוצגים לפי השעון המקומי שלכם ({zone}).",
    changeSlot: "לשינוי הזמן",
    name: "שם",
    namePlaceholder: "השם שלך",
    email: "אימייל",
    emailPlaceholder: "you@example.com",
    phone: "טלפון",
    phonePlaceholder: "כדי שאוכל להשיג אתכם אם משהו משתנה",
    topic: "על מה תרצו לדבר?",
    submit: "לשליחת הבקשה",
    sending: "שולח…",
    successTitle: "הבקשה נשלחה",
    successBody:
      "אאשר במייל בקרוב. עד שתקבלו ממני אישור הפגישה עדיין לא נקבעה — אז עוד לא כדאי להכניס אותה ליומן.",
    errorMessage: "השליחה לא הצליחה. אפשר לנסות שוב, או לעבור ללשונית ההודעה.",
  },
  contact: {
    title: "צרו קשר",
    intro: contactIntro,
    formLabels: {
      name: "שם",
      namePlaceholder: "השם שלך",
      email: "אימייל",
      emailPlaceholder: "you@example.com",
      topic: "מה מעניין אותך?",
      topicPlaceholder: "באיזה עניין?",
      topicOptions: ["מדיטציה", "ניהול מוצר", "!ברלין, ברלין", "הגירה"],
      message: "הודעה",
      messagePlaceholder: "ספרו לי קצת...",
      submit: "שליחה",
      successMessage: "תודה! ההודעה נשלחה בהצלחה.",
      errorMessage: "משהו השתבש. נסו שוב או כתבו ישירות למייל.",
    },
    directEmailLabel: "hello@lirazaxelrad.com",
  },
  footer: {
    email: "hello@lirazaxelrad.com",
    contactLabel: "צרו קשר",
    contactHref: "/contact#message",
    socials: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/lirazaxelrad/" },
      { label: "Instagram", href: "https://www.instagram.com/lirazax/" },
      { label: "Facebook", href: "https://www.facebook.com/liraz.axelrad" },
      { label: "Substack", href: "https://lirazaxelrad.substack.com/" },
    ],
    mirrorHref: "/en",
    mirrorLabel: "English site",
    copyrightText: "© 2026 לירז אקסלרד",
  },
};
