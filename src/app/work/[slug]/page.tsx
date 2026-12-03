import { ViewTransition } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Magnetic } from "@/components/Magnetic";
import { ProjectVisual } from "@/components/ProjectVisual";
import { getProject, projects } from "@/content/projects";

// The whole page depends on the slug, so there is no shared shell to show
// first. Let navigation wait for the (prerendered) page instead; the page
// transition then plays straight into the finished content.
export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project ? project.title : "Not found" };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main className="main">
        <article className="container project">
          <Link href="/work" className="back">
            ← All work
          </Link>

          <header className="project__head">
            <h1 className="display">{project.title}</h1>
            <span className="project__index" aria-hidden="true">
              {project.index}
            </span>
          </header>

          <p className="eyebrow">
            {project.kind} · {project.year}
          </p>

          <div
            className="project__hero"
            style={project.imageRatio ? { aspectRatio: project.imageRatio } : undefined}
          >
            <ProjectVisual project={project} sizes="(min-width: 1280px) 76rem, 100vw" />
          </div>

          <p className="project__copy">{project.summary}</p>
        </article>

        <footer className="outro container">
          <p className="outro__title">Next: {next.title}</p>
          <Magnetic>
            <Link href={`/work/${next.slug}`} className="button">
              View project
            </Link>
          </Magnetic>
        </footer>
      </main>
    </ViewTransition>
  );
}
