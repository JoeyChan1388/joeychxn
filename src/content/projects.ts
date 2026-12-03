/**
 * CONTENT: projects, shown on the home page, /work and /work/[slug].
 * Add, remove or reorder freely;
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
  /**
   * Shape of the big frame on the project page, as width / height, e.g. "4 / 3".
   * Set it to the image's own shape to show the image whole. Default: 16 / 9.
   */
  imageRatio?: string;
  /** Two colours for the gradient used until there is an image. */
  palette: [string, string];
};

export const projects: Project[] = [
  {
    slug: "HandoffRx",
    index: "01",
    title: "HandoffRx",
    kind: "Platform for secure pharmaceutical handoffs",
    year: "December 2026",
    summary:
      "HandoffRx is a SAAS platform that enables secure handoff of pharmaceuticals between healthcare providers and patients. It streamlines the process, ensuring compliance with regulations and improving patient outcomes.",
    image: "/images/handoffrx.png",
    palette: ["#10988a", "#158461"],
  },
  {
    slug: "jabcheck",
    index: "02",
    title: "JabCheck!",
    kind: "AI-Powered Boxing Form Trainer",
    year: "Early 2027",
    summary:
      "JabCheck! is an AI-powered boxing form trainer that provides real-time feedback and analysis to improve boxing technique and catch bad habits.",
    // The app icon with its name under it, as on an iOS home screen, until
    // there are screenshots to show.
    image: "/images/jabcheck-home.png",
    palette: ["#fe3d3d", "#ffa89b"],
  },
  {
    slug: "deepidv-ios",
    index: "03",
    title: "deepidv iOS",
    kind: "iOS app for the deepidv platform",
    year: "July 2026",
    summary:
      "deepidv iOS is a mobile application for the deepidv platform.",
    image: "/images/deepidv-ios-app-store.jpg",
    imageRatio: "4 / 3",
    palette: ["#129dc8", "#2b65b5"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
