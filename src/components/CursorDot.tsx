"use client";

import { useEffect, useRef } from "react";

const OFFSET = 20; // px the dot sits away from the pointer
const SPEED = 0.1; // lerp factor: lower = lazier trail

/** A small dot that trails the pointer with a lerp in requestAnimationFrame. */
export function CursorDot() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = ref.current;
    if (!dot) return;

    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );

    let mouseX = 0;
    let mouseY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    let active = false;

    const place = () => {
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const tick = () => {
      x += (mouseX - x) * SPEED;
      y += (mouseY - y) * SPEED;
      place();
      const settled = Math.abs(mouseX - x) < 0.1 && Math.abs(mouseY - y) < 0.1;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const hide = () => {
      active = false;
      dot.style.opacity = "0";
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (!allowed.matches || e.pointerType === "touch") return;
      mouseX = e.clientX + OFFSET;
      mouseY = e.clientY + OFFSET;
      if (!active) {
        // First sighting: jump to the pointer so the dot does not fly in from 0,0.
        x = mouseX;
        y = mouseY;
        place();
        active = true;
      }
      dot.style.opacity = "1";
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) hide();
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    allowed.addEventListener("change", hide);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
      allowed.removeEventListener("change", hide);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className="cursor" aria-hidden="true" />;
}
