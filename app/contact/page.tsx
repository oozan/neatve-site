import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Contact | Neatve",
  description:
    "Send a project inquiry to Neatve through the website contact form.",
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/app", label: "App hub" },
  { href: "/contact", label: "Contact" },
];

const contactSignals = [
  "Product positioning and launch messaging",
  "AI workflow tooling and browser extension work",
  "Internal tools and operational product builds",
];

export default function ContactPage() {
  return (
    <main className="brand-shell">
      <SiteHeader tag="Contact" navLinks={navLinks} />

      <section className="contact-shell">
        <section className="contact-intro-card">
          <span className="eyebrow">Contact Neatve</span>
          <h1>Tell us what you need and we will get back to you.</h1>
          <p className="lead">
            Use the form for product inquiries, launch work, custom builds, or
            partnerships around the Neatve product line. Keep it direct. The
            clearer the context, the faster the reply.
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
              <strong>Direct and practical</strong>
              <span>
                Clear next steps instead of vague follow-up loops.
              </span>
            </article>
            <article className="contact-mini-card">
              <span className="panel-label">Good messages</span>
              <strong>Scope, timing, constraints</strong>
              <span>
                Include the product problem, deadline, and what finished means.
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
