import Link from "next/link";
import type { Metadata } from "next";
import { CountUpNumber } from "@/components/count-up-number";
import { SiteHeader } from "@/components/site-header";
import { homeFeatured } from "@/lib/products";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const featureCards = [
  {
    number: "01",
    title: "A curated product house, not a random app shelf",
    body: "Neatve presents each product with the same commercial clarity: what it does, who it serves, and where to enter the live experience.",
  },
  {
    number: "02",
    title: "Three active paths into useful software",
    body: "AI workflow, operational finance, and early-career learning all stay connected through one premium company layer.",
  },
  {
    number: "03",
    title: "Trust before transaction",
    body: "The site is designed to make the visitor feel oriented before any product asks them to test, install, subscribe, or buy.",
  },
  {
    number: "04",
    title: "Fast, direct product handoff",
    body: "Each route moves from brand context to a focused product brief, then into the real destination when intent becomes clear.",
  },
];

const benefitCards = [
  { value: 3, label: "Live product lines", text: "A focused portfolio instead of one crowded product." },
  { value: 0, label: "Concept-only pages", text: "Every featured product points toward a real software surface." },
  { value: 1, label: "Shared house standard", text: "One brand system compounds trust across launches." },
  { value: 24, suffix: "/7", label: "Self-guided access", text: "Visitors can explore, qualify, and enter products independently." },
];

const faqItems = [
  {
    question: "What is Neatve?",
    answer:
      "Neatve is a private software house building focused commercial products across AI workflow, finance operations, and modern learning.",
  },
  {
    question: "Are the products live?",
    answer:
      "Yes. The site is designed around live product destinations rather than a portfolio of concepts.",
  },
  {
    question: "How should visitors choose a product?",
    answer:
      "Start from the collection, read the brief that matches the problem, then open the live product when the fit is clear.",
  },
];

