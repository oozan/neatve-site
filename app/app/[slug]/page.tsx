import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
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
            <span className="brand-tag">{product.name}</span>
          </div>
        </Link>

        <nav className="topnav">
          <Link href="/">Home</Link>
          <Link href="/app">App hub</Link>
        </nav>
      </header>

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
              Back to app hub
            </Link>
          </div>

          <p className="launch-note">{product.launch.note}</p>
        </div>

        <aside className="product-sidecard">
          <p className="panel-label">Route</p>
          <code>{product.route}</code>
          <div className="sidecard-block">
            <strong>Audience</strong>
            <span>{product.audience}</span>
          </div>
          <div className="sidecard-block">
            <strong>Commercial model</strong>
            <span>{product.price}</span>
          </div>
          <div className="sidecard-block">
            <strong>Status</strong>
            <span>{product.status}</span>
          </div>
        </aside>
      </section>

      <section className="section-block detail-grid">
        <article className="detail-card">
          <span className="section-kicker">What it sells</span>
          <h2>Commercial positioning</h2>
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
          <h2>Current surface</h2>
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
          <h2>What makes it worth clicking</h2>
          <ul className="detail-list">
            {product.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </article>

        <article className="detail-card">
          <span className="section-kicker">Stack</span>
          <h2>Build foundation</h2>
          <ul className="stack-list">
            {product.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section-block detail-grid">
        <article className="detail-card">
          <span className="section-kicker">Local run</span>
          <h2>How to open it from your machine</h2>
          <div className="command-block">
            <span>Folder</span>
            <code>{product.localRun.folder}</code>
          </div>
          <div className="command-block">
            <span>Install</span>
            <code>{product.localRun.install}</code>
          </div>
          <div className="command-block">
            <span>Run</span>
            <code>{product.localRun.dev}</code>
          </div>
          <p className="launch-note">{product.localRun.note}</p>
        </article>

        <article className="detail-card">
          <span className="section-kicker">Links</span>
          <h2>Route and handoff points</h2>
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
