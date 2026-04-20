import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";

export default function AppHubPage() {
  return (
    <main className="brand-shell">
      <header className="topbar">
        <Link href="/" className="brand-lockup">
          <Image
            src="/brand/neatve-mark.png"
            alt="Neatve"
            width={42}
            height={42}
            className="brand-mark"
          />
          <div>
            <span className="brand-name">Neatve</span>
            <span className="brand-tag">App hub</span>
          </div>
        </Link>

        <nav className="topnav">
          <Link href="/">Home</Link>
          <Link href="/app">All apps</Link>
        </nav>
      </header>

      <section className="hero-frame compact-hero">
        <div className="hero-copy">
          <span className="eyebrow">/app route</span>
          <h1>One hub for launch pages and live app handoffs.</h1>
          <p className="lead">
            Browse the product positioning here, then jump directly into the live
            product domain when you are ready to use the app. Content Catalyst and
            JuniorDev Lab now open on their exact Neatve subdomains.
          </p>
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
                  View launch page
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