export default function HomePage() {
  const navLinks = [
    { href: "#features", label: "Features" },
    { href: "#products", label: "Products" },
    { href: "#benefits", label: "Benefits" },
    { href: "/company", label: "Company" },
    { href: "/contact", label: "Inquiries" },
  ];

  return (
    <main className="brand-shell">
      <SiteHeader tag="Private software house" navLinks={navLinks} />

      <section className="saas-hero">
        <div className="hero-copy">
          <span className="eyebrow">Welcome to Neatve</span>
          <h1>Focused software products with one calm company layer.</h1>
          <p className="lead">
            Neatve builds and presents sharp software for AI workflow,
            operational finance, and early-career learning. Each product gets a
            clear brief, a trustworthy surface, and a direct path into the live
            experience.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/app">
              Explore products
            </Link>
            <Link className="button button-secondary" href="/contact">
              Send inquiry
            </Link>
          </div>
        </div>

        <div className="dashboard-preview" aria-label="Neatve product overview">
          <div className="dashboard-topline">
            <span>Portfolio OS</span>
            <strong>Live collection</strong>
          </div>
          <div className="dashboard-graph">
            <span className="graph-bar bar-one" />
            <span className="graph-bar bar-two" />
            <span className="graph-bar bar-three" />
            <span className="graph-bar bar-four" />
          </div>
          <div className="dashboard-cards">
            {homeFeatured.map((product) => (
              <Link key={product.slug} href={product.route} className="dashboard-card">
                <span style={{ background: product.accent }} />
                <strong>{product.name}</strong>
                <small>{product.category}</small>
              </Link>
            ))}
          </div>
          <div className="rating-strip">
            <strong>Premium software house</strong>
            <span>Clear briefs · Live handoffs · Commercial focus</span>
          </div>
        </div>
      </section>

      <section className="logo-strip" aria-label="Neatve product categories">
        {["AI Workflow", "Finance Operations", "Modern Learning", "Product Launch", "Commercial Clarity"].map((item) => (
          <span key={item}>{item}</span>
        ))}
      </section>

      <section className="section-block video-showcase" aria-label="Animated Neatve product flow">
        <div className="section-intro">
          <span className="section-number">00</span>
          <span className="section-kicker">Live motion preview</span>
          <h2>Short product-story animations without slowing the site down.</h2>
          <p>
            These lightweight motion panels behave like short videos: they show
            how Neatve moves visitors from brand confidence to product clarity
            and then into a live destination.
          </p>
        </div>

        <div className="video-panel-grid">
          <article className="video-card video-card-large" aria-label="Animated product handoff preview">
            <div className="video-topbar">
              <span />
              <span />
              <span />
            </div>
            <div className="video-stage">
              <div className="video-product product-a">Brand signal</div>
              <div className="video-product product-b">Product brief</div>
              <div className="video-product product-c">Live app</div>
              <div className="video-path path-a" />
              <div className="video-path path-b" />
              <div className="video-playhead" />
            </div>
            <p>Visitor journey: trust → fit → product access.</p>
          </article>

          <article className="video-card">
            <div className="mini-dashboard">
              <span className="mini-line line-one" />
              <span className="mini-line line-two" />
              <span className="mini-line line-three" />
              <span className="mini-dot dot-one" />
              <span className="mini-dot dot-two" />
            </div>
            <h3>Briefs stay readable</h3>
            <p>Small animated signals guide attention without overwhelming the page.</p>
          </article>

          <article className="video-card">
            <div className="mini-orbit">
              <span />
              <span />
              <span />
            </div>
            <h3>Products feel connected</h3>
            <p>The portfolio has movement, but every route still feels calm and deliberate.</p>
          </article>
        </div>
      </section>

      <section id="features" className="section-block split-section">
        <div className="section-intro">
          <span className="section-number">01</span>
          <span className="section-kicker">Features</span>
          <h2>Everything feels organized before the visitor ever leaves Neatve.</h2>
          <p>
            The company site works like a central product command layer: simple
            enough to understand quickly, polished enough to trust, and direct
            enough to move visitors into action.
          </p>
        </div>
        <div className="feature-grid">
          {featureCards.map((card) => (
            <article key={card.title} className="feature-card">
              <span>{card.number}</span>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="benefits" className="section-block benefits-section">
        <div className="section-head">
          <div>
            <span className="section-number">02</span>
            <span className="section-kicker">Benefits</span>
            <h2>Why the Neatve layer matters.</h2>
          </div>
          <Link className="button button-ghost" href="/company">
            Read company profile
          </Link>
        </div>
        <div className="benefit-grid">
          {benefitCards.map((benefit) => (
            <article key={benefit.label} className="benefit-card">
              <strong>
                <CountUpNumber end={benefit.value} suffix={benefit.suffix} />
              </strong>
              <span>{benefit.label}</span>
              <p>{benefit.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="products" className="section-block products-showcase">
        <div className="section-intro centered">
          <span className="section-number">03</span>
          <span className="section-kicker">Products</span>
          <h2>Three product routes. One coherent house.</h2>
          <p>
            Browse the collection here, then continue into the live product
            environment when the use case matches the work in front of you.
          </p>
        </div>
        <div className="product-grid">
          {homeFeatured.map((product) => (
            <article key={product.slug} className="product-card">
              <span className="product-signal" style={{ background: product.accent }} aria-hidden />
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
                  View brief
                </Link>
                <a className="button button-secondary" href={product.launch.href} target="_blank" rel="noreferrer">
                  Open product
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block why-section">
        <div className="why-panel">
          <span className="section-number">04</span>
          <span className="section-kicker">Why Neatve</span>
          <h2>More clarity. Less friction. Better product handoffs.</h2>
          <p>
            Neatve exists to make commercial software feel easier to evaluate.
            The site does not overload visitors with noise; it frames each
            product, explains the promise, and hands off to the real app.
          </p>
          <div className="check-list">
            <span>Premium first impression</span>
            <span>Clear collection structure</span>
            <span>Direct live product access</span>
          </div>
        </div>
        <div className="story-panel">
          <h3>Designed for focused commercial products</h3>
          <p>
            The portfolio can grow without losing trust because every product
            inherits the same company-level language, design discipline, and
            route into action.
          </p>
          <Link className="button button-secondary" href="/app">
            Browse collection
          </Link>
        </div>
      </section>

      <section className="section-block faq-section">
        <div className="section-intro">
          <span className="section-number">05</span>
          <span className="section-kicker">FAQ</span>
          <h2>Everything you need to know upfront.</h2>
        </div>
        <div className="faq-list">
          {faqItems.map((item) => (
            <article key={item.question} className="faq-item">
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block cta-band">
        <div>
          <span className="section-kicker">Get started</span>
          <h2>Ready to choose the product that matches your next move?</h2>
          <p>
            Start from the collection, evaluate the brief, then enter the live
            product when the fit is obvious.
          </p>
        </div>
        <Link className="button button-primary" href="/app">
          Enter the collection
        </Link>
      </section>
    </main>
  );
}
