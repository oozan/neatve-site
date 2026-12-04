import Link from "next/link";
import type { Metadata } from "next";
import { AgenticDesktop } from "@/components/agentic-desktop";
import { Mascot } from "@/components/mascot";
import { MotionObserver } from "@/components/motion-observer";
import { SiteHeader } from "@/components/site-header";
import { freeApis } from "@/lib/free-apis";
import { homeFeatured } from "@/lib/products";
import styles from "./home.module.css";

const title = "Neatve | Simple software for everyday jobs";
const description =
  "Six small products that each do one job: check a WordPress site for accessibility, approve invoices, save AI prompts, prepare for coding interviews and more. Free to try.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    title,
    description,
    url: "https://neatve.com",
    siteName: "Neatve",
    images: [
      { url: "/brand/neatve-mark.png", width: 512, height: 512, alt: "Neatve mark" },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/brand/neatve-mark.png"],
  },
  alternates: {
    canonical: "/",
  },
};

const faqItems = [
  {
    question: "What is Neatve?",
    answer:
      "Neatve is a small software company. It makes and runs all the products on this page.",
  },
  {
    question: "Can I use the products today?",
    answer:
      "Yes. Each one has a link that takes you straight to it. Turn questions to Text and Whisper are in early access, so they are still changing.",
  },
  {
    question: "What do they cost?",
    answer:
      "You can start with every product for free. The WordPress plugin is completely free, and some of the others have a paid plan or a one-time payment for more.",
  },
  {
    question: "How do I get help?",
    answer:
      "Send a message from the contact page and say which product it is about.",
  },
];

