import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { freeApis } from "@/lib/free-apis";

export const metadata: Metadata = {
  title: "Developer Guide",
  description:
    "Explore a curated shelf of free APIs for developers and follow the Neatve CLI preview notes before the package is published.",
  alternates: {
    canonical: "/dev",
  },
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "#cli", label: "CLI Preview" },
  { href: "#apis", label: "Free APIs" },
  { href: "#recipes", label: "Recipes" },
  { href: "/contact", label: "Inquiries" },
];

const cliSteps = [
  {
    title: "Status",
    detail: "The public npm package is not published yet, so do not run npm install for @neatve/cli today.",
    command: "@neatve/cli is coming soon",
  },
  {
    title: "Planned create",
    detail: "When the CLI ships, it will scaffold product rooms with TypeScript defaults, env examples, and API-ready folders.",
    command: "planned after npm publish",
  },
  {
    title: "Planned connect",
    detail: "The future connector command will attach starter APIs and generate typed request helpers.",
    command: "planned connector workflow",
  },
  {
    title: "For now",
    detail: "Use the API catalog below directly in your app while the CLI package is being prepared.",
    command: "copy an endpoint and fetch it",
  },
];

const recipes = [
  "Weather-powered landing page badges with Open-Meteo",
  "Learning flashcards from PokeAPI or Open Library",
  "Public data dashboards with World Bank indicators",
  "Live incident maps with USGS earthquake feeds",
  "Developer launch monitors with GitHub repository data",
];

export default function DeveloperGuidePage() {
  return (
    <main className="brand-shell developer-docs">
      <SiteHeader tag="Developer guide" navLinks={navLinks} />

      <section className="developer-hero" data-reveal>
        <div>
          <span className="eyebrow">neatve.com/dev</span>
          <h1>Build faster with a cleaner developer shelf.</h1>
          <p className="lead">
            A practical developer shelf for exploring reliable free APIs today,
            plus a transparent CLI preview note so nobody tries to install
            a package before it is published.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#cli">
              CLI status
            </a>
            <a className="button button-secondary" href="#apis">
              Browse APIs
            </a>
          </div>
        </div>

        <div className="developer-console" aria-label="Neatve CLI package status">
          <div className="scene-window-bar">
            <div className="scene-window-dots" aria-hidden>
              <span />
              <span />
              <span />
            </div>
            <span className="scene-window-title">neatve cli status</span>
            <span className="scene-live-badge">Preview</span>
          </div>
          <pre className="docs-code">
            <code>{`Neatve CLI

status: not published on npm yet
use today: copy endpoints from this catalog
next: publish package, then enable install docs

✓ ${freeApis.length} free/free-tier APIs indexed`}</code>
          </pre>
        </div>
      </section>

      <section id="cli" className="section-block docs-panel" data-reveal>
        <div className="section-intro">
          <span className="section-number">01</span>
          <span className="section-kicker">CLI preview status</span>
          <h2>No broken install commands before the package is live.</h2>
          <p>
            The Neatve CLI is planned, but @neatve/cli is not published on npm yet.
            Until it is released, this page should be used as the API catalog
            and implementation reference, not as an installable CLI guide.
          </p>
        </div>

        <div className="cli-step-grid">
          {cliSteps.map((step) => (
            <article key={step.title} className="cli-step-card">
              <span>{step.title}</span>
              <h3>{step.command}</h3>
              <p>{step.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="apis" className="section-block docs-panel" data-reveal>
        <div className="section-head">
          <div>
            <span className="section-number">02</span>
            <span className="section-kicker">Free API shelf</span>
            <h2>{freeApis.length} useful data sources developers can test today.</h2>
          </div>
          <p className="docs-note">
            Free APIs still have rate limits and terms. For production, verify
            commercial usage, caching rules, and whether a key is required.
          </p>
        </div>

        <div className="api-card-grid">
          {freeApis.map((api, index) => (
            <article key={api.name} className="api-card">
              <div className="api-card-top">
                <span>
                  {String(index + 1).padStart(2, "0")} · {api.type}
                </span>
                <strong>{api.auth}</strong>
              </div>
              <h3>{api.name}</h3>
              <p>{api.bestFor}</p>
              <code>{api.endpoint}</code>
              <a href={api.href} target="_blank" rel="noreferrer">
                Open official docs
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="recipes" className="section-block docs-panel docs-recipes" data-reveal>
        <div>
          <span className="section-number">03</span>
          <span className="section-kicker">Build ideas</span>
          <h2>Small API projects that can become real product hooks.</h2>
        </div>
        <div className="recipe-list">
          {recipes.map((recipe) => (
            <span key={recipe}>{recipe}</span>
          ))}
        </div>
      </section>
    </main>
  );
}
