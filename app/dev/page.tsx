import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { freeApis, type FreeApi } from "@/lib/free-apis";

const title = `${freeApis.length} Free & Free-Tier APIs for Developers`;
const description =
  `Explore ${freeApis.length} free or free-tier APIs. Browse data sources and use the Neatve CLI to generate API packs and fetch sample JSON for your projects.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/dev",
  },
  openGraph: {
    title: `${title} | Neatve`,
    description,
    url: "/dev",
    siteName: "Neatve",
    type: "website",
    images: [{ url: "/brand/neatve-mark.png", width: 512, height: 512, alt: "Neatve" }],
  },
  twitter: {
    card: "summary",
    title: `${title} | Neatve`,
    description,
    images: ["/brand/neatve-mark.png"],
  },
};

const docsNav = [
  { href: "#overview", label: "Overview" },
  { href: "#quick-start", label: "Quick Start" },
  { href: "#installer", label: "Animated Installer" },
  { href: "#selection", label: "Selection Rules" },
  { href: "#commands", label: "Commands" },
  { href: "#generated-files", label: "Generated Files" },
  { href: "#live-json", label: "Live JSON" },
  { href: "#api-catalog", label: "150 API Catalog" },
  { href: "#recipes", label: "Recipes" },
  { href: "#troubleshooting", label: "Troubleshooting" },
  { href: "#publish", label: "Publish Notes" },
];

const quickStart = [
  {
    title: "Install globally",
    text: "Install the Neatve command once. After this, you can use it inside any normal project folder.",
    command: "npm install -g neatve@latest",
  },
  {
    title: "Open the picker",
    text: "Run the installer from your project. In a real terminal it shows the animated API picker and the Select All option at the top.",
    command: "neatve install",
  },
  {
    title: "Install one API",
    text: "Target a topic or API name when you only want one focused pack, then optionally pull a live JSON sample.",
    command: "neatve install pokemon --fetch",
  },
  {
    title: "Fetch data directly",
    text: "Use shortcuts or the fetch command to test real API responses without opening docs first.",
    command: "neatve pokemon",
  },
];

const installerStages = [
  {
    label: "Scanning",
    detail: "Reads the bundled catalog and counts every available free or free-tier API.",
    frame: "◜ ◠ ◝ ◞",
  },
  {
    label: "Curating",
    detail: "Turns your choice into a clean API pack: all, one API, a range, a count, or a search topic.",
    frame: "✦ ✧ ✶ ✧",
  },
  {
    label: "Writing",
    detail: "Creates project-ready helper files without adding dependencies or touching unrelated source files.",
    frame: "▰▱▱ ▰▰▱ ▰▰▰",
  },
  {
    label: "Fetching",
    detail: "When requested, pulls live JSON samples for endpoints that can be called safely from the terminal.",
    frame: "⬡ ⬢ ◆ ⬢",
  },
];

const selectionRules = [
  { input: "Enter", meaning: "Install every API in the catalog." },
  { input: "0 or all", meaning: "Install every API, same as Select All." },
  { input: "42", meaning: "Install API #42 from the visible menu." },
  { input: "#42 or api:42", meaning: "Install exact API #42 from scripts or docs." },
  { input: "count:25", meaning: "Install the first 25 APIs." },
  { input: "10-30", meaning: "Install APIs 10 through 30." },
  { input: "pokemon", meaning: "Search by name, type, endpoint, or use case and install matching APIs." },
  { input: "--fetch", meaning: "Also save live JSON samples where public endpoints allow it." },
];

const commandReference = [
  {
    command: "neatve install",
    result: "Shows the full animated menu with 0 Select all APIs at the top.",
  },
  {
    command: "neatve install --menu",
    result: "Forces the menu even in scripted terminals.",
  },
  {
    command: "neatve install pokemon --fetch",
    result: "Creates a Pokémon API pack and saves a live JSON sample.",
  },
  {
    command: "neatve install count:25",
    result: "Creates a starter pack with the first 25 APIs.",
  },
  {
    command: "neatve install 10-30",
    result: "Creates a pack from a numbered range in the catalog.",
  },
  {
    command: "neatve apis list --limit 20",
    result: "Prints catalog entries with auth notes, endpoints, and official docs.",
  },
  {
    command: "neatve apis search weather",
    result: "Searches the catalog by topic, use case, endpoint, and category.",
  },
  {
    command: "neatve apis show PokeAPI",
    result: "Shows one API entry with endpoint and docs link.",
  },
  {
    command: "neatve apis fetch pokemon --save pokemon.json",
    result: "Fetches real JSON and writes it into the file you choose.",
  },
  {
    command: "neatve --version",
    result: "Confirms the installed CLI version. Use 0.3.0 or newer for the full picker.",
  },
];

const generatedFiles = [
  {
    file: "neatve.apis.json",
    detail: "A clean JSON manifest containing the APIs you selected, ready for scripts, docs, or app code.",
  },
  {
    file: "src/neatve/apis.ts",
    detail: "Typed API definitions that can be imported into TypeScript projects.",
  },
  {
    file: "src/neatve/client.ts",
    detail: "A tiny helper client for calling selected public endpoints from your project.",
  },
  {
    file: "README.neatve.md",
    detail: "A local guide explaining the selected APIs, commands, docs links, and next steps.",
  },
  {
    file: "neatve-api-samples/*.json",
    detail: "Optional live JSON examples created only when you run the installer with --fetch.",
  },
];

const troubleshooting = [
  {
    issue: "npm warns about Node version",
    fix: "Use Node 14 or newer. Node 20 is recommended for modern projects, but the CLI is kept compatible with Node 14+.",
  },
  {
    issue: "I typed npm install -g neatve pokemon",
    fix: "Do not pass API names to npm. First install neatve, then run neatve install pokemon from your project folder.",
  },
  {
    issue: "A live fetch fails",
    fix: "Some public APIs enforce rate limits, headers, keys, or downtime. The API pack still installs; only the optional sample fetch failed.",
  },
  {
    issue: "I want everything",
    fix: "Run neatve install, then press Enter, type 0, or type all when the menu opens.",
  },
  {
    issue: "I only want one numbered API",
    fix: "Use the menu number, or script it with neatve install #42 or neatve install api:42.",
  },
];

const recipes = [
  "Weather-powered landing page badges with Open-Meteo",
  "Learning flashcards from PokeAPI, Open Library, or Free Dictionary API",
  "Public data dashboards with World Bank, Eurostat, SEC EDGAR, or Treasury data",
  "Live incident maps with USGS earthquakes, OpenFEMA, OpenAQ, or water services",
  "Developer launch monitors with GitHub, npm, PyPI, crates.io, and package APIs",
  "Finance explainers with Frankfurter, ECB, CoinGecko, CoinCap, or Coinbase rates",
];

const apiGroups = freeApis.reduce<Record<string, FreeApi[]>>((groups, api) => {
  if (!groups[api.type]) groups[api.type] = [];
  groups[api.type].push(api);
  return groups;
}, {});

const apiGroupEntries = Object.entries(apiGroups);
const noKeyCount = freeApis.filter((api) => api.auth.toLowerCase().includes("no key")).length;
const freeKeyCount = freeApis.length - noKeyCount;

export default function DeveloperGuidePage() {
  return (
    <main className="brand-shell developer-docs">
      <SiteHeader tag="Developer guide" />

      <section id="overview" className="developer-hero docs-hero" data-reveal>
        <div>
          <span className="eyebrow">neatve.com/dev</span>
          <h1>Developer docs for the Neatve CLI and API shelf.</h1>
          <p className="lead">
            Install one global command, open a guided terminal picker, select all APIs or one exact data source, generate typed project files, and fetch real JSON samples from public endpoints.
          </p>
          <p>
            New to the CLI?{" "}
            <Link href="/blogs/fetch-public-api-json-from-terminal">
              Fetch your first API response from the terminal
            </Link>.
          </p>
          <div className="docs-hero-stats" aria-label="Developer guide statistics">
            <span><strong>{freeApis.length}</strong> APIs</span>
            <span><strong>{noKeyCount}</strong> no-key entries</span>
            <span><strong>{freeKeyCount}</strong> free-key or free-tier entries</span>
          </div>
        </div>

        <div className="developer-console" aria-label="Neatve CLI install preview">
          <div className="scene-window-bar">
            <div className="scene-window-dots" aria-hidden>
              <span />
              <span />
              <span />
            </div>
            <span className="scene-window-title">neatve install</span>
            <span className="scene-live-badge">v0.3.0</span>
          </div>
          <div className="terminal-demo" aria-hidden>
            <span className="terminal-line terminal-line-scan">◜ Scanning {freeApis.length} APIs</span>
            <span className="terminal-line terminal-line-menu">0 Select all APIs ({freeApis.length})</span>
            <span className="terminal-line">1 PokeAPI · Games and education · No key</span>
            <span className="terminal-line">2 Open-Meteo Forecast · Weather · No key</span>
            <span className="terminal-line terminal-line-write">▰▰▰ Writing project-ready files</span>
            <span className="terminal-line terminal-line-done">✓ Neatve pack ready</span>
          </div>
        </div>
      </section>

      <div className="docs-layout">
        <aside className="docs-sidebar" aria-label="Developer guide navigation">
          <strong>Developer Guide</strong>
          <nav>
            {docsNav.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>
          <div className="docs-sidebar-card">
            <span>Current package</span>
            <strong>neatve@0.3.0</strong>
            <p>Animated picker, Node 14+ support, live JSON fetches, and {freeApis.length} APIs.</p>
          </div>
        </aside>

        <div className="docs-content">
          <section id="quick-start" className="section-block docs-panel docs-section" data-reveal>
            <div className="section-intro">
              <span className="section-number">01</span>
              <span className="section-kicker">Quick start</span>
              <h2>Use Neatve inside any regular project.</h2>
              <p>
                The CLI is global, but the generated API pack is local to the folder where you run it. That means you can install Neatve once and use it in a Next.js app, Vite app, Node script, learning project, or prototype without changing your package setup.
              </p>
            </div>
            <div className="cli-step-grid docs-command-grid">
              {quickStart.map((step) => (
                <article key={step.title} className="cli-step-card docs-command-card">
                  <span>{step.title}</span>
                  <h3>{step.command}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="installer" className="section-block docs-panel docs-section" data-reveal>
            <div className="section-head">
              <div>
                <span className="section-number">02</span>
                <span className="section-kicker">Animated installer</span>
                <h2>The install flow now feels like a real developer tool, not a static script.</h2>
              </div>
              <p className="docs-note">
                Animations appear in interactive terminals. CI and non-interactive shells fall back to clean readable progress lines.
              </p>
            </div>
            <div className="installer-stage-grid">
              {installerStages.map((stage) => (
                <article key={stage.label} className="installer-stage-card">
                  <span className="stage-frame">{stage.frame}</span>
                  <h3>{stage.label}</h3>
                  <p>{stage.detail}</p>
                </article>
              ))}
            </div>
            <pre className="docs-code docs-code-light"><code>{`neatve install

