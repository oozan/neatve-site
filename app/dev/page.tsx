import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { freeApis } from "@/lib/free-apis";

export const metadata: Metadata = {
  title: "Developer Guide",
  description:
    "Explore the Neatve CLI package source, publishing flow, and a curated shelf of free APIs for developers.",
  alternates: {
    canonical: "/dev",
  },
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "#cli", label: "CLI Package" },
  { href: "#apis", label: "Free APIs" },
  { href: "#recipes", label: "Recipes" },
  { href: "/contact", label: "Inquiries" },
];

const cliSteps = [
  {
    title: "Source ready",
    detail: "The real @neatve/cli source now lives in packages/cli with a dependency-free Node binary and API catalog data.",
    command: "cd packages/cli",
  },
  {
    title: "Dry run",
    detail: "Check exactly what npm will publish before sending the package to the public registry.",
    command: "npm pack --dry-run",
  },
  {
    title: "Publish",
    detail: "Because this is a scoped public package, publish it with public access from the CLI package folder.",
    command: "npm publish --access public",
  },
  {
    title: "Install",
    detail: "After npm accepts the package, the global install command will work from any terminal.",
    command: "npm install -g @neatve/cli",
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
            plus the real CLI package flow so publishing and installing it
            does not depend on mystery folders.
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

        <div className="developer-console" aria-label="Neatve CLI package publishing flow">
          <div className="scene-window-bar">
            <div className="scene-window-dots" aria-hidden>
              <span />
              <span />
              <span />
            </div>
            <span className="scene-window-title">neatve cli package</span>
            <span className="scene-live-badge">Ready</span>
          </div>
          <pre className="docs-code">
            <code>{`Neatve CLI

source: packages/cli
catalog: 100 APIs included
check: npm --prefix packages/cli run check
publish: cd packages/cli && npm publish --access public
install after publish: npm install -g @neatve/cli

✓ package folder is real now`}</code>
          </pre>
        </div>
      </section>

      <section id="cli" className="section-block docs-panel" data-reveal>
        <div className="section-intro">
          <span className="section-number">01</span>
          <span className="section-kicker">CLI package status</span>
          <h2>A real package folder, a safe dry run, then the public publish.</h2>
          <p>
            The CLI source now exists in packages/cli. Run the dry pack check first, publish from that folder, then the global npm install command will work normally.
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
