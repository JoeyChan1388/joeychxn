"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const RADIUS = 40; // px beyond the element's edge where the pull starts
const STRENGTH = 22; // max displacement in px

/** Wraps its child so it leans toward the pointer and springs back on release. */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        let pulled = false;

        const onMove = (e: PointerEvent) => {
          // Measure the resting box: subtract the current magnetic offset.
          const rect = el.getBoundingClientRect();
          const ox = Number(gsap.getProperty(el, "x"));
          const oy = Number(gsap.getProperty(el, "y"));
          const left = rect.left - ox;
          const top = rect.top - oy;
          const right = left + rect.width;
          const bottom = top + rect.height;

          const edgeX = Math.max(left - e.clientX, 0, e.clientX - right);
          const edgeY = Math.max(top - e.clientY, 0, e.clientY - bottom);
          const distance = Math.hypot(edgeX, edgeY);

          if (distance < RADIUS) {
            pulled = true;
            const t = 1 - distance / RADIUS;
            const influence = t * t * (3 - 2 * t); // smoothstep
            const dx = (e.clientX - (left + right) / 2) / (rect.width / 2);
            const dy = (e.clientY - (top + bottom) / 2) / (rect.height / 2);
            gsap.to(el, {
              x: gsap.utils.clamp(-STRENGTH, STRENGTH, dx * STRENGTH * influence),
              y: gsap.utils.clamp(-STRENGTH, STRENGTH, dy * STRENGTH * influence),
              duration: 0.4,
              ease: "power3.out",
              overwrite: "auto",
            });
          } else if (pulled) {
            pulled = false;
            gsap.to(el, {
              x: 0,
              y: 0,
              duration: 1,
              ease: "elastic.out(1, 0.35)",
              overwrite: "auto",
            });
          }
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      },
    );

    return () => mm.revert();
  });

  return (
    <span ref={ref} className="magnetic">
      {children}
    </span>
  );
}
