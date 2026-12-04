import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { AccessAuditProForm } from "@/components/access-audit-pro-form";
import { SiteHeader } from "@/components/site-header";
import { accessAudit } from "@/lib/access-audit";
import styles from "./page.module.css";

const title = "Free WordPress accessibility checker (WCAG 2.2)";
const description =
  "Find and fix accessibility problems inside WordPress. Neatve Access Audit checks pages, posts and your theme for more than 35 WCAG 2.2 problems. Free, no overlay, no account.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: accessAudit.route },
  openGraph: {
    title,
    description,
    url: `https://neatve.com${accessAudit.route}`,
    siteName: "Neatve",
    images: [
      {
        url: "/access-audit/banner.jpg",
        width: 1544,
        height: 500,
        alt: "Neatve Access Audit: find and fix accessibility problems in WordPress",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/access-audit/banner.jpg"],
  },
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/app", label: "Collection" },
  { href: "/blogs", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const tour = [
  {
    heading: "See the whole site in one report",
    text: "Scan all your posts and pages at once. The report shows a score, the most common problems and the pages that need work first.",
    image: "overview",
    alt: "The Access Audit overview in WordPress, with a site score of 87, counts of errors and warnings, and a trend chart.",
    width: 1600,
    height: 1024,
  },
  {
    heading: "Work through one page at a time",
    text: "Filter by problem or severity, open a page to see what needs fixing, then check it again with one click. Mark false alarms as ignored.",
    image: "problems",
    alt: "A list of pages with their scores. One page is open and shows its problems grouped by type.",
    width: 1600,
    height: 1024,
  },
  {
    heading: "Test vision and keyboard use",
    text: "Preview a page with colour blindness, blurred vision or low contrast. Number every keyboard stop to see the order in which people move through the page.",
    image: "keyboard-and-vision",
    alt: "Two views of the same page: one simulating colour blindness, the other numbering each keyboard stop.",
    width: 1600,
    height: 884,
  },
  {
    heading: "Add missing alt text quickly",
    text: "See the images that have no description in one grid, write the text next to each one and save them together.",
    image: "alt-text",
    alt: "A grid of images from the media library, each with a field for writing alt text.",
    width: 1600,
    height: 1024,
  },
];

const checks = [
  "Images without alt text",
  "Text that is hard to read against its background",
  "Links such as “click here” and “read more”",
  "Skipped or empty headings",
  "Form fields and buttons without a name",
  "Videos without captions and frames without a title",
  "Small click targets and hidden keyboard focus",
  "Tables without header cells",
];

const faqs = [
  {
    question: "Is it really free?",
    answer:
      "Yes. The plugin is free on WordPress.org, with no account, page limit or trial period. Full-site scans, scheduled scans, email reports and exports are included.",
  },
  {
    question: "Is it an accessibility overlay?",
    answer:
      "No. It doesn’t add a widget for your visitors. It shows you the real problems so you can fix them in your content and theme.",
  },
  {
    question: "Will it make my site legally compliant?",
    answer:
      "No tool can promise that. Automated checks find many common problems, but some things need a person, such as testing with a screen reader. The plugin makes the first check much faster.",
  },
  {
    question: "Does it send my data anywhere?",
    answer:
      "No. Checks run on your own site and in your browser, and results stay in your own database.",
  },
  {
    question: "Does it work with page builders?",
    answer:
      "The page inspector checks the finished page, so it works whatever built the page. The check inside the editor works in the block editor and the Classic Editor.",
  },
];

const proFeatures = [
  {
    name: "Client reports",
    text: "Your logo and colours, the score, what was fixed and what is left, in plain words.",
  },
  {
    name: "Fix history",
    text: "When each problem appeared and when it was fixed.",
  },
  {
    name: "Manual test checklist",
    text: "Step-by-step keyboard, screen reader and zoom tests, with a record of who tested what.",
  },
];

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Neatve Access Audit",
    description,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "WordPress plugin",
    operatingSystem: "WordPress 6.5 or newer",
    url: `https://neatve.com${accessAudit.route}`,
    downloadUrl: accessAudit.pluginUrl,
    image: "https://neatve.com/access-audit/icon.png",
    screenshot: "https://neatve.com/access-audit/inspector.jpg",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: {
      "@type": "Organization",
      name: "Neatve",
      url: "https://neatve.com",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  },
];

function Actions() {
  return (
    <div className="hero-actions">
      <a className="button button-primary" href={accessAudit.pluginUrl}>
        Get it free on WordPress.org
      </a>
      <a className="button button-secondary" href={accessAudit.demoUrl}>
        Try the live demo
      </a>
    </div>
  );
}

export default function AccessAuditPage() {
  return (
    <main className="brand-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader tag="Access Audit" navLinks={navLinks} />

      <section className={styles.hero}>
        <div>
          <span className="eyebrow">Free WordPress plugin</span>
          <h1>Find and fix accessibility problems in WordPress</h1>
          <p className="lead">
            Some visitors can’t see your images, read pale text or use a mouse.
            This free plugin finds what gets in their way, shows you where it is
            and helps you fix it. It checks for more than 35 common WCAG 2.2
            problems.
          </p>
          <Actions />
          <p className={styles.note}>
            No account and no overlay. The demo opens a practice WordPress site
            in your browser, which can take up to a minute to start.
          </p>
        </div>
        <Image
          className={styles.shot}
          src="/access-audit/inspector.jpg"
          alt="Neatve Access Audit listing contrast, heading and link problems beside a live page."
          width={1600}
          height={1024}
          sizes="(max-width: 900px) 100vw, 600px"
          priority
        />
      </section>

      <section className="section-block" aria-labelledby="checks">
        <h2 id="checks" className={styles.heading}>
          What it looks for
        </h2>
        <ul className={styles.checks}>
          {checks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ul>
      </section>

      <section className="section-block" aria-labelledby="tour">
        <h2 id="tour" className={styles.heading}>
          How it helps
        </h2>
        <div className={styles.tour}>
          {tour.map((item) => (
            <article key={item.image} className={styles.step}>
              <Image
                className={styles.shot}
                src={`/access-audit/${item.image}.jpg`}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(max-width: 900px) 100vw, 580px"
              />
              <h3>{item.heading}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" aria-labelledby="install">
        <h2 id="install" className={styles.heading}>
          Start in three steps
        </h2>
        <ol className={styles.install}>
          <li>
            In WordPress, go to <strong>Plugins → Add New</strong> and search for{" "}
            <strong>Neatve Access Audit</strong>.
          </li>
          <li>Install and activate it.</li>
          <li>
            Open <strong>Access Audit</strong> in the menu and choose{" "}
            <strong>Scan my site</strong>.
          </li>
        </ol>
      </section>

      <section
        id="pro"
        className={`section-block ${styles.pro}`}
        aria-labelledby="pro-heading"
      >
        <div>
          <h2 id="pro-heading" className={styles.heading}>
            Planned: a Pro version for client work
          </h2>
          <p className={styles.proText}>
            Pro would help agencies and freelancers show clients what was checked
            and fixed. It isn’t built yet. If enough people want it, it will be.
          </p>
          <dl className={styles.proList}>
            {proFeatures.map((feature) => (
              <div key={feature.name}>
                <dt>{feature.name}</dt>
                <dd>{feature.text}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.proText}>
            Planned price per year: $59 for 1 site, $149 for 5 or $299 for 25.
            This may change. Everything that is free today stays free.
          </p>
        </div>
        <AccessAuditProForm />
      </section>

      <section className="section-block" aria-labelledby="questions">
        <h2 id="questions" className={styles.heading}>
          Questions
        </h2>
        <div className={styles.faq}>
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
        <p className={styles.note}>
          New to this? Read{" "}
          <Link href="/blogs/how-to-check-wordpress-accessibility">
            how to check a WordPress site for accessibility
          </Link>
          . For help with the plugin, use the{" "}
          <a href={accessAudit.supportUrl}>support forum</a>.
        </p>
        <Actions />
      </section>
    </main>
  );
}
