import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { Mascot } from "@/components/mascot";
import { libraryBooks } from "@/lib/library-catalog";
import { LibraryBuyButton } from "@/components/library-buy-button";

export const metadata: Metadata = {
  title: "Libraries",
  description:
    "Practical books from Neatve on building with AI agents, shipping small software products, and running a startup as a small team.",
  alternates: {
    canonical: "/libraries",
  },
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/app", label: "Collection" },
  { href: "/libraries", label: "Libraries" },
  { href: "/contact", label: "Inquiries" },
];

export default function LibrariesPage() {
  const [featuredBook] = libraryBooks;

  return (
    <main className="brand-shell archive-page">
      <SiteHeader tag="Libraries" navLinks={navLinks} />

      <section className="legal-hero archive-hero">
        <div>
          <span className="eyebrow">Neatve libraries</span>
          <h1>Books on building real software with AI agents.</h1>
          <p className="lead">
            Neatve ships small commercial products. These books are the same
            thinking written down: practical, plain-language guides for
            people building a startup or a small tool with agents doing the
            heavy lifting, not just chatting.
          </p>
        </div>
        <article className="archive-feature-card">
          <span className="section-kicker">One of our most useful reads for 2026-2027</span>
          <h2>{featuredBook.title}</h2>
          <p>{featuredBook.description}</p>
          <div className="archive-meta-row">
            <span>{featuredBook.subtitle}</span>
            <span>{featuredBook.pages}</span>
            <span>{featuredBook.format}</span>
          </div>
          <div className="hero-actions">
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                fontWeight: 700,
                fontSize: "1.4rem",
                marginRight: "4px",
              }}
            >
              {featuredBook.priceLabel}
            </span>
            <LibraryBuyButton bookId={featuredBook.id} label="Buy the PDF" />
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
            One-time payment. Instant download link after checkout, plus a
            copy emailed to you.
          </p>
        </article>
      </section>

      <section className="section-block detail-grid">
        <article className="detail-card">
          <span className="section-kicker">Why this one</span>
          <h2>If you want to build with agents in 2026 and 2027, start here</h2>
          <p>
            Most AI-agent content is either too hyped or too abstract to
            actually act on. This book is neither: it follows one founder,
            step by step, from a blank page to a working business, and gives
            you the exact prompts to copy at every stage.
          </p>
        </article>
        <article className="detail-card">
          <span className="section-kicker">What&rsquo;s inside</span>
          <ul style={{ margin: 0, paddingLeft: "20px", display: "grid", gap: "8px" }}>
            {featuredBook.highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section-block">
        <div className="section-intro compact-section-intro">
          <span className="section-number">01</span>
          <span className="section-kicker">Table of contents</span>
          <h2>Five parts, twenty chapters, one 30-day plan</h2>
        </div>
        <div className="detail-grid">
          {featuredBook.chapters.map((chapter) => (
            <article className="detail-card" key={chapter}>
              <p style={{ margin: 0 }}>{chapter}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <Mascot size={56} />
        <p className="lead" style={{ margin: 0 }}>
          More books will land here as Neatve writes down what it learns
          building the rest of the product line.
        </p>
      </section>
    </main>
  );
}
