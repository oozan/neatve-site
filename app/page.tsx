import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { homeFeatured } from "@/lib/products";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const principles = [
  {
    title: "Restraint signals quality",
    body: "The first impression should feel composed, expensive, and trustworthy before a visitor studies features or pricing.",
  },
  {
    title: "Live products only",
    body: "Neatve is not a gallery of concepts. Each product leads toward a working commercial experience with a clear purpose behind it.",
  },
  {
    title: "One house, several revenue lines",
    body: "A disciplined brand language compounds across launches, so each new product inherits trust instead of rebuilding it from zero.",
  },
];

const motionFrames = [
  {
    label: "01 / Signal",
    title: "Attention lands",
    body: "A quiet brand surface makes the product feel serious before the visitor reads details.",
  },
  {
    label: "02 / Brief",
    title: "Value clarifies",
    body: "The page moves from atmosphere into a sharper commercial reason to keep going.",
  },
  {
    label: "03 / Product",
    title: "Intent transfers",
    body: "The visitor leaves the showroom and enters the live software with confidence.",
  },
];

export default function HomePage() {
  const navLinks = [
    { href: "#products", label: "Products" },
    { href: "#principles", label: "Method" },
    { href: "/app", label: "Collection" },
    { href: "/company", label: "Company" },
    { href: "/contact", label: "Inquiries" },
  ];

  return (
    <main className="brand-shell">
      <SiteHeader tag="Private software house" navLinks={navLinks} />

      <section className="hero-frame">
        <div className="hero-copy">
          <span className="eyebrow">Neatve curates revenue-minded software with a quieter kind of confidence.</span>
          <h1>
            Premium software presented with the same care as the product itself.
          </h1>
          <p className="lead">
            Neatve is a small digital house building sharp software for AI
            workflow, operational finance, and focused learning. Every product
            is written and designed to feel editorial, deliberate, and ready to
            earn trust before the live product ever asks for a decision.
          </p>

          <div className="hero-actions">
            <Link className="button button-primary" href="/app">
              View the collection
            </Link>
            <Link className="button button-secondary" href="/contact">
              Discuss a project
            </Link>
          </div>
        </div>

        <div className="hero-stage">
          <div className="stage-panel stage-large">
            <p className="panel-label">House map</p>
            <div className="route-line">
              <span>brand signal</span>
              <span>editorial brief</span>
              <span>live product</span>
            </div>
            <div className="route-grid">
              <div>
                <strong>PromptKick</strong>
                <span>Archive prompts, context, and repeatable AI systems inside the browser.</span>
              </div>
              <div>
                <strong>Content Catalyst</strong>
                <span>Operational finance software shaped around calmer invoice handling.</span>
              </div>
              <div>
                <strong>JuniorDev Lab</strong>
                <span>Structured growth for early-career builders who want a cleaner path in.</span>
              </div>
            </div>
          </div>

          <div className="stage-stack">
            <div className="stage-panel">
              <p className="panel-label">Identity discipline</p>
              <strong>One visual house. Multiple commercial surfaces.</strong>
              <span>A shared standard across products makes every launch feel connected, intentional, and easier to trust.</span>
            </div>
            <div className="stage-panel">
              <p className="panel-label">Conversion path</p>
              <strong>Discover, qualify, then step directly into live software.</strong>
              <span>Visitors meet the brand here, understand the collection, and move into the exact product domain when intent becomes real.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block motion-cinema" aria-label="Neatve motion sequence">
        <div className="cinema-reel" aria-hidden="true">
          <div className="cinema-frame frame-one">
            <span>Brand signal</span>
            <strong>Neatve</strong>
          </div>
          <div className="cinema-frame frame-two">
            <span>Commercial brief</span>
            <strong>Focused fit</strong>
          </div>
          <div className="cinema-frame frame-three">
            <span>Live handoff</span>
            <strong>Open product</strong>
          </div>
          <div className="cinema-scanline" />
          <div className="cinema-pulse pulse-one" />
          <div className="cinema-pulse pulse-two" />
        </div>

        <div className="cinema-copy">
          <span className="section-kicker">Short motion system</span>
          <h2>Every page should feel like a controlled product trailer.</h2>
          <div className="motion-frame-grid">
            {motionFrames.map((frame) => (
              <article key={frame.label} className="motion-frame-card">
                <span>{frame.label}</span>
                <strong>{frame.title}</strong>
                <p>{frame.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="section-block">
        <div className="section-head">
          <div>
            <span className="section-kicker">Selected products</span>
            <h2>Three live products with distinct commercial edges.</h2>
          </div>
          <Link className="button button-ghost" href="/app">
            View the full collection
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
            <span className="section-kicker">House principles</span>
            <h2>The site behaves like a luxury showroom because the products need that level of trust.</h2>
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
          <span className="section-kicker">Direct access</span>
          <h2>The fastest way to evaluate Neatve is to enter a live product.</h2>
          <p>
            Browse the collection here, then move straight into the live
            product environments when you want to test, install, or buy.
          </p>
        </div>
        <Link className="button button-primary" href="/app">
          Enter the collection
        </Link>
      </section>
    </main>
  );
}
