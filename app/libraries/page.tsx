import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { Mascot } from "@/components/mascot";
import { getFeaturedLibraryBook, libraryBooks, type LibraryBook } from "@/lib/library-catalog";
import { LibraryBuyButton } from "@/components/library-buy-button";

export const metadata: Metadata = {
  title: "Libraries",
  description:
    "Practical books from Neatve on using AI for real work: building a startup with AI agents, the little-known Claude and ChatGPT prompts that help you make (and save) money, and a free guide to the future of AI and agents.",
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

function BookAction({ book, withPrice }: { book: LibraryBook; withPrice?: boolean }) {
  if (book.freeDownloadPath) {
    return (
      <a className="button button-primary" href={book.freeDownloadPath} download={book.filename}>
        Download the free PDF
      </a>
    );
  }
  return (
    <LibraryBuyButton
      bookId={book.id}
      label={withPrice ? `Buy the PDF, ${book.priceLabel}` : "Buy the PDF"}
    />
  );
}

function BookCard({ book, kicker }: { book: LibraryBook; kicker?: string }) {
  return (
    <article className="archive-feature-card">
      {kicker || book.badge ? (
        <span className="section-kicker">{kicker ?? book.badge}</span>
      ) : null}
      <h2>{book.title}</h2>
      <p>{book.description}</p>
      <div className="archive-meta-row">
        <span>{book.subtitle}</span>
        <span>{book.pages}</span>
        <span>{book.format}</span>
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
          {book.priceLabel}
        </span>
        <BookAction book={book} />
        <a className="button button-secondary" href={`#${book.id}`}>
          What&rsquo;s inside
        </a>
      </div>
      <p style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
        {book.freeDownloadPath
          ? "Free. No checkout, no sign-up, no email needed."
          : "One-time payment. Instant download link after checkout, plus a copy emailed to you."}
      </p>
    </article>
  );
}

export default function LibrariesPage() {
  const featuredBook = getFeaturedLibraryBook();
  const shelf = libraryBooks.filter((book) => book.id !== featuredBook.id);

  return (
    <main className="brand-shell archive-page">
      <SiteHeader tag="Libraries" navLinks={navLinks} />

      <section className="legal-hero archive-hero">
        <div>
          <span className="eyebrow">Neatve libraries</span>
          <h1>Practical books on getting real work out of AI.</h1>
          <p className="lead">
            Neatve ships small commercial products. These books are the same
            thinking written down: plain-language guides for people who want
            AI to do real work, from building a startup with agents to making
            (and saving) money with better prompts.
          </p>
        </div>
        <BookCard
          book={featuredBook}
          kicker={featuredBook.badge ? `${featuredBook.badge} in the library` : undefined}
        />
      </section>

      {shelf.length > 0 ? (
        <section className="section-block">
          <div className="section-intro compact-section-intro">
            <span className="section-kicker">More in the library</span>
          </div>
          <div className="detail-grid">
            {shelf.map((book) => (
              <BookCard book={book} key={book.id} />
            ))}
          </div>
        </section>
      ) : null}

      {libraryBooks.map((book, index) => (
        <section className="section-block" id={book.id} key={book.id}>
          <div className="section-intro compact-section-intro">
            <span className="section-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="section-kicker">{book.shortTitle}</span>
            <h2>{book.contentsTitle}</h2>
          </div>
          <div className="detail-grid">
            <article className="detail-card">
              <span className="section-kicker">{book.pitch.kicker}</span>
              <h2>{book.pitch.title}</h2>
              <p>{book.pitch.body}</p>
            </article>
            <article className="detail-card">
              <span className="section-kicker">What&rsquo;s inside</span>
              <ul style={{ margin: 0, paddingLeft: "20px", display: "grid", gap: "8px" }}>
                {book.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
            {book.chapters.map((chapter) => (
              <article className="detail-card" key={chapter}>
                <p style={{ margin: 0 }}>{chapter}</p>
              </article>
            ))}
          </div>
          <div className="hero-actions" style={{ marginTop: "18px" }}>
            <BookAction book={book} withPrice />
          </div>
        </section>
      ))}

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
