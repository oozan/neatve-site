import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { freeApis } from "@/lib/free-apis";

export const metadata: Metadata = {
  title: "Developer Guide",
  description:
    "Install the Neatve CLI preview, scaffold product experiments, and explore a curated shelf of free APIs for developers.",
  alternates: {
    canonical: "/dev",
  },
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "#cli", label: "CLI" },
  { href: "#apis", label: "Free APIs" },
  { href: "#recipes", label: "Recipes" },
  { href: "/contact", label: "Inquiries" },
];

const cliSteps = [
  {
    title: "Install",
    detail: "Add the Neatve CLI preview globally so every prototype starts with the same clean project shell.",
    command: "npm install -g @neatve/cli",
  },
  {
    title: "Create",
    detail: "Scaffold a new product room with TypeScript defaults, env examples, and API-ready folders.",
    command: "neatve init vendor-intake",
  },
  {
    title: "Connect",
    detail: "Attach a starter API connector and generate a typed request helper.",
    command: "neatve apis add open-meteo",
  },
  {
    title: "Run",
    detail: "Launch the local surface and keep the generated docs beside your code.",
    command: "neatve dev",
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
            A practical guide for installing the Neatve CLI preview, starting
            product experiments, and connecting reliable free APIs without
            wasting a day hunting for clean data.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#cli">
              Install CLI
            </a>
            <a className="button button-secondary" href="#apis">
              Browse APIs
            </a>
          </div>
        </div>

        <div className="developer-console" aria-label="Neatve CLI preview">
          <div className="scene-window-bar">
            <div className="scene-window-dots" aria-hidden>
              <span />
              <span />
              <span />
            </div>
            <span className="scene-window-title">neatve terminal</span>
            <span className="scene-live-badge">Preview</span>
          </div>
          <pre className="docs-code">
            <code>{`$ npm install -g @neatve/cli
$ neatve init api-lab
$ neatve apis add pokeapi open-meteo
$ neatve dev

✓ project shell created
✓ .env.example generated
✓ ${freeApis.length} free/free-tier APIs indexed`}</code>
          </pre>
        </div>
      </section>

      <section id="cli" className="section-block docs-panel" data-reveal>
        <div className="section-intro">
          <span className="section-number">01</span>
          <span className="section-kicker">CLI quickstart</span>
          <h2>One command path from idea to working prototype.</h2>
          <p>
            The CLI is documented as the public developer interface for Neatve.
            Use it to create product rooms, attach API connectors, and keep
            repeatable setup notes beside the code.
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
