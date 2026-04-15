import Image from "next/image";
import Link from "next/link";
import { homeFeatured } from "@/lib/products";

const principles = [
  {
    title: "Focused products",
    body: "Every Neatve product starts from a painful daily workflow and turns it into a cleaner loop that can actually be sold.",
  },
  {
    title: "Commercial by design",
    body: "The product mix is built around free entry points, sharper premium moments, and routes that make each product feel like a real offer.",
  },
  {
    title: "Small team velocity",
    body: "One brand, one visual system, and one product hub make it easier to launch repeatedly without every release feeling disconnected.",
  },
];

export default function HomePage() {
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
            <span className="brand-tag">Product company</span>
          </div>
        </Link>

        <nav className="topnav">
          <Link href="#products">Products</Link>
          <Link href="#principles">Why Neatve</Link>
          <Link href="/app">Open app hub</Link>
        </nav>
      </header>

      <section className="hero-frame">
        <div className="hero-copy">
          <span className="eyebrow">Neatve builds apps that feel commercial from the first screen.</span>
          <h1>
            One brand for products people can discover, understand, and pay for
            fast.
          </h1>
          <p className="lead">
            Neatve is the home for your launch surface: PromptKick for AI
            workflows, Content Catalyst for invoice operations, and JuniorDev
            Lab for developer growth. The site is structured so every product
            gets a clear route under <code>/app</code>.
          </p>

          <div className="hero-actions">
            <Link className="button button-primary" href="/app">
              Browse app hub
            </Link>
            <Link className="button button-secondary" href="#products">
              See featured products
            </Link>
          </div>
        </div>

        <div className="hero-stage">
          <div className="stage-panel stage-large">
            <p className="panel-label">Launch surface</p>
            <div className="route-line">
              <span>neatve.com</span>
              <span>/app</span>
              <span>/app/promptkick</span>
            </div>
            <div className="route-grid">
              <div>
                <strong>PromptKick</strong>
                <span>Capture and replay AI workflows</span>
              </div>
              <div>
                <strong>Content Catalyst</strong>
                <span>Move invoices through real approval flow</span>
              </div>
              <div>
                <strong>JuniorDev Lab</strong>
                <span>Sell structured learning not random content</span>
              </div>
            </div>
          </div>

          <div className="stage-stack">
            <div className="stage-panel">
              <p className="panel-label">Brand system</p>
              <strong>Neatve mark</strong>
              <span>One visual identity across website, extensions, apps, and launch profiles.</span>
            </div>
            <div className="stage-panel">
              <p className="panel-label">Commercial loop</p>
              <strong>Discover → route → convert</strong>
              <span>Traffic lands on one brand then hands off into product-specific app routes.</span>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="section-block">
        <div className="section-head">
          <div>
            <span className="section-kicker">Featured products</span>
            <h2>Three products. One brand shell.</h2>
          </div>
          <Link className="button button-ghost" href="/app">
            Open full app hub
          </Link>
        </div>

        <div className="product-grid">
          {homeFeatured.map((product) => (
            <article key={product.slug} className="product-card">
              <span
                className="product-signal"
                style={{ background: product.accent }}
                aria-hidden
              />
              <p className="product-meta">
                {product.category} <span>{product.status}</span>
              </p>
              <h3>{product.name}</h3>
              <p className="product-label">{product.label}</p>
              <p className="product-summary">{product.summary}</p>
              <ul className="chip-row">
                {product.metrics.map((metric) => (
                  <li key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </li>
                ))}
              </ul>
              <div className="card-actions">
                <Link className="button button-primary" href={product.route}>
                  Open {product.name}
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

      <section id="principles" className="section-block">
        <div className="section-head compact">
          <div>
            <span className="section-kicker">Why Neatve</span>
            <h2>A site that behaves like a product portfolio, not a static business card.</h2>
          </div>
        </div>

        <div className="principle-grid">
          {principles.map((principle) => (
            <article key={principle.title} className="principle-card">
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block cta-band">
        <div>
          <span className="section-kicker">Route architecture</span>
          <h2>Everything hands off through one app hub.</h2>
          <p>
            Homepage visitors can move into <code>/app</code> and then into
            product-specific routes like <code>/app/promptkick</code>,{' '}
            <code>/app/content-catalyst</code>, and{' '}
            <code>/app/junior-dev-lab</code>.
          </p>
        </div>
        <Link className="button button-primary" href="/app">
          Go to app hub
        </Link>
      </section>
    </main>
  );
}
