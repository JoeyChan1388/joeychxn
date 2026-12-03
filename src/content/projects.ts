/**
 * CONTENT: projects, shown on the home page, /work and /work/[slug].
 * All three entries are placeholders. Add, remove or reorder freely;
 * the order here is the order on the site.
 */
export type Project = {
  /** URL segment: /work/<slug> */
  slug: string;
  index: string;
  title: string;
  kind: string;
  year: string;
  /** Paragraph on the project page. */
  summary: string;
  /** Path under /public, e.g. "/images/alpha.jpg". Without it, a gradient shows. */
  image?: string;
  /** Two colours for the gradient used until there is an image. */
  palette: [string, string];
};

export const projects: Project[] = [
  {
    slug: "alpha",
    index: "01",
    title: "Alpha",
    kind: "Placeholder project",
    year: "2026",
    summary:
      "Placeholder copy. This is where the story of the project goes: the brief, what was built, and what changed because of it.",
    palette: ["#ff5b2e", "#ffc24b"],
  },
  {
    slug: "bravo",
    index: "02",
    title: "Bravo",
    kind: "Placeholder project",
    year: "2026",
    summary:
      "Placeholder copy. This is where the story of the project goes: the brief, what was built, and what changed because of it.",
    palette: ["#3d5afe", "#9be7ff"],
  },
  {
    slug: "charlie",
    index: "03",
    title: "Charlie",
    kind: "Placeholder project",
    year: "2025",
    summary:
      "Placeholder copy. This is where the story of the project goes: the brief, what was built, and what changed because of it.",
    palette: ["#0f9d6b", "#d7ff3e"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