export default function HomePage() {
  const navLinks = [
    { href: "#products", label: "Products" },
    { href: "/blogs", label: "Blog" },
    { href: "/company", label: "Company" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <main className="brand-shell">
      <MotionObserver />
      <SiteHeader tag="Software company" navLinks={navLinks} />
      <AgenticDesktop />

      <div className="normal-homepage">
        <div className="page-bubbles page-bubbles-left" aria-hidden>
          <span className="cinema-bubble cinema-bubble-1"><Mascot size={22} /></span>
          <span className="cinema-bubble cinema-bubble-2"><Mascot size={30} /></span>
          <span className="cinema-bubble cinema-bubble-3"><Mascot size={18} /></span>
          <span className="cinema-bubble cinema-bubble-4"><Mascot size={34} /></span>
          <span className="cinema-bubble cinema-bubble-5"><Mascot size={24} /></span>
          <span className="cinema-bubble cinema-bubble-6"><Mascot size={26} /></span>
        </div>
        <div className="page-bubbles page-bubbles-right" aria-hidden>
          <span className="cinema-bubble cinema-bubble-7"><Mascot size={32} /></span>
          <span className="cinema-bubble cinema-bubble-8"><Mascot size={20} /></span>
          <span className="cinema-bubble cinema-bubble-9"><Mascot size={28} /></span>
          <span className="cinema-bubble cinema-bubble-10"><Mascot size={24} /></span>
          <span className="cinema-bubble cinema-bubble-11"><Mascot size={36} /></span>
          <span className="cinema-bubble cinema-bubble-12"><Mascot size={22} /></span>
        </div>
      <section className={`saas-hero ${styles.hero}`} data-reveal data-motion-scene>
        <div className="hero-copy">
          <Mascot size={56} className="hero-mascot" />
          <h1>Simple software for everyday jobs</h1>
          <p className="lead">
            Neatve makes six small products. Each one does one job, from fixing a
            WordPress site to approving invoices. You can try them all for free.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#products">
              See all six products
            </Link>
            <Link className="button button-secondary" href="/contact">
              Ask a question
            </Link>
          </div>
        </div>

        <nav
          className={`dashboard-preview ${styles.picker}`}
          aria-labelledby="picker-heading"
        >
          <div className="dashboard-topline">
            <div className="dashboard-identity">
              <span className="dashboard-beacon" aria-hidden />
              <h2 id="picker-heading">What do you want to do?</h2>
            </div>
          </div>

          <div className={`command-stage ${styles.stage}`} aria-hidden>
            <span className="command-aurora" />
            <span className={`signal-route ${styles.routeAccess}`}><i /></span>
            <span className="signal-route route-prompt"><i /></span>
            <span className="signal-route route-catalyst"><i /></span>
            <span className="signal-route route-learning"><i /></span>
            <span className="signal-route route-chat"><i /></span>
            <span className="signal-route route-whisper"><i /></span>

            <div className="command-core">
              <i />
              <b />
              <span>N</span>
              <small>Neatve</small>
              <em className="core-sparkle core-sparkle-a" />
              <em className="core-sparkle core-sparkle-b" />
              <span className="core-wave-mascot">
                <Mascot size={38} wave />
              </span>
            </div>

            <div className={`product-node ${styles.nodeAccess}`}>
              <span className="node-mark">A</span>
              <div>
                <strong>Access Audit</strong>
                <small>Problem fixed</small>
              </div>
            </div>
            <div className="product-node node-prompt">
              <span className="node-mark">P</span>
              <div>
                <strong>Prompt Saver Pro</strong>
                <small>Prompt saved</small>
              </div>
            </div>
            <div className="product-node node-catalyst">
              <span className="node-mark">I</span>
              <div>
                <strong>Incaty</strong>
                <small>Invoice approved</small>
              </div>
            </div>
            <div className="product-node node-learning">
              <span className="node-mark">A</span>
              <div>
                <strong>AlgoDesk</strong>
                <small>Lesson passed</small>
              </div>
            </div>
            <div className="product-node node-chat">
              <span className="node-mark">T</span>
              <div>
                <strong>Turn Q → Text</strong>
                <small>Answer ready</small>
              </div>
            </div>
            <div className="product-node node-whisper">
              <span className="node-mark">W</span>
              <div>
                <strong>Whisper</strong>
                <small>Message sent</small>
              </div>
            </div>
          </div>

          <ul className="dashboard-cards">
            {homeFeatured.map((product) => (
              <li key={product.slug}>
                <Link href={product.route} className="dashboard-card">
                  <span
                    className="dashboard-card-signal"
                    style={{ background: product.accent }}
                    aria-hidden
                  />
                  <span className="dashboard-card-copy">
                    <strong>{product.plain.need}</strong>
                    <small>{product.name}</small>
                  </span>
                  <i aria-hidden>→</i>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <section
        id="products"
        className="section-block"
        aria-labelledby="products-heading"
        data-reveal
      >
        <h2 id="products-heading" className={styles.productsHeading}>What each product does</h2>
        <div className="product-grid">
          {homeFeatured.map((product) => (
            <article key={product.slug} className={`product-card ${styles.card}`}>
              <span className="product-signal" style={{ background: product.accent }} aria-hidden />
              <h3>{product.name}</h3>
              <p>{product.plain.does}</p>
              <dl>
                <div>
                  <dt>For</dt>
                  <dd>{product.plain.who}</dd>
                </div>
                <div>
                  <dt>Price</dt>
                  <dd>{product.plain.price}</dd>
                </div>
              </dl>
              <div className="card-actions">
                <Link
                  className="button button-primary"
                  href={product.route}
                  aria-label={`Learn more about ${product.name}`}
                >
                  Learn more
                </Link>
                <a
                  className="button button-secondary"
                  href={product.launch.href}
                  aria-label={`Open ${product.name}`}
                >
                  Open it
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="section-block product-cinema"
        aria-label="Animated Neatve product experiences"
        data-reveal
        data-motion-scene
      >
        <div className="section-intro">
          <h2>See how they work</h2>
          <p>
            A short animation of each product, with made-up examples.
          </p>
        </div>

        <div className="cinema-grid">
          <article className={`cinema-card cinema-card-wide ${styles.auditCard}`}>
            <div className="scene-window-bar">
              <div className="scene-window-dots" aria-hidden>
                <span />
                <span />
                <span />
              </div>
              <span className="scene-window-title">Neatve Access Audit · Page check</span>
            </div>
            <div className={styles.auditScene} aria-hidden>
              <div className="scene-ambient-glow" />
              <div className={styles.auditPage}>
                <div className={styles.auditPhoto}>
                  <span className={styles.auditAlt}>“Fern on a sunny table”</span>
                  <b className={`${styles.auditMark} ${styles.fix1}`}>1</b>
                </div>
                <strong>Fern Café</strong>
                <p className={styles.auditPale}>
                  Fresh coffee and quiet tables, every day.
                  <b className={`${styles.auditMark} ${styles.fix2}`}>2</b>
                </p>
                <p className={styles.auditLink}>
                  <span className={styles.linkBefore}>Click here</span>
                  <span className={styles.linkAfter}>See opening hours</span>
                  <b className={`${styles.auditMark} ${styles.fix3}`}>3</b>
                </p>
                <i className={styles.auditScan} />
              </div>
              <div className={styles.auditPanel}>
                <div className={styles.auditScore}>
                  <span>Score</span>
                  <span className={styles.scoreStack}>
                    <b className={styles.scoreBefore}>77</b>
                    <b className={styles.scoreAfter}>100</b>
                  </span>
                </div>
                <div className={`${styles.auditRow} ${styles.row1}`}>
                  <i />
                  Describe the photo
                </div>
                <div className={`${styles.auditRow} ${styles.row2}`}>
                  <i />
                  Make pale text darker
                </div>
                <div className={`${styles.auditRow} ${styles.row3}`}>
                  <i />
                  Say where the link goes
                </div>
              </div>
              <span className="mascot-cameo mascot-cheer-slot">
                <Mascot size={42} wave />
              </span>
            </div>
            <div className="cinema-caption">
              <div>
                <span>WordPress</span>
                <h3>Access Audit: fix your site</h3>
              </div>
              <p>It finds what is hard to use on a page and helps you fix it.</p>
            </div>
          </article>

          <article className="cinema-card cinema-card-featured" aria-label="Animated invoice approval workflow">
            <div className="scene-window-bar">
              <div className="scene-window-dots" aria-hidden>
                <span />
                <span />
                <span />
              </div>
              <span className="scene-window-title">Incaty · Invoice review</span>
              <span className="scene-live-badge">Live</span>
            </div>
            <div className="invoice-scene">
              <div className="scene-ambient-glow" aria-hidden />
              <div className="invoice-upload-tray" aria-hidden>
                <span className="upload-thumb" />
                <div>
                  <strong>Invoice_1048.pdf</strong>
                  <small>2 pages · ready to review</small>
                </div>
                <span className="upload-progress">
                  <i />
                </span>
              </div>
              <div className="invoice-document">
                <span className="paper-corner" aria-hidden />
                <div className="invoice-brand-row">
                  <span className="invoice-logo">N</span>
                  <div>
                    <strong>Northstar Studio</strong>
                    <small>Invoice #1048</small>
                  </div>
                </div>
                <div className="invoice-total">
                  <small>Total due</small>
                  <strong>€4,280.00</strong>
                </div>
                <div className="invoice-lines">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="invoice-meta-grid">
                  <span>VAT</span>
                  <strong>€856</strong>
                  <span>Terms</span>
                  <strong>Net 14</strong>
                </div>
                <div className="invoice-signature">
                  <span />
                  <small>Matched to purchase order</small>
                </div>
                <div className="invoice-scanline" aria-hidden />
                <div className="invoice-stamp" aria-hidden>Matched</div>
              </div>

              <div className="extraction-panel">
                <div className="extraction-heading">
                  <div>
                    <span className="scene-label">Extracted details</span>
                    <small>Checked moments ago</small>
                  </div>
                  <span className="reviewer-avatar" aria-hidden>MK</span>
                </div>
                <div className="extraction-row row-vendor">
                  <span>Vendor</span>
                  <strong>Northstar Studio</strong>
                </div>
                <div className="extraction-row row-amount">
                  <span>Amount</span>
                  <strong>€4,280.00</strong>
                </div>
                <div className="extraction-row row-date">
                  <span>Due date</span>
                  <strong>28 Jun</strong>
                </div>
                <div className="review-verdict">
                  <div className="confidence-orbit" aria-hidden>
                    <i />
                    <strong>98</strong>
                    <small>%</small>
                  </div>
                  <div className="verdict-copy">
                    <span>Review complete</span>
                    <strong>Ready for approval</strong>
                    <small>3 fields matched · no duplicates</small>
                  </div>
                  <span className="verdict-pulse" aria-hidden />
                </div>
                <div className="approval-button">
                  <span className="approval-check">✓</span>
                  <span className="approval-copy">
                    <span className="approval-ready">Approve invoice</span>
                    <span className="approval-done">Approved</span>
                  </span>
                </div>
              </div>

              <div className="sync-toast invoice-sync-toast" aria-hidden>
                <span className="sync-toast-icon">✓</span>
                <div>
                  <strong>Approval synced</strong>
                  <small>Finance workspace · now</small>
                </div>
              </div>
              <div className="audit-event" aria-hidden>
                <span className="audit-avatar">MK</span>
                <div>
                  <strong>Mika approved this invoice</strong>
                  <small>Audit trail updated · 09:42</small>
                </div>
              </div>
              <div className="review-timeline" aria-hidden>
                <span />
                <strong>Received</strong>
                <span />
                <strong>Checked</strong>
                <span />
                <strong>Approved</strong>
              </div>
              <span className="click-ring invoice-click" aria-hidden />
              <span className="scene-cursor invoice-cursor" aria-hidden />
              <span className="mascot-cameo mascot-cheer-slot" aria-hidden>
                <Mascot size={44} wave />
              </span>
            </div>
            <div className="cinema-caption">
              <div>
                <span>Operational finance</span>
                <h3>Incaty: approve invoices</h3>
              </div>
              <p>Upload an invoice, check the details and approve it.</p>
            </div>
          </article>

          <article className="cinema-card" aria-label="Animated prompt capture workflow">
            <div className="scene-window-bar">
              <div className="scene-window-dots" aria-hidden>
                <span />
                <span />
                <span />
              </div>
              <span className="scene-window-title">Prompt Saver Pro · Capture</span>
            </div>
            <div className="prompt-scene">
              <div className="scene-ambient-glow" aria-hidden />
              <div className="prompt-workspace">
                <div className="prompt-toolbar" aria-hidden>
                  <span />
                  <strong>Launch brief draft</strong>
                  <small>Today</small>
                </div>
                <span className="scene-label">AI workspace</span>
                <div className="prompt-message">
                  Turn these <mark>research notes</mark> into a clear launch brief
                  <span className="prompt-caret" aria-hidden />
                </div>
                <div className="prompt-response">
                  <span className="response-line response-line-one">
                    Lead with the operational win.
                  </span>
                  <span className="response-line response-line-two">
                    Make calm approvals the story.
                  </span>
                  <span className="response-thinking" aria-hidden>
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="response-meta" aria-hidden>
                  <span className="workspace-avatar">N</span>
                  <small>Drafted in 3.2 seconds</small>
                  <kbd>⌘ ↵</kbd>
                </div>
                <div className="source-card" aria-hidden>
                  <span>3 notes attached</span>
                  <strong>Research, pricing, audience</strong>
                </div>
              </div>
              <div className="capture-drawer">
                <span className="capture-icon">↗</span>
                <div>
                  <strong>Save useful prompt</strong>
                  <small>Launch research / Briefs</small>
                </div>
                <div className="drawer-tags" aria-hidden>
                  <span>Reusable</span>
                  <span>High signal</span>
                </div>
                <div className="capture-action" aria-hidden>
                  <span>⌘ S</span>
                  <strong>Save prompt</strong>
                </div>
                <span className="saved-state">✓ Saved</span>
              </div>
              <div className="sync-toast prompt-sync-toast" aria-hidden>
                <span className="sync-toast-icon">✓</span>
                <div>
                  <strong>Added to Prompt Saver Pro</strong>
                  <small>Private collection · now</small>
                </div>
              </div>
              <span className="click-ring prompt-click" aria-hidden />
              <span className="scene-cursor prompt-cursor" aria-hidden />
              <span className="mascot-cameo mascot-peek-slot" aria-hidden>
                <Mascot size={42} />
              </span>
            </div>
            <div className="cinema-caption compact">
              <div>
                <span>AI workflow</span>
                <h3>Prompt Saver Pro: keep good prompts</h3>
              </div>
            </div>
          </article>

          <article className="cinema-card" aria-label="Animated learning progress workflow">
            <div className="scene-window-bar">
              <div className="scene-window-dots" aria-hidden>
                <span />
                <span />
                <span />
              </div>
              <span className="scene-window-title">AlgoDesk · Lesson</span>
            </div>
            <div className="learning-scene">
              <div className="scene-ambient-glow" aria-hidden />
              <div className="lesson-sidebar">
                <span className="lesson-step step-complete">✓</span>
                <span className="lesson-rail" />
                <span className="lesson-step step-active">2</span>
                <span className="lesson-rail" />
                <span className="lesson-step">3</span>
              </div>
              <div className="lesson-coach-card" aria-hidden>
                <span className="coach-avatar">N</span>
                <div>
                  <strong>Nice structure</strong>
                  <small>One small cleanup left</small>
                </div>
              </div>
              <div className="code-card">
                <div className="editor-toolbar" aria-hidden>
                  <span className="editor-dot" />
                  <strong>progress.ts</strong>
                  <small>● saved</small>
                </div>
                <span className="scene-label">Challenge</span>
                <div className="editor-lines" aria-hidden>
                  <div className="editor-line editor-line-one">
                    <span>12</span>
                    <p><i>const</i> progress = practice</p>
                  </div>
                  <div className="editor-line editor-line-two">
                    <span>13</span>
                    <p>&nbsp;&nbsp;.map(build)<b>;</b><em /></p>
                  </div>
                </div>
                <div className="test-result">
                  <span>✓</span>
                  <div>
                    <strong>All checks passed</strong>
                    <small>3 tests · 0.8s</small>
                  </div>
                </div>
              </div>
              <div className="success-burst" aria-hidden>
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="progress-toast">
                <span className="progress-ring">72%</span>
                <div>
                  <strong>Lesson complete</strong>
                  <small>Your progress is saved</small>
                </div>
              </div>
              <span className="click-ring learning-click" aria-hidden />
              <span className="scene-cursor learning-cursor" aria-hidden />
              <span className="mascot-cameo mascot-spin-slot" aria-hidden>
                <Mascot size={44} />
              </span>
            </div>
            <div className="cinema-caption compact">
              <div>
                <span>Modern learning</span>
                <h3>AlgoDesk: practise for interviews</h3>
              </div>
            </div>
          </article>

          <article className="cinema-card cinema-card-wide" aria-label="Animated live conversation guidance workflow">
            <div className="scene-window-bar">
              <div className="scene-window-dots" aria-hidden>
                <span />
                <span />
                <span />
              </div>
              <span className="scene-window-title">Turn questions to Text · Live guidance</span>
              <span className="scene-live-badge">Live</span>
            </div>
            <div className="voice-scene">
              <div className="scene-ambient-glow" aria-hidden />
              <div className="prompt-workspace">
                <div className="prompt-toolbar" aria-hidden>
                  <span />
                  <strong>Live conversation</strong>
                  <small>Listening</small>
                </div>
                <div className="voice-waveform" aria-hidden>
                  <i /><i /><i /><i /><i /><i /><i /><i />
                </div>
                <div className="prompt-message">
                  “What&rsquo;s our <mark>runway</mark> if we slow hiring next
                  quarter?”
                  <span className="prompt-caret" aria-hidden />
                </div>
                <div className="prompt-response">
                  <span className="response-line response-line-one">
                    Twelve months at the current burn.
                  </span>
                  <span className="response-line response-line-two">
                    Sixteen if hiring pauses through Q3.
                  </span>
                  <span className="response-thinking" aria-hidden>
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="response-meta" aria-hidden>
                  <span className="workspace-avatar">T</span>
                  <small>Grounded in 1.1 seconds</small>
                  <kbd>⌘ ↵</kbd>
                </div>
              </div>
              <div className="capture-drawer voice-consent-drawer">
                <span className="capture-icon">🔒</span>
                <div>
                  <strong>Private by default</strong>
                  <small>Consent-based capture</small>
                </div>
                <div className="drawer-tags" aria-hidden>
                  <span>Account-protected</span>
                  <span>Local preferences</span>
                </div>
                <div className="capture-action" aria-hidden>
                  <span>Review</span>
                  <strong>Keep response</strong>
                </div>
                <span className="saved-state">✓ Confirmed</span>
              </div>
              <div className="sync-toast voice-sync-toast" aria-hidden>
                <span className="sync-toast-icon">✓</span>
                <div>
                  <strong>Saved to workspace</strong>
                  <small>Turn questions to Text · now</small>
                </div>
              </div>
              <span className="click-ring voice-click" aria-hidden />
              <span className="scene-cursor voice-cursor" aria-hidden />
              <span className="mascot-cameo mascot-peek-slot" aria-hidden>
                <Mascot size={42} />
              </span>
            </div>
            <div className="cinema-caption">
              <div>
                <span>Conversation intelligence</span>
                <h3>Turn questions to Text: get help as you talk</h3>
              </div>
              <p>It hears a question and suggests an answer in text.</p>
            </div>
          </article>

          <article className="cinema-card cinema-card-wide cinema-card-whisper" aria-label="Animated encrypted messaging workflow">
            <div className="scene-window-bar">
              <div className="scene-window-dots" aria-hidden>
                <span />
                <span />
                <span />
              </div>
              <span className="scene-window-title">Whisper · Encrypted chat</span>
              <span className="scene-live-badge">Live</span>
            </div>
            <div className="voice-scene">
              <div className="scene-ambient-glow" aria-hidden />
              <div className="prompt-workspace">
                <div className="prompt-toolbar" aria-hidden>
                  <span />
                  <strong>Direct message</strong>
                  <small>Encrypted</small>
                </div>
                <div className="prompt-message">
                  &ldquo;Can you send the signed contract by end of
                  day?&rdquo;
                  <span className="prompt-caret" aria-hidden />
                </div>
                <div className="prompt-response">
                  <span className="response-line response-line-one">
                    Sent. End-to-end encrypted.
                  </span>
                  <span className="response-line response-line-two">
                    Only you and Jordan can read this thread.
                  </span>
                  <span className="response-thinking" aria-hidden>
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="response-meta" aria-hidden>
                  <span className="workspace-avatar">W</span>
                  <small>Delivered in 0.4 seconds</small>
                  <kbd>⌘ ↵</kbd>
                </div>
              </div>
              <div className="capture-drawer whisper-consent-drawer">
                <span className="capture-icon">🔒</span>
                <div>
                  <strong>Private by design</strong>
                  <small>End-to-end encrypted</small>
                </div>
                <div className="drawer-tags" aria-hidden>
                  <span>Protected hash</span>
                  <span>No plaintext storage</span>
                </div>
                <div className="capture-action" aria-hidden>
                  <span>Review</span>
                  <strong>Keep thread</strong>
                </div>
                <span className="saved-state">✓ Confirmed</span>
              </div>
              <div className="sync-toast whisper-sync-toast" aria-hidden>
                <span className="sync-toast-icon">✓</span>
                <div>
                  <strong>Message delivered</strong>
                  <small>Whisper · now</small>
                </div>
              </div>
              <span className="click-ring whisper-click" aria-hidden />
              <span className="scene-cursor whisper-cursor" aria-hidden />
              <span className="mascot-cameo mascot-peek-slot" aria-hidden>
                <Mascot size={42} />
              </span>
            </div>
            <div className="cinema-caption">
              <div>
                <span>Private messaging</span>
                <h3>Whisper: chat privately</h3>
              </div>
              <p>A quiet chat for people who already know each other.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="section-block faq-section" data-reveal>
        <div className="section-intro">
          <h2>Questions</h2>
        </div>
        <div className="faq-list">
          {faqItems.map((item) => (
            <article key={item.question} className="faq-item">
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block developer-guide-band" data-reveal>
        <div>
          <h2>For developers: free APIs</h2>
          <p>
            A list of free public APIs you can use in your own projects, and a
            small command-line tool to try them.
          </p>
        </div>
        <div className="developer-mini-console" aria-hidden>
          <span>copy endpoint → build faster</span>
          <strong>{freeApis.length} free/free-tier APIs ready</strong>
        </div>
        <Link className="button button-primary" href="/dev">
          Open developer guide
        </Link>
      </section>
      </div>
    </main>
  );
}
