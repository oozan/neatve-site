import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { freeApis } from "@/lib/free-apis";

export const metadata: Metadata = {
  title: "Developer Guide",
  description:
    "Install the Neatve CLI, use a guided terminal API picker, pull live JSON, and generate clean API packs for developer projects.",
  alternates: {
    canonical: "/dev",
  },
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "#cli", label: "Install CLI" },
  { href: "#apis", label: "Free APIs" },
  { href: "#recipes", label: "Recipes" },
  { href: "/contact", label: "Inquiries" },
];

const cliSteps = [
  {
    title: "Install CLI",
    detail: "Install the public Neatve CLI once, then use the neatve command from any project folder.",
    command: "npm install -g neatve",
  },
  {
    title: "Interactive pack",
    detail: "Run the animated installer, see every API listed, choose 0 for all, a number for one API, a range, or a name like pokemon.",
    command: "neatve install",
  },
  {
    title: "Target one API",
    detail: "Install one focused API pack and optionally save a live JSON sample for the project.",
    command: "neatve install pokemon --fetch",
  },
  {
    title: "Fetch live JSON",
    detail: "Use API shortcuts or the fetch command to retrieve real JSON directly in the terminal.",
    command: "neatve pokemon",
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
            A practical developer shelf with an animated terminal picker, clean API packs,
            live JSON fetches, and a fast path from idea to prototype.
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

        <div className="developer-console" aria-label="Neatve CLI install and API fetch flow">
          <div className="scene-window-bar">
            <div className="scene-window-dots" aria-hidden>
              <span />
              <span />
              <span />
            </div>
            <span className="scene-window-title">neatve cli devex</span>
            <span className="scene-live-badge">Ready</span>
          </div>
          <pre className="docs-code">
            <code>{`Neatve CLI

install: npm install -g neatve
catalog: ${freeApis.length} APIs included
interactive: neatve install
select all: 0 / Enter / all
pokemon only: neatve install pokemon --fetch
live JSON: neatve pokemon

✓ zero setup after npm install`}</code>
          </pre>
        </div>
      </section>

      <section id="cli" className="section-block docs-panel" data-reveal>
        <div className="section-intro">
          <span className="section-number">01</span>
          <span className="section-kicker">CLI install guide</span>
          <h2>One install command, then a full API picker with Select All at the top.</h2>
          <p>
            Install Neatve globally, then run neatve install. The terminal lists every API with 0 Select all at the top. Press Enter or 0 for the full catalog, type a number for one API, use count:25 for the first 25, use 10-25 for a range, or type pokemon/weather/finance to search. For live data, run neatve pokemon or neatve apis fetch weather.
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
