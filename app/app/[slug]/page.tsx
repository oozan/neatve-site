import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { getProductBySlug, products } from "@/lib/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product not found | Neatve",
    };
  }

  return {
    title: `${product.name} | Neatve`,
    description: product.summary,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/app", label: "Portfolio" },
    { href: "/contact", label: "Inquiries" },
  ];

  return (
    <main className="brand-shell">
      <SiteHeader tag={product.name} navLinks={navLinks} />

      <section className="product-hero">
        <div className="product-hero-copy">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="product-hero-label">{product.label}</p>
          <p className="lead">{product.pitch}</p>

          <div className="hero-actions">
            <a
              className="button button-primary"
              href={product.launch.href}
              target="_blank"
              rel="noreferrer"
            >
              {product.launch.label}
            </a>
            <Link className="button button-secondary" href="/app">
              Return to collection
            </Link>
          </div>

          <p className="launch-note">{product.launch.note}</p>
        </div>

        <aside className="product-sidecard">
          <p className="panel-label">Route signature</p>
          <code>{product.route}</code>
          <div className="sidecard-block">
            <strong>Best fit</strong>
            <span>{product.audience}</span>
          </div>
          <div className="sidecard-block">
            <strong>Monetisation</strong>
            <span>{product.price}</span>
          </div>
          <div className="sidecard-block">
            <strong>Release state</strong>
            <span>{product.status}</span>
          </div>
        </aside>
      </section>

      <section className="section-block detail-grid">
        <article className="detail-card">
          <span className="section-kicker">Offer</span>
          <h2>What this product is meant to make easier to buy into</h2>
          <p>{product.summary}</p>

          <div className="metric-grid">
            {product.metrics.map((metric) => (
              <div key={metric.label} className="metric-card">
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
              </div>
            ))}
          </div>
        </article>

        <article className="detail-card">
          <span className="section-kicker">Availability</span>
          <h2>Where the product stands today</h2>
          <div className="availability-list">
            {product.availability.map((item) => (
              <div key={item} className="availability-item">
                {item}
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="section-block detail-grid">
        <article className="detail-card">
          <span className="section-kicker">Highlights</span>
          <h2>Why the product deserves a closer look</h2>
          <ul className="detail-list">
            {product.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </article>

        <article className="detail-card">
          <span className="section-kicker">Foundation</span>
          <h2>The build stack underneath the experience</h2>
          <ul className="stack-list">
            {product.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section-block detail-grid">
        <article className="detail-card">
          <span className="section-kicker">Live entry</span>
          <h2>Where the live experience begins</h2>
          <div className="command-block">
            <span>Primary destination</span>
            <code>{product.launch.href}</code>
          </div>
          <div className="command-block">
            <span>Neatve portfolio route</span>
            <code>{product.route}</code>
          </div>
          <p className="launch-note">{product.launch.note}</p>
        </article>

        <article className="detail-card">
          <span className="section-kicker">Entry points</span>
          <h2>Navigation and handoff routes</h2>
          <div className="link-stack">
            {product.links.map((link) =>
              link.pending ? (
                <div key={link.label} className="pending-link">
                  <strong>{link.label}</strong>
                  <span>Pending store or deployment handoff</span>
                </div>
              ) : link.external ? (
                <a
                  key={link.label}
                  className="route-link"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <strong>{link.label}</strong>
                  <span>{link.href}</span>
                </a>
              ) : (
                <Link key={link.label} className="route-link" href={link.href}>
                  <strong>{link.label}</strong>
                  <span>{link.href}</span>
                </Link>
              ),
            )}
          </div>
        </article>
      </section>
    </main>
  );
}
