"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = {
  children: ReactNode;
  className?: string;
  /** How far the content drifts, in % of its own height. Keep it at 10 or less. */
  amount?: number;
};

/**
 * A clipped frame whose content drifts as the page scrolls (parallax).
 * Scrubbed by ScrollTrigger from the moment the frame enters the viewport
 * until it leaves. Give the frame a size, e.g. an aspect-ratio, via className.
 */
export function ParallaxFrame({ children, className, amount = 10 }: Props) {
  const frame = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 992px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".parallax__inner",
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: {
              trigger: frame.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: frame, dependencies: [amount] },
  );

  return (
    <div ref={frame} className={`parallax${className ? ` ${className}` : ""}`}>
      <div className="parallax__inner">{children}</div>
    </div>
  );
}