◜ Scanning 150 APIs
Neatve API installer
0  Select all APIs (150)
1  PokeAPI · Games and education · No key
2  Open-Meteo Forecast · Weather · No key
...
Select API pack:`}</code></pre>
          </section>

          <section id="selection" className="section-block docs-panel docs-section" data-reveal>
            <div className="section-intro">
              <span className="section-number">03</span>
              <span className="section-kicker">Selection rules</span>
              <h2>Every picker input has a predictable result.</h2>
              <p>
                Developers can choose the full catalog, one exact API, a numbered range, the first N APIs, or a natural topic search. The top menu item is always Select All so beginners do not have to learn flags first.
              </p>
            </div>
            <div className="docs-table">
              {selectionRules.map((rule) => (
                <div key={rule.input} className="docs-table-row">
                  <code>{rule.input}</code>
                  <span>{rule.meaning}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="commands" className="section-block docs-panel docs-section" data-reveal>
            <div className="section-intro">
              <span className="section-number">04</span>
              <span className="section-kicker">Command reference</span>
              <h2>Copyable commands for the complete developer experience.</h2>
              <p>
                These are the important commands to show on the website so developers understand installation, discovery, pack generation, and direct JSON testing.
              </p>
            </div>
            <div className="command-reference-list">
              {commandReference.map((item) => (
                <article key={item.command} className="command-reference-card">
                  <code>{item.command}</code>
                  <p>{item.result}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="generated-files" className="section-block docs-panel docs-section" data-reveal>
            <div className="section-head">
              <div>
                <span className="section-number">05</span>
                <span className="section-kicker">Generated files</span>
                <h2>Neatve writes a clean API shelf into the current project.</h2>
              </div>
              <p className="docs-note">
                The CLI does not install dependencies and does not overwrite existing files unless you pass --force.
              </p>
            </div>
            <div className="generated-file-grid">
              {generatedFiles.map((item) => (
                <article key={item.file} className="generated-file-card">
                  <code>{item.file}</code>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="live-json" className="section-block docs-panel docs-section" data-reveal>
            <div className="section-intro">
              <span className="section-number">06</span>
              <span className="section-kicker">Live JSON</span>
              <h2>Fetch real responses before building UI around an API.</h2>
              <p>
                The CLI can retrieve JSON from public endpoints and print it in the terminal or save it to a file. This makes API exploration faster because developers can see the response shape immediately.
              </p>
            </div>
            <div className="live-json-panel">
              <pre className="docs-code"><code>{`neatve pokemon
