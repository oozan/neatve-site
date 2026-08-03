import type { Metadata } from "next";
import Link from "next/link";
import { BuildPassWorkspace } from "@/components/buildpass-workspace";
import { SiteHeader } from "@/components/site-header";
import "./buildpass.css";

export const metadata: Metadata = {
  title: "BuildPass | Building compliance workspace",
  description:
    "BuildPass turns building certificates, inspections, warranties, obligations, and renovation costs into one audit-ready workspace.",
  alternates: {
    canonical: "/buildpass",
  },
  openGraph: {
    title: "BuildPass by Neatve",
    description:
      "A building compliance and renovation evidence workspace for property managers and housing companies.",
    url: "https://neatve.com/buildpass",
    type: "website",
    images: [
      {
        url: "/buildpass/og.png",
        width: 1200,
        height: 630,
        alt: "BuildPass building compliance workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BuildPass by Neatve",
    description:
      "Know what expires, what is missing, and what the next renovation requires.",
    images: ["/buildpass/og.png"],
  },
};

const workflow = [
  {
    number: "01",
    title: "Collect the building record",
    body: "Bring certificates, inspections, warranties, service logs, invoices, and renovation decisions into one address-level room.",
  },
  {
    number: "02",
    title: "Turn evidence into obligations",
    body: "Extract dates, owners, costs, and missing evidence so the next required action is visible before it becomes urgent.",
  },
  {
    number: "03",
    title: "Prepare the handoff",
    body: "Generate a clean evidence pack for boards, auditors, banks, buyers, insurers, or the next property manager.",
  },
];

const outcomes = [
  "One building passport instead of scattered drives and inboxes",
  "A deadline queue tied to source evidence",
  "Renovation budget context beside compliance work",
  "A durable audit trail for every property handoff",
];

const plans = [
  {
    name: "Building",
    price: "€99",
    suffix: "/month",
    fit: "Housing companies and owner-managed properties",
    features: ["Up to 3 buildings", "Document register", "Obligation calendar", "Evidence manifest exports"],
  },
  {
    name: "Portfolio",
    price: "€299",
    suffix: "/month",
    fit: "Independent property managers",
    features: ["Up to 20 buildings", "Portfolio risk view", "Vendor and warranty tracking", "Board-ready evidence packs"],
    featured: true,
  },
  {
    name: "Operator",
    price: "Custom",
    suffix: "",
    fit: "Professional managers and renovation partners",
    features: ["Multi-portfolio access", "Migration support", "Custom registers", "Priority onboarding"],
  },
];

export default function BuildPassPage() {
  const navLinks = [
    { href: "#workspace", label: "Workspace" },
    { href: "#workflow", label: "Workflow" },
    { href: "#pricing", label: "Pricing" },
    { href: "/app", label: "Products" },
    { href: "/contact?product=buildpass", label: "Private beta" },
  ];

  return (
    <main className="brand-shell buildpass-page">
      <SiteHeader tag="BuildPass · private beta" navLinks={navLinks} />

      <section className="buildpass-hero">
        <div className="buildpass-hero-copy">
          <span className="buildpass-kicker"><i /> Building intelligence for long-lived assets</span>
          <h1>Every building obligation, document, and renovation decision in one calm room.</h1>
          <p>
            BuildPass gives property managers and housing companies a living building
            passport—so expiring evidence, missing records, and renovation costs stop
            hiding across folders, inboxes, and contractor portals.
          </p>
          <div className="buildpass-hero-actions">
            <Link href="#workspace">Explore the workspace</Link>
            <Link href="/contact?product=buildpass">Join the private beta</Link>
          </div>
          <div className="buildpass-trust-row">
            <span>Property-level evidence</span>
            <span>Deadline visibility</span>
            <span>Audit-ready exports</span>
          </div>
        </div>

        <aside className="buildpass-hero-visual" aria-label="BuildPass readiness preview">
          <div className="buildpass-building-profile">
            <div className="buildpass-building-shape" aria-hidden>
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div>
              <small>Building passport</small>
              <strong>Aurora House</strong>
              <span>Helsinki · 8,420 m² · built 1968</span>
            </div>
          </div>

          <div className="buildpass-readiness-panel">
            <div>
              <span>Portfolio readiness</span>
              <strong>84%</strong>
            </div>
            <div className="buildpass-readiness-track"><span /></div>
            <small>4 obligations tracked · 1 critical</small>
          </div>

          <div className="buildpass-hero-events">
            <article>
              <i data-state="critical" />
              <div>
                <strong>Fire inspection</strong>
                <span>Evidence expires in 12 days</span>
              </div>
              <em>Action</em>
            </article>
            <article>
              <i data-state="ready" />
              <div>
                <strong>Energy certificate</strong>
                <span>Verified against source document</span>
              </div>
              <em>Ready</em>
            </article>
            <article>
              <i data-state="review" />
              <div>
                <strong>Roof warranty</strong>
                <span>Owner review requested</span>
              </div>
              <em>Review</em>
            </article>
          </div>
        </aside>
      </section>

      <section className="buildpass-signal-strip" aria-label="BuildPass product focus">
        <span>Certificates</span>
        <span>Inspections</span>
        <span>Warranties</span>
        <span>Renovation plans</span>
        <span>Invoices</span>
        <span>Evidence packs</span>
      </section>

      <BuildPassWorkspace />

      <section id="workflow" className="buildpass-workflow">
        <div className="buildpass-section-copy">
          <span>From archive to operating system</span>
          <h2>The product follows the life of the building, not the structure of a folder.</h2>
          <p>
            BuildPass is deliberately narrower than general property-management
            software. It focuses on evidence, obligations, renovation readiness,
            and trustworthy handoffs.
          </p>
        </div>
        <div className="buildpass-workflow-grid">
          {workflow.map((step) => (
            <article key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="buildpass-outcomes">
        <div>
          <span>Built for durable work</span>
          <h2>When the building changes hands, the evidence should not disappear.</h2>
        </div>
        <ul>
          {outcomes.map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>
      </section>

      <section id="pricing" className="buildpass-pricing">
        <div className="buildpass-section-copy">
          <span>Private-beta pricing direction</span>
          <h2>Start with one building. Expand when the record becomes indispensable.</h2>
          <p>
            Pricing will be confirmed with pilot customers. Early partners receive
            guided document migration and influence over the first production workflows.
          </p>
        </div>
        <div className="buildpass-plan-grid">
          {plans.map((plan) => (
            <article key={plan.name} className={plan.featured ? "is-featured" : ""}>
              {plan.featured ? <span>Recommended</span> : null}
              <h3>{plan.name}</h3>
              <p>{plan.fit}</p>
              <div>
                <strong>{plan.price}</strong>
                <small>{plan.suffix}</small>
              </div>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link href="/contact?product=buildpass">Discuss pilot access</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="buildpass-final-cta">
        <span>BuildPass private beta</span>
        <h2>Bring one real building record. We will show you what is missing.</h2>
        <p>
          The first pilots are designed for Finnish housing companies, independent
          property managers, and renovation partners.
        </p>
        <div>
          <Link href="/contact?product=buildpass">Request a building review</Link>
          <Link href="/app">Return to Neatve products</Link>
        </div>
      </section>
    </main>
  );
}
