/**
 * CONTENT: the home page. Everything here is placeholder copy.
 */
export const home = {
  hero: {
    /** One entry per line of the big heading. Three short lines work best. */
    lines: ["Joey Chan", "builds for", "the web."],
    lede: "Placeholder intro. One line on what you do and who you do it for.",
    button: "See the work",
  },

  about: {
    statement:
      "Hi, I'm Joey. This is placeholder copy for a short statement about who you are, what you make, and who you make it for.",
    /** Path under /public, e.g. "/images/portrait.jpg". Without it, a gradient shows. */
    image: undefined as string | undefined,
    imageAlt: "Portrait of Joey Chan",
    link: "More about me",
  },

  work: {
    label: "Selected work",
    button: "All projects",
  },

  services: {
    label: "What I can help with",
    /** Exactly three: the layout is built around three panels. */
    items: [
      {
        title: "Design",
        body: "Placeholder. One or two sentences on the design work you take on and how you approach it.",
      },
      {
        title: "Development",
        body: "Placeholder. One or two sentences on what you build, and the tools you build it with.",
      },
      {
        title: "…and more",
        body: "Placeholder. Anything else worth mentioning: strategy, motion, maintenance, consulting.",
      },
    ],
  },

  testimonials: {
    label: "Kind words",
    items: [
      {
        quote: "Placeholder quote one. A sentence or two from someone you worked with goes here.",
        name: "Client name",
        company: "Company",
      },
      {
        quote: "Placeholder quote two. Keep them short; the big type does the rest.",
        name: "Another client",
        company: "Another company",
      },
      {
        quote: "Placeholder quote three. Swap these for real words before launch.",
        name: "Third client",
        company: "Third company",
      },
    ],
  },
};
