import type { Project } from "@/content/projects";
import { Media } from "./Media";

/** A project's artwork: its image, or a gradient with its index until one is set. */
export function ProjectVisual({ project, sizes }: { project: Project; sizes?: string }) {
  return (
    <div className="visual">
      <Media
        src={project.image}
        alt={project.image ? project.title : `Placeholder artwork for ${project.title}`}
        palette={project.palette}
        sizes={sizes}
      />
      {project.image ? null : (
        <span className="visual__index" aria-hidden="true">
          {project.index}
        </span>
      )}
    </div>
  );
}
