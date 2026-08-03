import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Collection",
  description:
    "Browse the Neatve product collection across AI workflow, operational finance, modern learning, and building operations.",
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
          <div className="hero-actions">
            <Link className="button button-primary" href="#collection">
              Browse products
            </Link>
            <Link className="button button-secondary" href="/company">
              About Neatve
            </Link>
          </div>
        </div>
        <div className="hub-preview">
          <span className="section-number">4</span>
          <strong>Focused product routes</strong>
          <p>AI workflow, finance, learning, and building operations.</p>
        </div>
      </section>

      <section id="collection" className="section-block">
        <div className="section-head">
          <div>
            <span className="section-number">01</span>
            <span className="section-kicker">Product collection</span>
            <h2>Every card explains the fit before the handoff.</h2>
          </div>
        </div>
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
                {product.route === product.launch.href ? (
                  <Link className="button button-primary" href={product.route}>
                    {product.launch.label}
                  </Link>
                ) : (
                  <>
                    <Link className="button button-primary" href={product.route}>
                      Read product brief
                    </Link>
                    <a className="button button-secondary" href={product.launch.href} target="_blank" rel="noreferrer">
                      {product.launch.label}
                    </a>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
