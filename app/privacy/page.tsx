import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Neatve handles personal information submitted through its company website and product inquiry paths.",
  alternates: {
    canonical: "/privacy",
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
    title: "Information we collect",
    body: "Neatve collects the details you choose to send through the inquiry form, including your name, email address, and message. If you join the list for a planned product, Neatve collects your email address and the answers you give. Product destinations may collect separate account, payment, or usage information under their own product flows.",
  },
  {
    title: "How we use it",
    body: "Inquiry information is used to read, assess, and respond to your message. Product list details are used only to write to you about that product, and you can ask to be removed at any time. Neatve does not sell contact-form submissions or use them for unrelated advertising lists.",
  },
  {
    title: "Service providers",
    body: "The website may rely on hosting, email delivery, analytics, payment, and product infrastructure providers. Those services process information only as needed to operate the website and connected products.",
  },
  {
    title: "Retention",
    body: "Messages are retained only for as long as they are useful for the inquiry, relationship, legal record, or operational follow-up. You can request deletion or correction by contacting Neatve.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="brand-shell">
      <SiteHeader tag="Privacy" navLinks={navLinks} />

      <section className="legal-hero">
        <span className="eyebrow">Privacy notice</span>
        <h1>Clear handling for serious inquiries.</h1>
        <p className="lead">
          This page explains how Neatve treats information submitted through the
          company website. Product-specific account and payment flows may have
          additional notices inside the relevant product.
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
        <span className="section-kicker">Contact</span>
        <p>
          Privacy requests and questions can be sent through the{" "}
          <Link href="/contact">inquiry page</Link>.
        </p>
      </section>
    </main>
  );
}
