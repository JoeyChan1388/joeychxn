import { ViewTransition } from "react";
import Link from "next/link";
import { Magnetic } from "@/components/Magnetic";
import { MagneticHeading } from "@/components/MagneticHeading";
import { Media } from "@/components/Media";
import { ParallaxFrame } from "@/components/ParallaxFrame";
import { ScrubText } from "@/components/ScrubText";
import { Services } from "@/components/Services";
// import { Testimonials } from "@/components/Testimonials";
import { WorkList } from "@/components/WorkList";
import { home } from "@/content/home";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

/**
 * Structured data (JSON-LD) for search engines: says this site belongs to one
 * person, and that the social profiles listed are the same person.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.owner,
      alternateName: site.name,
      description: site.description,
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.owner,
      alternateName: site.name,
      url: site.url,
      description: site.description,
      ...(home.about.image ? { image: `${site.url}${home.about.image}` } : {}),
      jobTitle: site.jobTitle,
      worksFor: { "@type": "Organization", name: site.employer.name, url: site.employer.url },
      sameAs: site.socials.map((social) => social.href),
    },
  ],
};

export default function Home() {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <section className="hero container">
          <MagneticHeading lines={home.hero.lines} className="display hero__heading" />
          <div className="hero__foot">
            <p className="hero__lede">{home.hero.lede}</p>
            <Magnetic>
              <Link href="/work" className="button">
                {home.hero.button}
              </Link>
            </Magnetic>
          </div>
        </section>

        <section className="about container">
          <div className="about__text">
            <p className="eyebrow">About</p>
            <ScrubText text={home.about.statement} className="statement" />
            <Link href="/about" className="text-link">
              {home.about.link} →
            </Link>
          </div>
          <ParallaxFrame className="about__frame">
            <Media
              src={home.about.image}
              alt={home.about.imageAlt}
              label="Portrait"
              sizes="(min-width: 992px) 40vw, 100vw"
            />
          </ParallaxFrame>
        </section>

        <section className="section container" aria-labelledby="home-work">
          <h2 id="home-work" className="section__label">
            {home.work.label}
          </h2>
          <WorkList projects={projects} />
          <div className="section__cta">
            <Magnetic>
              <Link href="/work" className="button">
                {home.work.button}
              </Link>
            </Magnetic>
          </div>
        </section>

        <section className="section container" aria-labelledby="home-services">
          <h2 id="home-services" className="section__label">
            {home.services.label}
          </h2>
          <Services />
        </section>

        {/* TODO: bring the testimonials back once there are LinkedIn recommendations
            to quote. Put the quotes in src/content/home.ts, then uncomment this
            section and the Testimonials import at the top of this file.
        <section className="section container" aria-labelledby="home-quotes">
          <h2 id="home-quotes" className="section__label">
            {home.testimonials.label}
          </h2>
          <Testimonials />
        </section>
        */}
      </main>
    </ViewTransition>
  );
}
