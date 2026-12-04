import type { Metadata } from "next";
import Link from "next/link";
import { Mascot } from "@/components/mascot";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Neatve is a small software company. It makes and runs six products that each do one job.",
  alternates: {
    canonical: "/company",
  },
};

const facts = [
  "Six products, all online today",
  "Five of the six are free to start",
  "Turn questions to Text and Whisper are in early access, so they are still changing",
  "Questions about any product go to the same contact page",
];

export default function CompanyPage() {
  return (
    <main className="brand-shell">
      <SiteHeader tag="Company" />

      <section className="legal-hero">
        <h1>A small software company</h1>
        <p className="lead">
          Neatve makes and runs six products: Neatve Access Audit, Prompt Saver
          Pro, Incaty, AlgoDesk, Turn questions to Text and Whisper.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/app">
            See the products
          </Link>
          <Link className="button button-secondary" href="/contact">
            Contact us
          </Link>
        </div>

        <span className="legal-hero-mascot" aria-hidden>
          <Mascot size={132} />
        </span>
      </section>

      <section className="section-block detail-grid">
        <article className="detail-card">
          <h2>How we work</h2>
          <p>
            Each product does one job and stays small. Its page tells you
            what it does, what it costs and what it can’t do yet.
          </p>
        </article>
        <article className="detail-card">
          <h2>Talk to us</h2>
          <p>
            Ask about a product, report a problem or tell us about a project you
            want to work on together.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/contact">
              Send a message
            </Link>
          </div>
        </article>
      </section>

      <section className="section-block" aria-labelledby="facts-heading">
        <div className="section-head">
          <h2 id="facts-heading">Good to know</h2>
        </div>
        <ul className="availability-list">
          {facts.map((fact) => (
            <li key={fact} className="availability-item">
              {fact}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
