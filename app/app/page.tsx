import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Collection",
  description:
    "Browse the Neatve product collection across AI workflow, operational finance, and modern learning.",
  alternates: {
    canonical: "/app",
  },
};

export default function AppHubPage() {
  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/app", label: "Collection" },
    { href: "/company", label: "Company" },
    { href: "/contact", label: "Inquiries" },
  ];

  return (
    <main className="brand-shell">
      <SiteHeader tag="Collection room" navLinks={navLinks} />

      <section className="hero-frame compact-hero">
        <div className="hero-copy">
          <span className="eyebrow">Curated product index</span>
          <h1>Choose the product that matches the work in front of you.</h1>
          <p className="lead">
            Each entry below is written like a concise commercial brief rather
            than a directory card. Read the promise, assess the fit, then step
            into the exact live product when you want the real surface.
          </p>
        </div>
      </section>

      <section className="section-block product-selector-film" aria-label="Animated product selector">
        <div className="selector-copy">
          <span className="section-kicker">Live product routing</span>
          <h2>Three doors, one operating rhythm.</h2>
          <p>
            The collection behaves like a short product selector: identify the
            work, read the brief, then move into the live environment.
          </p>
        </div>

        <div className="selector-stage" aria-hidden="true">
          <div className="selector-track">
            {products.map((product) => (
              <div key={product.slug} className="selector-chip">
                <span style={{ background: product.accent }} />
                <strong>{product.name}</strong>
              </div>
            ))}
            {products.map((product) => (
              <div key={`${product.slug}-loop`} className="selector-chip">
                <span style={{ background: product.accent }} />
                <strong>{product.name}</strong>
              </div>
            ))}
          </div>
          <div className="selector-lens">
            <span>Fit check</span>
            <strong>Brief → Live app</strong>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="product-grid">
          {products.map((product) => (
            <article key={product.slug} className="product-card">
              <span
                className="product-signal"
                style={{ background: product.accent }}
                aria-hidden
              />
              <p className="product-meta">
                {product.category} <span>{product.price}</span>
              </p>
              <h2 className="hub-card-title">{product.name}</h2>
              <p className="product-label">{product.label}</p>
              <p className="product-summary">{product.pitch}</p>

              <div className="availability-list">
                {product.availability.map((item) => (
                  <div key={item} className="availability-item">
                    {item}
                  </div>
                ))}
              </div>

              <div className="card-actions">
                <Link className="button button-primary" href={product.route}>
                  Read product brief
                </Link>
                <a
                  className="button button-secondary"
                  href={product.launch.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {product.launch.label}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
