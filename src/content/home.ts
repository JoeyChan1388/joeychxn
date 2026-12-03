/**
 * CONTENT: the home page.
 * Written from the LinkedIn profile, except the testimonials, which are
 * still placeholders and hidden for now.
 */
export const home = {
  hero: {
    /** One entry per line of the big heading. Three short lines work best. */
    lines: ["Product,", "design &", "engineering."],
    lede: "Joey Chan. Chief Product Officer at deepidv, based in the Greater Toronto Area.",
    button: "See the work",
  },

  about: {
    statement:
      "Hi, I'm Joey. I'm Chief Product Officer at deepidv, where I lead cross-functional teams across product development, design, and engineering.",
    /** Path under /public, e.g. "/images/portrait.jpg". Without it, a gradient shows. */
    image: "/images/joey-portrait.jpg" as string | undefined,
    imageAlt: "Joey Chan, wearing glasses, holding up a Design Systems conference badge",
    link: "More about me",
  },

  work: {
    label: "Recent projects",
    button: "All projects",
  },

  services: {
    label: "What I do",
    /** Exactly three: the layout is built around three panels. */
    items: [
      {
        title: "Product",
        body: "I align planning, design and development cycles, so the right work gets done at the right time.",
      },
      {
        title: "Design",
        body: "I came up through UI/UX: Lead UI/UX Developer, then Creative Director at deepidv.",
      },
      {
        title: "Engineering",
        body: "I started in front end engineering, building web applications and 360-degree virtual tours.",
      },
    ],
  },

  testimonials: {
    label: "Kind words",
    /**
     * TODO: placeholders. The section is hidden in src/app/page.tsx until there
     * are real quotes (LinkedIn recommendations) to put here.
     */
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
