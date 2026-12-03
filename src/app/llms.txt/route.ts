import { about } from "@/content/about";
import { home } from "@/content/home";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

/**
 * Served at /llms.txt: a plain-text summary of the site for AI assistants,
 * in the llms.txt format (https://llmstxt.org). Built from the content files,
 * so it stays in step with the pages.
 */
export function GET() {
  const origin = site.url;

  const lines = [
    `# ${site.owner} (${site.name})`,
    "",
    `> ${site.description}`,
    "",
    about.lead,
    "",
    ...about.facts.items.map((fact) => `- ${fact.term}: ${fact.detail}`),
    "",
    "## Pages",
    "",
    `- [Home](${origin}/): ${home.hero.lede}`,
    `- [Work](${origin}/work): Recent projects.`,
    `- [About](${origin}/about): ${site.owner} as a person: background, interests and career so far.`,
    "",
    "## Projects",
    "",
    ...projects.map(
      (project) =>
        `- [${project.title}](${origin}/work/${project.slug}): ${project.kind} (${project.year}). ${project.summary}`,
    ),
    "",
    "## What I do",
    "",
    ...home.services.items.map((service) => `- ${service.title}: ${service.body}`),
    "",
    "## Career",
    "",
    ...about.timeline.items.map((entry) => `- ${entry.years}: ${entry.role}, ${entry.place}`),
    "",
    "## Contact",
    "",
    `- Email: ${site.email}`,
    ...site.socials.map((social) => `- [${social.label}](${social.href})`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
