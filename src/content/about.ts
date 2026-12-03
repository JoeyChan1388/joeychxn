/**
 * CONTENT: the /about page.
 * The facts and timeline are written from the LinkedIn profile.
 * The lead and bio are a first draft: check them against real life.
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

  /** Large opening line; it lights up word by word on scroll. */
  lead: "I'm Joey. Away from a screen I'm usually on a badminton court, a ski hill or a rave, and LE SSERAFIM is almost certainly playing.",

  /** Body paragraphs under the lead; add or remove entries freely. */
  bio: [
    "I live in the Greater Toronto Area, which means golf and basketball in the summer and skiing once that Ontario Winter shows up. I'm also learning Korean, VERY slowly: I'm still a beginner, so please don't test me.",
    "I care about clothes more than I probably should, and I travel whenever I get the chance; Been to Seoul twice this year alone.",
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
     * `whole: true` shows the image edge to edge with no scroll drift: use it
     * for graphics whose edges matter. The image should then be 4:5.
     */
    items: [
      {
        image: "/images/joey-conference.jpg" as string | undefined,
        alt: "Joey Chan in a blue sweater, wearing an NVIDIA GTC lanyard, standing on a street",
        caption: "NVIDIA GTC 2025, San Jose",
      },
      {
        image: "/images/cat.jpg" as string | undefined,
        alt: "A tabby cat asleep on a lap",
        caption: "The cat, mid-nap",
      },
      {
        image: "/images/top-artist.jpg" as string | undefined,
        alt: "Spotify Wrapped 2026 card: LE SSERAFIM as top artist, top 0.05% of fans",
        caption: "I have a major addiction, help me",
        whole: true,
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
