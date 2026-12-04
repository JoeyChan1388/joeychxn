import Link from "next/link";
import { site } from "@/content/site";
import { Magnetic } from "./Magnetic";
import { MagneticHeading } from "./MagneticHeading";

/** Shared footer: call to action, link columns, oversized wordmark, legal row. */
export function SiteFooter() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__cta">
          <h2 className="footer__title">{site.footer.title}</h2>
          <p className="footer__lede">{site.footer.lede}</p>
          <div className="footer__actions">
            <Magnetic>
              <a className="button" href={`mailto:${site.email}`}>
                {site.footer.button}
              </a>
            </Magnetic>
            <a className="footer__email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            {/* `download` saves the file instead of opening it in the browser. */}
            <a className="footer__resume" href={site.resume.href} download>
              {site.resume.label} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="footer__cols">
          <nav className="footer__col" aria-label="Site">
            <h3 className="footer__heading">Site</h3>
            {site.nav.map((page) => (
              <Link key={page.href} href={page.href} className="footer__link">
                {page.label}
              </Link>
            ))}
          </nav>
          <nav className="footer__col" aria-label="Socials">
            <h3 className="footer__heading">Socials</h3>
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="footer__link"
                target="_blank"
                rel="noreferrer"
              >
                {social.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__mark-wrap">
          <MagneticHeading as="p" lines={[`${site.name}.`]} className="footer__mark" />
        </div>

        <div className="footer__legal">
          <span>
            © {site.year} {site.owner}. All rights reserved.
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
