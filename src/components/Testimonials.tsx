"use client";

import { useEffect, useRef, useState } from "react";
import { home } from "@/content/home";

const QUOTES = home.testimonials.items;

const FADE_OUT_MS = 450; // matches the CSS transition on .quote

/** Sequential fade: the current quote fades out fully before the next fades in. */
export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const go = (direction: 1 | -1) => {
    if (!visible) return; // mid-change
    const next = (current + direction + QUOTES.length) % QUOTES.length;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setCurrent(next);
      return;
    }
    setVisible(false);
    timer.current = setTimeout(() => {
      setCurrent(next);
      setVisible(true);
    }, FADE_OUT_MS + 70);
  };

  return (
    <div className="quotes">
      <div className="quotes__stack" aria-live="polite">
        {QUOTES.map((item, i) => {
          const active = i === current;
          return (
            <figure
              key={i}
              className={`quote${active && visible ? " is-active" : ""}`}
              aria-hidden={!active}
            >
              <blockquote className="quote__text">“{item.quote}”</blockquote>
              <figcaption className="quote__by">
                <span>{item.name}</span>
                <span className="quote__company">{item.company}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className="quotes__nav">
        <button
          type="button"
          className="quotes__button"
          aria-label="Previous quote"
          onClick={() => go(-1)}
        >
          ←
        </button>
        <button
          type="button"
          className="quotes__button is-solid"
          aria-label="Next quote"
          onClick={() => go(1)}
        >
          →
        </button>
      </div>
    </div>
  );
}
