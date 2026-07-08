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
    title: product.name,
    description: product.summary,
    alternates: {
      canonical: product.route,
    },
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
    { href: "/app", label: "Collection" },
    { href: "/company", label: "Company" },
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
          <p className="panel-label">Product profile</p>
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

      <section className="section-block product-motion-brief" aria-label={`${product.name} motion brief`}>
        <div className="product-motion-visual" aria-hidden="true">
          <div className="motion-node node-a" style={{ background: product.accent }} />
          <div className="motion-node node-b" />
          <div className="motion-node node-c" />
          <div className="motion-route route-a" />
          <div className="motion-route route-b" />
          <div className="motion-card card-a">
            <span>Audience</span>
            <strong>{product.category}</strong>
          </div>
          <div className="motion-card card-b">
            <span>Promise</span>
            <strong>{product.metrics[0]?.value}</strong>
          </div>
          <div className="motion-card card-c">
            <span>Action</span>
            <strong>{product.launch.label}</strong>
          </div>
        </div>

        <div className="product-motion-copy">
          <span className="section-kicker">Motion brief</span>
          <h2>{product.name} moves from context to action without clutter.</h2>
          <p>
            The visual rhythm mirrors the product story: understand the fit,
            trust the offer, and continue into the live experience only when the
            next step feels obvious.
          </p>
        </div>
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
          <span className="section-kicker">Experience</span>
          <h2>What the product is designed to feel like</h2>
          <ul className="stack-list">
            {product.experience.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section-block detail-grid">
        <article className="detail-card">
          <span className="section-kicker">Access</span>
          <h2>Step into the product when the fit is clear</h2>
          <p>
            Each product brief keeps the promise focused here, then opens the
            live product surface when you are ready to evaluate the real
            experience.
          </p>
          <p className="launch-note">{product.launch.note}</p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href={product.launch.href}
              target="_blank"
              rel="noreferrer"
            >
              {product.launch.label}
            </a>
          </div>
        </article>

        <article className="detail-card">
          <span className="section-kicker">Next steps</span>
          <h2>Choose the path that matches your intent</h2>
          <div className="link-stack">
            {product.links.map((link) =>
              link.pending ? (
                <div key={link.label} className="pending-link">
                  <strong>{link.label}</strong>
                  <span>Planned for a later rollout</span>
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
                  <span>Open the live product experience</span>
                </a>
              ) : (
                <Link key={link.label} className="route-link" href={link.href}>
                  <strong>{link.label}</strong>
                  <span>Stay inside the Neatve collection</span>
                </Link>
              ),
            )}
          </div>
        </article>
      </section>
    </main>
  );
}
