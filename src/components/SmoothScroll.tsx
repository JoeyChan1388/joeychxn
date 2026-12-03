"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

/** Lenis smooth scrolling. Off when the visitor prefers reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    const sync = () => {
      if (!reduced.matches && !lenis) {
        lenis = new Lenis({
          duration: 0.8, // seconds each wheel tick takes to settle; lower = snappier
          smoothWheel: true,
          autoRaf: true,
          anchors: true, // smooth-scroll in-page links such as #contact
        });
        // Keep scroll-scrubbed GSAP animations in step with Lenis.
        lenis.on("scroll", ScrollTrigger.update);
      } else if (reduced.matches && lenis) {
        lenis.destroy();
        lenis = null;
      }
    };

    sync();
    reduced.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      lenis?.destroy();
    };
  }, []);

  return null;
}
