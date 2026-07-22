import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { archiveDocuments } from "@/lib/archive";

export const metadata: Metadata = {
  title: "Archive",
  description: "A compact Neatve archive of useful references for product, data, and agentic workflow thinking.",
  alternates: {
    canonical: "/archive",
  },
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/app", label: "Collection" },
  { href: "/dev", label: "Developer Guide" },
  { href: "/archive", label: "Archive" },
  { href: "/contact", label: "Inquiries" },
];

const [featuredDocument] = archiveDocuments;

export default function ArchivePage() {
  return (
    <main className="brand-shell archive-page">
      <SiteHeader tag="Archive" navLinks={navLinks} />

      <section className="legal-hero archive-hero">
        <div>
          <span className="eyebrow">Neatve archive</span>
          <h1>Useful references for product, data, and agentic work.</h1>
          <p className="lead">
            A small reading shelf for people who want context before building.
            Start with the data report below, then use it as background for
            product strategy, automation, and future workflow design.
          </p>
        </div>
        <article className="archive-feature-card">
          <span className="section-kicker">Featured PDF</span>
          <h2>{featuredDocument.title}</h2>
          <p>{featuredDocument.description}</p>
          <div className="archive-meta-row">
            <span>{featuredDocument.source}</span>
            <span>{featuredDocument.year}</span>
            <span>{featuredDocument.pages}</span>
            <span>{featuredDocument.size}</span>
          </div>
          <div className="hero-actions">
            <Link className="button button-primary" href={featuredDocument.href} target="_blank">
              Open PDF
            </Link>
            <a className="button button-secondary" href={featuredDocument.href} download>
              Download
            </a>
          </div>
        </article>
      </section>

      <section className="section-block archive-reader-section">
        <div className="section-intro compact-section-intro">
          <span className="section-number">01</span>
          <span className="section-kicker">Read inside Neatve</span>
          <h2>{featuredDocument.title}</h2>
          <p>{featuredDocument.description}</p>
        </div>
        <div className="archive-reader-frame">
          <object
            aria-label={`${featuredDocument.title} PDF reader`}
            data={featuredDocument.href}
            type="application/pdf"
          >
            <p>
              Your browser can open the archive PDF here:
              {" "}
              <Link href={featuredDocument.href} target="_blank">
                {featuredDocument.title}
              </Link>
            </p>
          </object>
        </div>
      </section>
    </main>
  );
}
