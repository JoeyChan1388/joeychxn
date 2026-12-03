"use client";

import { useState } from "react";
import { home } from "@/content/home";

/**
 * Three panels; the active one takes half the row. React holds which panel is
 * active, and CSS animates grid-template-columns between the states.
 */
export function Services() {
  const [active, setActive] = useState(0);

  return (
    <div className="panels" data-active={active}>
      {home.services.items.map((service, i) => (
        <article
          key={service.title}
          className={`panel${i === active ? " is-active" : ""}`}
          tabIndex={0}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setActive(i);
          }}
          onClick={() => setActive(i)}
          onFocus={() => setActive(i)}
        >
          <span className="panel__number">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="panel__title">{service.title}</h3>
          <p className="panel__body">{service.body}</p>
        </article>
      ))}
    </div>
  );
}
