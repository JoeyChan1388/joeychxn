/**
 * CONTENT: the /about page.
 * The facts and timeline are written from the LinkedIn profile.
 * Still placeholders: the lead and the bio.
 * Lists can be longer or shorter. To drop a whole section, remove it from
 * src/app/about/page.tsx.
 */
export const about = {
  eyebrow: "About",
  /** One entry per line of the big heading. */
  heading: ["The person", "behind the work."],

  portrait: {
    /** Path under /public, e.g. "/images/portrait.jpg". Without it, a gradient shows. */
    image: "/images/joey-mirror.jpg" as string | undefined,
    alt: "Joey Chan in a black shirt and sunglasses, taking a photo in a round mirror",
  },

  /** Placeholder. Large opening line; it lights up word by word on scroll. */
  lead: "Placeholder lead. One or two sentences that sound like you: where you are from, and what you care about.",

  /** Placeholders. Body paragraphs under the lead; add or remove entries freely. */
  bio: [
    "Placeholder paragraph. The longer story: how you got into this, what you were doing before, and the thread that connects it.",
    "Placeholder paragraph. What you are like to work with, what you believe about the craft, or what you are curious about right now.",
  ],

  facts: {
    label: "At a glance",
    items: [
      { term: "Based in", detail: "Greater Toronto Area, Canada" },
      { term: "Currently", detail: "Chief Product Officer at deepidv" },
      { term: "Background", detail: "Computer Programming and Analysis, Durham College" },
      { term: "Languages", detail: "English (Native), Korean (Beginner)" },
    ],
  },

  interests: {
    label: "Outside of work",
    /** Scrolls past as a marquee. Short entries work best; five or more fills the row. */
    items: ["Badminton", "Skiing", "Golf", "LE SSERAFIM", "Fashion", "Travel", "Raving", "Basketball"],
  },

  photos: {
    label: "Off the clock",
    /**
     * Three frames. `image` is a path under /public; without it, a gradient shows.
     * The middle frame is square.
     */
    items: [
      {
        image: "/images/joey-holiday.jpg" as string | undefined,
        alt: "Joey Chan in a black coat and sunglasses, holding a coffee in front of Christmas trees",
        caption: "Coffee run, holiday season",
      },
      {
        image: "/images/cat.jpg" as string | undefined,
        alt: "A tabby cat asleep on a lap",
        caption: "The cat, mid-nap",
      },
      {
        image: "/images/joey-conference.jpg" as string | undefined,
        alt: "Joey Chan in a blue sweater, wearing an NVIDIA GTC lanyard, standing on a street",
        caption: "NVIDIA GTC 2025, San Jose",
      },
    ],
  },

  timeline: {
    label: "The path so far",
    /** Newest first. */
    items: [
      { years: "2026 — now", role: "Chief Product Officer", place: "deepidv" },
      { years: "2025 — 2026", role: "Creative Director", place: "deepidv" },
      { years: "2024 — 2025", role: "Lead UI/UX Developer", place: "deepidv" },
      { years: "2022 — 2024", role: "Front End Software Engineer", place: "Render Developments" },
      { years: "2022", role: "Junior Web Developer", place: "Render Developments" },
      { years: "2019 — 2022", role: "Computer Programming and Analysis", place: "Durham College" },
    ],
  },
};
