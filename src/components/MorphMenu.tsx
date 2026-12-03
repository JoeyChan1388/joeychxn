"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { site } from "@/content/site";

/** A pill button that grows into the navigation panel. The motion is plain CSS. */
export function MorphMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div
        className={`overlay${open ? " is-active" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div className={`menu${open ? " is-open" : ""}`}>
        <button
          type="button"
          className="menu__trigger"
          aria-expanded={open}
          aria-controls="menu-links"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu__labels" aria-hidden="true">
            <span className="menu__label is-open-label">Menu</span>
            <span className="menu__label is-close-label">Close</span>
          </span>
          <span className="menu__plus" aria-hidden="true">
            +
          </span>
        </button>
        <nav id="menu-links" className="menu__links" inert={!open}>
          {site.nav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="menu__link"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {/* The footer is on every page, so this is a plain in-page link. */}
          <a href="#contact" className="menu__link" onClick={() => setOpen(false)}>
            Contact
          </a>
        </nav>
      </div>
    </>
  );
}
