/**
 * CONTENT: the /about page. Everything here is placeholder copy.
 * Lists can be longer or shorter. To drop a whole section, remove it from
 * src/app/about/page.tsx.
 */
export const about = {
  eyebrow: "About",
  /** One entry per line of the big heading. */
  heading: ["The person", "behind the work."],

  portrait: {
    /** Path under /public, e.g. "/images/portrait.jpg". Without it, a gradient shows. */
    image: undefined as string | undefined,
    alt: "Portrait of Joey Chan",
  },

  /** Large opening line; it lights up word by word on scroll. */
  lead: "Placeholder lead. One or two sentences that sound like you: where you are from, and what you care about.",

  /** Body paragraphs under the lead. */
  bio: [
    "Placeholder paragraph. The longer story: how you got into this, what you were doing before, and the thread that connects it.",
    "Placeholder paragraph. What you are like to work with, what you believe about the craft, or what you are curious about right now.",
  ],

  facts: {
    label: "At a glance",
    items: [
      { term: "Based in", detail: "Placeholder city" },
      { term: "Currently", detail: "Placeholder: what you are working on" },
      { term: "Background", detail: "Placeholder: school, trade or first career" },
      { term: "Languages", detail: "Placeholder: English, …" },
    ],
  },

  interests: {
    label: "Outside of work",
    /** Scrolls past as a marquee. Short entries work best; five or more fills the row. */
    items: ["Interest one", "Interest two", "Interest three", "Interest four", "Interest five"],
  },

  photos: {
    label: "Off the clock",
    /** Three frames. `image` is a path under /public; without it, a gradient shows. */
    items: [
      { image: undefined as string | undefined, alt: "Placeholder photo", caption: "Placeholder caption one" },
      { image: undefined as string | undefined, alt: "Placeholder photo", caption: "Placeholder caption two" },
      { image: undefined as string | undefined, alt: "Placeholder photo", caption: "Placeholder caption three" },
    ],
  },

  timeline: {
    label: "The path so far",
    /** Newest first. */
    items: [
      { years: "2024 — now", role: "Placeholder role", place: "Placeholder company" },
      { years: "2021 — 2024", role: "Placeholder role", place: "Placeholder company" },
      { years: "2019 — 2021", role: "Placeholder role", place: "Placeholder company" },
      { years: "2015 — 2019", role: "Placeholder degree", place: "Placeholder school" },
    ],
  },
};
