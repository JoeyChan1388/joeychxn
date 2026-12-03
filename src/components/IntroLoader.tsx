"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { site } from "@/content/site";
import { INTRO_SEEN_KEY } from "@/lib/intro";

gsap.registerPlugin(useGSAP);

/**
 * First-visit curtain: the wordmark rises, a counter runs to 100, then the
 * curtain lifts. The inline script in the root layout decides whether it plays
 * (html[data-intro="play"]) before the first paint, so there is no flash.
 */
export function IntroLoader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      if (html.dataset.intro !== "play") return;

      try {
        sessionStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {
        // Storage unavailable: the intro simply plays on every load.
      }

      const overlay = root.current!;
      const letters = gsap.utils.toArray<HTMLElement>(".loader__letter", overlay);
      const counter = overlay.querySelector<HTMLElement>(".loader__count")!;
      const progress = { value: 0 };

      gsap
        .timeline()
        .fromTo(
          letters,
          { y: 0, yPercent: 110 },
          { yPercent: 0, duration: 0.9, ease: "power4.out", stagger: 0.04 },
          0.15,
        )
        .to(
          progress,
          {
            value: 100,
            duration: 1.25,
            ease: "power2.inOut",
            onUpdate: () => {
              counter.textContent = String(Math.round(progress.value)).padStart(3, "0");
            },
          },
          0.15,
        )
        .to(
          letters,
          { yPercent: -110, duration: 0.55, ease: "power4.in", stagger: 0.03 },
          1.45,
        )
        .to(counter, { autoAlpha: 0, duration: 0.3 }, 1.45)
        .to(overlay, { yPercent: -100, duration: 1, ease: "power4.inOut" }, 2)
        .set(overlay, { display: "none" })
        // Flip the flag only after the hero reveal has finished, so its
        // CSS animation-delay does not change mid-flight.
        .call(() => void (html.dataset.intro = "done"), [], "+=1");
    },
    { scope: root },
  );

  return (
    <div ref={root} className="loader" aria-hidden="true">
      <p className="loader__mark">
        {[...`${site.name}.`].map((char, i) => (
          <span key={i} className="loader__letter">
            {char}
          </span>
        ))}
      </p>
      <span className="loader__count">000</span>
    </div>
  );
}
