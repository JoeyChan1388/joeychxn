import { ViewTransition } from "react";
import type { Metadata } from "next";
import { MagneticHeading } from "@/components/MagneticHeading";
import { Marquee } from "@/components/Marquee";
import { Media } from "@/components/Media";
import { ParallaxFrame } from "@/components/ParallaxFrame";
import { ScrubText } from "@/components/ScrubText";
import { about } from "@/content/about";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.owner}.`,
};

// Each photo drifts a different distance, so the row moves out of step.
const PHOTO_DRIFT = [4, 10, 7];

export default function AboutPage() {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main className="main">
        <section className="page-head container">
          <p className="eyebrow">{about.eyebrow}</p>
          <MagneticHeading lines={about.heading} className="display" />
        </section>

        <section className="bio container">
          {/* A small drift: see .bio__portrait in globals.css. */}
          <ParallaxFrame className="bio__portrait" amount={3}>
            <Media
              src={about.portrait.image}
              alt={about.portrait.alt}
              label="Portrait"
              sizes="(min-width: 992px) 40vw, 100vw"
              eager
            />
          </ParallaxFrame>
          <div className="bio__text">
            <ScrubText text={about.lead} className="statement" />
            {about.bio.map((paragraph, i) => (
              <p key={i} className="bio__paragraph">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="section container" aria-labelledby="about-facts">
          <h2 id="about-facts" className="section__label">
            {about.facts.label}
          </h2>
          <dl className="facts">
            {about.facts.items.map((fact) => (
              <div key={fact.term} className="facts__row">
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="section" aria-labelledby="about-interests">
          <div className="container">
            <h2 id="about-interests" className="section__label">
              {about.interests.label}
            </h2>
          </div>
          <Marquee items={about.interests.items} />
        </section>

        <section className="section container" aria-labelledby="about-photos">
          <h2 id="about-photos" className="section__label">
            {about.photos.label}
          </h2>
          <div className="photos">
            {about.photos.items.map((photo, i) => (
              <figure key={i} className="photos__item">
                <ParallaxFrame
                  className={photo.whole ? "photos__frame photos__frame--whole" : "photos__frame"}
                  amount={photo.whole ? 0 : PHOTO_DRIFT[i % PHOTO_DRIFT.length]}
                >
                  <Media
                    src={photo.image}
                    alt={photo.alt}
                    label={`Photo ${i + 1}`}
                    sizes="(min-width: 992px) 30vw, 100vw"
                  />
                </ParallaxFrame>
                <figcaption className="photos__caption">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section container" aria-labelledby="about-timeline">
          <h2 id="about-timeline" className="section__label">
            {about.timeline.label}
          </h2>
          <ol className="timeline">
            {about.timeline.items.map((entry, i) => (
              <li key={i} className="timeline__row">
                <span className="timeline__years">{entry.years}</span>
                <span className="timeline__role">{entry.role}</span>
                <span className="timeline__place">{entry.place}</span>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </ViewTransition>
  );
}
