import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || "https://lirazaxelrad.com",
  output: "static",
  trailingSlash: "never",
  // Old WordPress URLs that are still in Google's index. A 301 hands their
  // ranking to the page that replaced them instead of throwing it away.
  // trailingSlash: "never" turns the slash forms Google indexed into a 308
  // onto these keys first, so only the slashless form needs listing here.
  redirects: {
    "/about-me": "/about",
    "/mbsr": "/meditation",

    /*
     * WordPress served the blog's feed at /feed, and a feed reader that was
     * subscribed then has been quietly fetching a 404 ever since. Pointing it
     * at the real feed brings those readers back without them doing anything.
     */
    "/feed": "/rss.xml",

    /*
     * The English pages the one-pager replaced, removed 2026-12-20. All were
     * indexed, so they redirect rather than 404: a deleted page that 404s
     * throws away whatever standing it had.
     *
     * ⚠️ /en/contact goes to the ANCHOR, not to /en. The one-pager carries
     * booking and the message form in its own section, and anyone following
     * an old contact link wants that section, not the top of the page.
     *
     * ⚠️ /en/writing was SIX urls, not one: the index, her two English posts
     * and two tag pages. Every one of them is listed here. The posts
     * themselves are NOT deleted from the repo, only unpublished, so the
     * section can come back without rewriting anything: see
     * src/content/writing/en/.
     *
     * There is no English page these map to, so they all land on /en.
     */
    "/en/contact": "/en#contact",
    "/en/about": "/en",
    "/en/writing": "/en",
    "/en/writing/post-1": "/en",
    "/en/writing/post-2": "/en",
    "/en/writing/tag/product-management": "/en",
    "/en/writing/tag/linkedin": "/en",

    // The old site's mindfulness offering pages.
    "/my-mindfulness-offering": "/meditation",
    "/my-mindfulness-offering/mindfulness-and-product-managment": "/meditation",
    "/my-mindfulness-offering/mindfulness-for-curious-people": "/meditation",

    // The old blog index's pagination. The blog itself now lives on Substack,
    // so page 2 of it is the Substack archive.
    // Old blog-index pagination. These pointed at Substack's archive while the
    // posts lived there; now that /posts exists, that is the same thing on her
    // own site.
    "/page/2": "/posts",
    "/page/3": "/posts",
    "/page/4": "/posts",
    "/page/5": "/posts",

    // The old blog's mindfulness category archive.
    "/category/מיינדפולנס": "/meditation",
    "/category/%D7%9E%D7%99%D7%99%D7%A0%D7%93%D7%A4%D7%95%D7%9C%D7%A0%D7%A1": "/meditation",
    // The same archive under its English slug, which the old site also served.
    "/category/mindfulness": "/meditation",

    // The old blog's tag archives. Only this one was ever indexed; listed
    // twice, literal and percent-encoded, for the same reason as the category
    // above (a client may send the escape lowercase, which the regex misses).
    "/tag/סאטיפאטנה-סוטרה": "/meditation",
    "/tag/%D7%A1%D7%90%D7%98%D7%99%D7%A4%D7%90%D7%98%D7%A0%D7%94-%D7%A1%D7%95%D7%98%D7%A8%D7%94": "/meditation",

    // The old WordPress author archive. She is the only author, so it listed
    // every post; /about is the page a reader landing there actually wants.
    "/author/lirazaxelrad": "/about",

    // Every post moved to Substack keeping its slug, so the old
    // /YYYY/MM/DD/<slug>/ URL maps onto /p/<slug>. Regenerate with
    // scripts/make-post-redirects.mjs if posts are ever added there.
    "/2020/09/07/mbsr-mindfulness-based-stress-reduction-training-in-berlin": "/posts/mbsr-mindfulness-based-stress-reduction-training-in-berlin", // MBSR – שינוי פנימי באמצעות אימון מוחי
    "/2020/10/15/product-management-consultancy": "/posts/product-management-consultancy", // ניהול מוצר – ייעוץ ומנטורינג
    "/2020/12/05/strolling": "/posts/strolling", // שוטטות
    "/2021/01/01/searching-and-comparing": "/posts/searching-and-comparing", // חיפושים והשוואות
    "/2021/01/17/stories-from-tel-aviv": "/posts/stories-from-tel-aviv", // פכים קטנים מתקופה לא קצרה בתל אביב
    "/2021/02/07/upekkha": "/posts/upekkha", // אופקה, תירגול, פקספקטיבה רחבה וכרטיס טיסה שאין מ
    "/2021/04/24/home-retreat": "/posts/home-retreat", // ריטריט, בית. ריטריט בבית
    "/2021/08/28/a-world-coming-into-being": "/posts/a-world-coming-into-being", // ״לראות עולם נברא״
    "/2022/01/23/cold-days-empty-streets": "/posts/cold-days-empty-streets", // ימים קרים, רחובות ריקים
    "/2022/03/13/spring_fever": "/posts/spring_fever", // התפרצות. התפוצצות. קדחת אביב. זאת אני הקודחת!
    "/2022/05/15/strolling_again": "/posts/strolling_again", // שוטטות
    "/2022/10/01/cranes_over_tel_aviv": "/posts/cranes_over_tel_aviv", // עגורנים בשמי תל אביב
    "/2022/10/23/why_to_practice_meditation": "/posts/why_to_practice_meditation", // למה לתרגל?
    "/2022/11/12/berlin_9-11_memories_and_changes": "/posts/berlin_9-11_memories_and_changes", // מלחמת העולם הראשונה, ליל הבדולח, נפילת החומה, בח
    "/2022/12/17/a_year_without_tabak": "/posts/a_year_without_tabak", // שנה בלי סיגריה, טבק, עשן. שנה טובה
    "/2023/04/10/trust_again": "/posts/trust_again", // איך אני מחזירה לעצמי את האמון בבני אדם
    "/2023/05/13/reading_primo_levy_in_berlin": "/posts/reading_primo_levy_in_berlin", // בני אדם. יהודים. בני אדם יהודים. ״עדיף לשאת עוול
    "/2023/08/18/happening_-annie_-ernaux": "/posts/happening_-annie_-ernaux", // ״האירוע״: פמיניזים שמתממש בחיים
    "/2023/09/22/untangling_the_threads": "/posts/untangling_the_threads", // זה לא הזמן שסמיך, זה אנחנו
    "/2024/02/02/my_mother_is_dead": "/posts/my_mother_is_dead", // אמא רותי מתה
    "/2024/03/16/everything_is_ok": "/posts/everything_is_ok", // הכל בסדר
    "/2024/05/19/walking_in_berlin_may_2024": "/posts/walking_in_berlin_may_2024", // שיטוט של בוקר, ברלין, מאי 2024
    "/2024/07/13/the-present": "/posts/the-present", // ״לא במקרה ההווה נקרא The present״
    "/2024/11/02/tel-aviv-oct-2024": "/posts/tel-aviv-oct-2024", // ״גבר, גבר, גבר״, צעק בחור שהלך בשדרות בין ציון ל
    "/2025/04/20/together_on_the_floor": "/posts/together_on_the_floor", // ביחד, על המחצלות
    "/2025/09/12/what-do-you-think-about-the-war": "/posts/what-do-you-think-about-the-war", // אי אפשר גם לא לעשות סיפור וגם לעשות סיפור
    "/2025/10/19/wating-in-october": "/posts/wating-in-october", // אוקטובר הטוב?
    "/2025/10/24/first-hours-in-india": "/posts/first-hours-in-india", // שעות ראשונות בהודו
    "/2025/10/31/everything-that-is-human": "/posts/everything-that-is-human", // לקסיקון אנושי
    "/2025/11/07/full-moon-arunachala": "/posts/full-moon-arunachala", // אבא שלי נפטר, פול מון, אזכרה לרבין, חוטים מתרופפ
    "/2025/11/15/no-filters": "/posts/no-filters", // חיים לא מפולטרים
    "/2025/11/17/walking-against-the-flow": "/posts/walking-against-the-flow", // דברים שראיתי כשהלכתי הפוך מהזרם
    "/2025/11/30/reading-satipathana-group-invite": "/posts/reading-satipathana-group-invite", // הזמנה לסדרת מפגשי קריאה, הרהור ותרגול
    "/2026/02/08/what_the_heart_wants": "/posts/what_the_heart_wants", // החזרה לברלין: הגירה, אזרחות, סרטן, קרח, כמיהה של
    "/2026/03/13/white-trails-in-the-sky-forest-exhibition": "/posts/white-trails-in-the-sky-forest-exhibition", // שובלים לבנים בשמיים. יער. תערוכה
    "/2026/03/27/going-on-a-three-month-meditation-retreat": "/posts/going-on-a-three-month-meditation-retreat", // לקראת יציאה לריטריט מדיטציה של שלושה חודשים
    "/2026/07/04/on-three-month-meditation-retreat": "/posts/on-three-month-meditation-retreat", // לשכב על דשא כלשהו, מתחת לעץ כלשהו, להסתכל על חתי
    "/2026/07/06/invitation-to-read-reflect-and-practice": "/posts/invitation-to-read-reflect-and-practice", // הזמנה לסדרת מפגשי קריאה, הרהור ותרגול, חלק ב׳
    "/2026/07/23/854": "/posts/what-to-do-with-thoughts", // מה עושים עם המחשבות?
    "/2026/08/09/247": "/posts/where-my-plans-ran-out", // המקום בו נגמרו לי התוכניות
    "/2026/08/16/ai": "/posts/facebook-poison-and-why-i-practice", // פייסבוק, רעל, טיך נאט האן, למה אני מתרגלת, וגם A
    "/2026/08/31/a25": "/posts/we-need-mirrors", // ״אנחנו זקוקים למראות״
    "/2026/09/06/22f": "/posts/renovations-that-change-nothing", // שיפוצים ברחוב שאחריהם הכל נשאר אותו הדבר
    "/2026/09/20/902": "/posts/change-without-the-pain", // רוצה שינוי אבל שלא יכאב
  },
  adapter: vercel(),
  server: { port: 3000 },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],

    /*
     * ⚠️ This list is what stops the dev server breaking the booking picker
     * and the message form mid-session. It is not a performance tweak.
     *
     * The failure looked like two different bugs and was one: first
     * "_jsxDEV is not a function", later "Cannot read properties of null
     * (reading 'useState')". Both are React being loaded TWICE. Vite serves
     * pre-bundled dependencies with a cache-busting `?v=<hash>` and re-runs
     * its optimizer whenever it discovers a dependency it had not bundled
     * yet. Adding or deleting a page changes what gets crawled, so the
     * optimizer re-runs, the hash changes, and a tab that is already open
     * keeps asking for the old one. React's own module and the copy inside
     * react-dom then come from different generations, the shared internals
     * are null, and every hook throws. The components render blank: on /en
     * that is the calendar and the form, side by side, both gone.
     *
     * Naming every one of them here means they are all bundled at startup,
     * so there is nothing left to discover and the optimizer does not re-run.
     *
     * ⚠️ `@astrojs/react/client.js` belongs in this list as much as React
     * does. It is the file that hydrates each island, so if it is bundled in
     * a different generation from React the result is the same crash.
     *
     * ⚠️ Keep this in step with the islands. Anything new that pulls in
     * another React package (a date picker, a form library) goes here too.
     *
     * If it ever happens anyway: stop the dev server, `rm -rf
     * node_modules/.vite`, start it again, and reload the page rather than
     * relying on hot reload, since a stale tab is half the problem.
     */
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@astrojs/react/client.js",
      ],
    },
  },
});
