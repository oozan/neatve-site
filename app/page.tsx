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
    body: "The product mix is built around clear launch offers, direct live domains, and premium moments that make each product feel ready to buy.",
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
          <span className="eyebrow">Neatve builds sellable software with direct launch paths.</span>
          <h1>
            One brand for products people can discover, trust, and open live in
            seconds.
          </h1>
          <p className="lead">
            Neatve is the launch surface for three commercial products: PromptKick for
            AI workflows, Content Catalyst for invoice operations, and JuniorDev Lab
            for developer growth. Each product has a dedicated route under <code>/app</code>
            and a clean handoff to its live domain.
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
              <span>www.neatve.com</span>
              <span>/app</span>
              <span>live handoff</span>
            </div>
            <div className="route-grid">
              <div>
                <strong>PromptKick</strong>
                <span>Store-led launch for premium AI workflow tooling</span>
              </div>
              <div>
                <strong>Content Catalyst</strong>
                <span>Live now at content.neatve.com</span>
              </div>
              <div>
                <strong>JuniorDev Lab</strong>
                <span>Live now at learn.neatve.com</span>
              </div>
            </div>
          </div>

          <div className="stage-stack">
            <div className="stage-panel">
              <p className="panel-label">Brand system</p>
              <strong>Neatve mark</strong>
              <span>One visual identity across the website, extension surfaces, and product launches.</span>
            </div>
            <div className="stage-panel">
              <p className="panel-label">Commercial loop</p>
              <strong>Discover -&gt; route -&gt; open live app</strong>
              <span>Traffic lands on one brand, explores the products, and then jumps directly into the live product domain.</span>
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
                  View {product.name}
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
            <h2>A portfolio site that behaves like a real product launch layer.</h2>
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
          <span className="section-kicker">Live product map</span>
          <h2>Every route ends in a real product domain.</h2>
          <p>
            Explore the products on <code>/app</code>, then launch directly into
            <code> content.neatve.com </code>
            or
            <code> learn.neatve.com </code>
            when you are ready to use the live apps.
          </p>
        </div>
        <Link className="button button-primary" href="/app">
          Go to app hub
        </Link>
      </section>
    </main>
  );
}
