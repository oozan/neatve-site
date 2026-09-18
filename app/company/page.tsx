import type { Metadata } from "next";
import Link from "next/link";
import { Mascot } from "@/components/mascot";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Neatve is a private software house building focused products for AI workflow, operational finance, modern learning, real-time conversation guidance, and private encrypted messaging.",
  alternates: {
    canonical: "/company",
  },
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/app", label: "Collection" },
  { href: "/company", label: "Company" },
  { href: "/contact", label: "Inquiries" },
];

const trustSignals = [
  "Product-led software house with five active commercial products",
  "Focused on AI workflow, operational finance, modern learning, conversation intelligence, and private messaging",
  "Direct product handoffs instead of vague concept pages",
  "Private inquiries handled through a dedicated company line",
];

export default function CompanyPage() {
  return (
    <main className="brand-shell">
      <SiteHeader tag="Company" navLinks={navLinks} />

      <section className="legal-hero">
        <span className="eyebrow">Company profile</span>
        <h1>Neatve builds focused software with a calm commercial edge.</h1>
        <p className="lead">
          Neatve is a private software house behind PromptKick, Content
          Catalyst, Dev Lab, Turn questions to Text, and Whisper. The company
          works around a simple standard: useful products, precise
          positioning, and launch surfaces that make the software easier to
          trust.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/app">
            View products
          </Link>
          <Link className="button button-secondary" href="/contact">
            Contact Neatve
          </Link>
        </div>

        <span className="legal-hero-mascot" aria-hidden>
          <Mascot size={132} />
        </span>
      </section>

      <section className="section-block detail-grid">
        <article className="detail-card">
          <span className="section-kicker">Identity</span>
          <h2>One company, multiple product lines</h2>
          <p>
            The Neatve site exists as the central trust layer for a compact
            product portfolio. Each product keeps its own commercial surface,
            while the company site carries the shared brand, context, and
            inquiry path.
          </p>
        </article>
        <article className="detail-card">
          <span className="section-kicker">Inquiry path</span>
          <h2>Private company line</h2>
          <p>
            Use the inquiry page for collaborations, product questions, launch
            work, and software conversations that deserve a focused reply.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/contact">
              Open inquiry page
            </Link>
          </div>
        </article>
      </section>

      <section className="section-block">
        <div className="availability-list">
          {trustSignals.map((signal) => (
            <div key={signal} className="availability-item">
              {signal}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
