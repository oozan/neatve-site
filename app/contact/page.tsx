import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a private inquiry to Neatve about product work, launches, or collaborations.",
  alternates: {
    canonical: "/contact",
  },
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/app", label: "Collection" },
  { href: "/company", label: "Company" },
  { href: "/contact", label: "Inquiries" },
];

const contactSignals = [
  "Premium product positioning and launch presentation",
  "AI workflow tools, browser products, and private software",
  "Operational software with commercial clarity and stronger buyer trust",
];

export default function ContactPage() {
  return (
    <main className="brand-shell">
      <SiteHeader tag="Private line" navLinks={navLinks} />

      <section className="contact-shell">
        <section className="contact-intro-card">
          <span className="eyebrow">Private inquiries</span>
          <h1>If the brief matters, send it here.</h1>
          <p className="lead">
            Use this line for product collaborations, launch direction, custom
            software, or collection-level conversations. The more specific the
            ambition, the stronger and faster the reply will be.
          </p>

          <div className="contact-signal-list">
            {contactSignals.map((signal) => (
              <div key={signal} className="contact-signal-item">
                {signal}
              </div>
            ))}
          </div>

          <div className="contact-micro-grid">
            <article className="contact-mini-card">
              <span className="panel-label">Reply style</span>
              <strong>Measured, direct, and actionable</strong>
              <span>
                Expect honest fit assessment, useful next steps, and no vague loops.
              </span>
            </article>
            <article className="contact-mini-card">
              <span className="panel-label">Best briefs</span>
              <strong>Scope, stakes, and timeline</strong>
              <span>
                Include the commercial goal, constraints, timing, and what a finished result should feel like.
              </span>
            </article>
          </div>
        </section>

        <section className="contact-form-shell">
          <ContactForm />
        </section>
      </section>
    </main>
  );
}
