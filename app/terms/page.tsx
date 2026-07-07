import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Basic website terms for using Neatve's company site and navigating to its product destinations.",
  alternates: {
    canonical: "/terms",
  },
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/app", label: "Collection" },
  { href: "/company", label: "Company" },
  { href: "/contact", label: "Inquiries" },
];

const sections = [
  {
    title: "Website use",
    body: "The Neatve website is provided for company, product, and inquiry information. You may browse it for lawful purposes and should not interfere with its operation, security, or availability.",
  },
  {
    title: "Product handoffs",
    body: "Product links may open separate live applications, browser-extension listings, checkout flows, or learning products. Those destinations may include their own terms, pricing, account rules, and product-specific policies.",
  },
  {
    title: "Content and ownership",
    body: "The Neatve name, presentation, copy, product positioning, and visual system belong to Neatve unless otherwise stated. You may not reuse them in a way that implies endorsement or ownership.",
  },
  {
    title: "No guarantee",
    body: "The website is maintained with care, but it may change without notice. Neatve does not promise that every external store, product, or handoff link will be available at every moment.",
  },
];

export default function TermsPage() {
  return (
    <main className="brand-shell">
      <SiteHeader tag="Terms" navLinks={navLinks} />

      <section className="legal-hero">
        <span className="eyebrow">Website terms</span>
        <h1>The simple rules for using Neatve.</h1>
        <p className="lead">
          These terms cover the company website and its product handoff paths.
          Product applications may present additional terms when accounts,
          payments, or subscriptions are involved.
        </p>
      </section>

      <section className="section-block legal-grid">
        {sections.map((section) => (
          <article key={section.title} className="detail-card">
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </article>
        ))}
      </section>

      <section className="section-block legal-note">
        <span className="section-kicker">Questions</span>
        <p>
          Questions about these terms can be sent through the{" "}
          <Link href="/contact">inquiry page</Link>.
        </p>
      </section>
    </main>
  );
}
