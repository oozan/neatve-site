import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send Neatve a message: ask about a product, report a problem or talk about a project.",
  alternates: {
    canonical: "/contact",
  },
};

const reasons = [
  "Ask a question about a product",
  "Report a problem or suggest an idea",
  "Talk about a project or working together",
];

export default function ContactPage() {
  return (
    <main className="brand-shell">
      <SiteHeader tag="Contact" />

      <section className="contact-shell">
        <section className="contact-intro-card">
          <h1>Send us a message</h1>
          <p className="lead">
            Write what you need in the form. We reply by email.
          </p>

          <ul className="contact-signal-list">
            {reasons.map((reason) => (
              <li key={reason} className="contact-signal-item">
                {reason}
              </li>
            ))}
          </ul>

          <div className="contact-micro-grid">
            <article className="contact-mini-card">
              <strong>About a product?</strong>
              <span>Tell us which one, and what you were trying to do.</span>
            </article>
            <article className="contact-mini-card">
              <strong>About a project?</strong>
              <span>Tell us what you want to make and when you need it.</span>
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
