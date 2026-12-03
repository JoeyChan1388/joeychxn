"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { Project } from "@/content/projects";
import { ProjectVisual } from "./ProjectVisual";

gsap.registerPlugin(useGSAP);

const OFFSET = 100; // slide distance of a visual, in % of its own height
const DURATION = 0.5;
const EASE = "power2.inOut";

/**
 * The project list plus the preview box that trails the pointer.
 * Every visual lives stacked inside the follower; hovering a row slides its
 * visual in from below (moving down the list) or above (moving up).
 */
export function WorkList({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(hover: hover) and (pointer: fine) and (min-width: 992px) and (prefers-reduced-motion: no-preference)",
        () => {
          const scope = root.current!;
          const list = scope.querySelector<HTMLElement>("[data-list]")!;
          const follower = scope.querySelector<HTMLElement>("[data-follower]")!;
          const items = gsap.utils.toArray<HTMLElement>("[data-item]", scope);
          const visuals = gsap.utils.toArray<HTMLElement>("[data-visual]", scope);

          let prevIndex: number | null = null;
          let firstEntry = true;

          gsap.set(follower, { xPercent: -50, yPercent: -50 });
          gsap.set(visuals, { yPercent: OFFSET });

          const xTo = gsap.quickTo(follower, "x", { duration: 0.6, ease: "power3" });
          const yTo = gsap.quickTo(follower, "y", { duration: 0.6, ease: "power3" });
          const onMove = (e: PointerEvent) => {
            xTo(e.clientX);
            yTo(e.clientY);
          };

          const isShowing = (el: HTMLElement) =>
            Math.abs(Number(gsap.getProperty(el, "yPercent"))) < OFFSET;

          const enter = (index: number) => {
            const forward = prevIndex === null || index > prevIndex;
            prevIndex = index;

            visuals.forEach((el, i) => {
              if (i !== index && isShowing(el)) {
                gsap.to(el, {
                  yPercent: forward ? -OFFSET : OFFSET,
                  duration: DURATION,
                  ease: EASE,
                  overwrite: true,
                });
              }
            });

            const visual = visuals[index];
            if (firstEntry) {
              // The box itself scales in, so the first visual is simply there.
              firstEntry = false;
              gsap.set(visual, { yPercent: 0, overwrite: true });
            } else {
              gsap.fromTo(
                visual,
                { yPercent: forward ? OFFSET : -OFFSET },
                { yPercent: 0, duration: DURATION, ease: EASE, overwrite: true },
              );
            }
          };

          const leave = (index: number) => {
            gsap.to(visuals[index], {
              yPercent: -OFFSET,
              duration: DURATION,
              ease: EASE,
              overwrite: true,
            });
          };

          const leaveList = () => {
            firstEntry = true;
            prevIndex = null;
          };

          const handlers = items.map((item, index) => {
            const onEnter = () => enter(index);
            const onLeave = () => leave(index);
            item.addEventListener("mouseenter", onEnter);
            item.addEventListener("mouseleave", onLeave);
            return { item, onEnter, onLeave };
          });
          window.addEventListener("pointermove", onMove, { passive: true });
          list.addEventListener("mouseleave", leaveList);

          return () => {
            handlers.forEach(({ item, onEnter, onLeave }) => {
              item.removeEventListener("mouseenter", onEnter);
              item.removeEventListener("mouseleave", onLeave);
            });
            window.removeEventListener("pointermove", onMove);
            list.removeEventListener("mouseleave", leaveList);
          };
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="work">
      <ul className="list" data-list>
        {projects.map((project, i) => (
          <li key={project.slug} className="item" data-item>
            <Link
              href={`/work/${project.slug}`}
              className={`item__link${i % 2 ? " is-flipped" : ""}`}
            >
              <span className="item__index" aria-hidden="true">
                {project.index}
              </span>
              <span className="item__title">{project.title}</span>
              <span className="item__meta">
                {project.kind} · {project.year}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="follower" data-follower aria-hidden="true">
        <div className="follower__inner">
          {projects.map((project) => (
            <div key={project.slug} className="follower__visual" data-visual>
              <ProjectVisual project={project} sizes="22vw" />
            </div>
          ))}
        </div>
        <span className="follower__label">View project</span>
      </div>
    </div>
  );
}
