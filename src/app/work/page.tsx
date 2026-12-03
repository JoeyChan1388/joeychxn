import { ViewTransition } from "react";
import type { Metadata } from "next";
import { MagneticHeading } from "@/components/MagneticHeading";
import { WorkList } from "@/components/WorkList";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Recent projects.",
};

export default function WorkPage() {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main className="main">
        <section className="page-head container">
          <p className="eyebrow">A small look at recent projects</p>
          <MagneticHeading lines={["Recent projects"]} className="display" />
        </section>

        <section className="container work-section" aria-label="Projects">
          <WorkList projects={projects} />
        </section>
      </main>
    </ViewTransition>
  );
}
