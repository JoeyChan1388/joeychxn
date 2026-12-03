"use client";

import { useEffect, useRef, type CSSProperties } from "react";

const SETTINGS = {
  radius: 190, // px around the pointer that affects letters
  moveX: 0.5,
  moveY: 0.7,
  stretch: 0.4,
  squash: 0.28,
  rotation: 0.12,
  falloff: 1.5,
};

type Props = {
  /** One entry per visual line. */
  lines: string[];
  as?: "h1" | "h2" | "p";
  className?: string;
};

/** A heading whose letters stretch toward the pointer as it passes over. */
export function MagneticHeading({ lines, as: Tag = "h1", className }: Props) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);

  useEffect(() => {
    const heading = ref.current;
    if (!heading) return;

    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const letters = [...heading.querySelectorAll<HTMLElement>(".letter")];
    let centers: { x: number; y: number }[] = [];
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    // Cache resting positions on enter, so transforms never feed back into them.
    const measure = () => {
      centers = letters.map((letter) => {
        const r = letter.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      });
    };

    const render = () => {
      frame = 0;
      if (!pointer) return;
      letters.forEach((letter, i) => {
        const c = centers[i];
        const dx = pointer!.x - c.x;
        const dy = pointer!.y - c.y;
        const distance = Math.hypot(dx, dy);
        if (distance >= SETTINGS.radius) {
          letter.style.transform = "";
          return;
        }
        const force = Math.pow(1 - distance / SETTINGS.radius, SETTINGS.falloff);
        const x = dx * force * SETTINGS.moveX;
        const y = dy * force * SETTINGS.moveY;
        const scaleX = 1 + force * SETTINGS.stretch;
        const scaleY = 1 - force * SETTINGS.squash;
        const rotate = dx * force * SETTINGS.rotation;
        letter.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg) scale(${scaleX}, ${scaleY})`;
      });
    };

    const reset = () => {
      pointer = null;
      cancelAnimationFrame(frame);
      frame = 0;
      letters.forEach((letter) => (letter.style.transform = ""));
    };

    const onEnter = () => {
      if (allowed.matches) measure();
    };
    const onMove = (e: PointerEvent) => {
      if (!allowed.matches || !centers.length) return;
      pointer = { x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(render);
    };

    heading.addEventListener("pointerenter", onEnter);
    heading.addEventListener("pointermove", onMove, { passive: true });
    heading.addEventListener("pointerleave", reset);
    window.addEventListener("resize", reset, { passive: true });
    return () => {
      heading.removeEventListener("pointerenter", onEnter);
      heading.removeEventListener("pointermove", onMove);
      heading.removeEventListener("pointerleave", reset);
      window.removeEventListener("resize", reset);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Tag ref={ref} className={`magnetic-heading${className ? ` ${className}` : ""}`}>
      {lines.map((line, l) => (
        <span
          key={l}
          className="line"
          style={{ "--i": l } as CSSProperties}
          aria-hidden="true"
        >
          {line.split(" ").map((word, w) => (
            <span key={w} className="word">
              {[...word].map((char, c) => (
                <span key={c} className="letter">
                  {char}
                </span>
              ))}
            </span>
          ))}
        </span>
      ))}
      {/* The readable text, for screen readers and other software. The letters
          above are split up for the animation, so they are hidden from both.
          (An aria-label would do this on a heading, but is not allowed on a <p>.)
          Kept last, so the lines stay first for the :nth-child rules in globals.css. */}
      <span className="sr-only">{lines.join(" ")}</span>
    </Tag>
  );
}