neatve apis fetch weather
neatve apis fetch pokemon --save pokemon.json
neatve install weather --fetch`}</code></pre>
              <div>
                <h3>Best use</h3>
                <p>Use live fetches for prototypes, schema discovery, UI demos, onboarding examples, and quick validation that an endpoint still responds.</p>
                <h3>Production note</h3>
                <p>Public APIs can have rate limits and terms. For production apps, cache responses, respect usage policies, and add keys where providers require them.</p>
              </div>
            </div>
          </section>

          <section id="api-catalog" className="section-block docs-panel docs-section" data-reveal>
            <div className="section-head">
              <div>
                <span className="section-number">07</span>
                <span className="section-kicker">150 API catalog</span>
                <h2>Every API currently bundled with the Neatve CLI.</h2>
              </div>
              <p className="docs-note">
                The catalog includes weather, books, public data, science, maps, animals, games, developer tooling, finance, culture, transport, and more.
              </p>
            </div>

            <div className="api-category-strip" aria-label="API categories">
              {apiGroupEntries.map(([type, apis]) => (
                <span key={type}>{type}: {apis.length}</span>
              ))}
            </div>

            <div className="api-card-grid docs-api-grid">
              {freeApis.map((api, index) => (
                <article key={api.name} className="api-card docs-api-card">
                  <div className="api-card-top">
                    <span>
                      {String(index + 1).padStart(3, "0")} · {api.type}
                    </span>
                    <strong>{api.auth}</strong>
                  </div>
                  <h3>{api.name}</h3>
                  <p>{api.bestFor}</p>
                  <code>{api.endpoint}</code>
                  <div className="api-command-pair">
                    <code>neatve apis show {index + 1}</code>
                    <code>neatve install #{index + 1}</code>
                  </div>
                  <a href={api.href} target="_blank" rel="noreferrer">
                    Open official docs
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section id="recipes" className="section-block docs-panel docs-section docs-recipes" data-reveal>
            <div>
              <span className="section-number">08</span>
              <span className="section-kicker">Recipes</span>
              <h2>Small API projects that can become real product hooks.</h2>
              <p>
                These recipes show why the API shelf is useful: developers can start with public data, create a believable interface, then replace or harden the data source later.
              </p>
            </div>
            <div className="recipe-list">
              {recipes.map((recipe) => (
                <span key={recipe}>{recipe}</span>
              ))}
            </div>
          </section>

          <section id="troubleshooting" className="section-block docs-panel docs-section" data-reveal>
            <div className="section-intro">
              <span className="section-number">09</span>
              <span className="section-kicker">Troubleshooting</span>
              <h2>Clear fixes for the most common CLI confusion.</h2>
            </div>
            <div className="docs-table troubleshooting-table">
              {troubleshooting.map((item) => (
                <div key={item.issue} className="docs-table-row">
                  <strong>{item.issue}</strong>
                  <span>{item.fix}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="publish" className="section-block docs-panel docs-section" data-reveal>
            <div className="section-intro">
              <span className="section-number">10</span>
              <span className="section-kicker">Publish notes</span>
              <h2>How to release a new CLI version when the package changes.</h2>
              <p>
                Update the package version, run the checks, publish from the CLI package folder, then reinstall the latest version globally before testing. npm may ask for a passkey or one-time password during publish.
              </p>
            </div>
            <pre className="docs-code docs-code-light"><code>{`cd packages/cli
npm pack --dry-run
npm publish
npm install -g neatve@latest
neatve --version`}</code></pre>
          </section>
        </div>
      </div>
    </main>
  );
}
