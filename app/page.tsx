import Link from "next/link";
import type { Metadata } from "next";
import { AgenticDesktop } from "@/components/agentic-desktop";
import { CountUpNumber } from "@/components/count-up-number";
import { Mascot } from "@/components/mascot";
import { MotionObserver } from "@/components/motion-observer";
import { SiteHeader } from "@/components/site-header";
import { freeApis } from "@/lib/free-apis";
import { homeFeatured } from "@/lib/products";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const featureCards = [
  {
    number: "01",
    title: "A curated product house, not a random app shelf",
    body: "Neatve presents each product with the same commercial clarity: what it does, who it serves, and where to enter the live experience.",
  },
  {
    number: "02",
    title: "Five active paths into useful software",
    body: "AI workflow, operational finance, early-career learning, real-time conversation guidance, and private encrypted messaging all stay connected through one premium company layer.",
  },
  {
    number: "03",
    title: "Trust before transaction",
    body: "The site is designed to make the visitor feel oriented before any product asks them to test, install, subscribe, or buy.",
  },
  {
    number: "04",
    title: "Fast, direct product handoff",
    body: "Each route moves from brand context to a focused product brief, then into the real destination when intent becomes clear.",
  },
];

const benefitCards = [
  { value: 5, label: "Live product lines", text: "A focused portfolio instead of one crowded product." },
  { value: 0, label: "Concept-only pages", text: "Every featured product points toward a real software surface." },
  { value: 1, label: "Shared house standard", text: "One brand system compounds trust across launches." },
  { value: 24, suffix: "/7", label: "Self-guided access", text: "Visitors can explore, qualify, and enter products independently." },
];

const testimonialCards = [
  {
    focus: "First impression",
    prompt: "How the signup and first few minutes felt.",
  },
  {
    focus: "A specific result",
    prompt: "One concrete outcome — a number, a saved hour, a shipped thing.",
  },
  {
    focus: "Output quality",
    prompt: "What they thought of what Neatve actually produced.",
  },
  {
    focus: "Support experience",
    prompt: "How a real question or issue got handled.",
  },
  {
    focus: "Before vs. after",
    prompt: "What they used before, and why they switched.",
  },
  {
    focus: "Long-term use",
    prompt: "Why they're still using it months later.",
  },
];

const faqItems = [
  {
    question: "What is Neatve?",
    answer:
      "Neatve is a private software house building focused commercial products across AI workflow, finance operations, and modern learning.",
  },
  {
    question: "Are the products live?",
    answer:
      "Yes. The site is designed around live product destinations rather than a portfolio of concepts.",
  },
  {
    question: "How should visitors choose a product?",
    answer:
      "Start from the collection, read the brief that matches the problem, then open the live product when the fit is clear.",
  },
];

const liveProductStates = [
  { event: "Prompt captured", time: "Now" },
  { event: "Invoice approved", time: "2m" },
  { event: "Lesson completed", time: "5m" },
  { event: "Question answered", time: "7m" },
  { event: "Message secured", time: "9m" },
];

export default function HomePage() {
  const navLinks = [
    { href: "#features", label: "Features" },
    { href: "#products", label: "Products" },
    { href: "#benefits", label: "Benefits" },
    { href: "/company", label: "Company" },
    { href: "/contact", label: "Inquiries" },
  ];

  return (
    <main className="brand-shell">
      <MotionObserver />
      <SiteHeader tag="Private software house" navLinks={navLinks} />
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
      <section className="saas-hero" data-reveal data-motion-scene>
        <div className="hero-copy">
          <Mascot size={56} className="hero-mascot" />
          <span className="eyebrow">Welcome to Neatve</span>
          <h1>Focused software products with one calm company layer.</h1>
          <p className="lead">
            Neatve builds and presents sharp software for AI workflow,
            operational finance, early-career learning, real-time
            conversation guidance, and private encrypted messaging. Each
            product gets a clear brief, a trustworthy surface, and a direct
            path into the live experience.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/app">
              Explore products
            </Link>
            <Link className="button button-secondary" href="/contact">
              Send inquiry
            </Link>
          </div>
        </div>

        <div className="dashboard-preview" aria-label="Neatve product overview">
          <div className="dashboard-topline">
            <div className="dashboard-identity">
              <span className="dashboard-beacon" aria-hidden />
              <div>
                <small>Neatve live</small>
                <strong>Product activity</strong>
              </div>
            </div>
            <span className="live-collection-pill">
              <i aria-hidden />
              Live collection
            </span>
          </div>

          <div className="command-stage" aria-hidden>
            <span className="command-aurora" />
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

            <div className="product-node node-prompt">
              <span className="node-mark">P</span>
              <div>
                <strong>Prompt Saver Pro</strong>
                <small>Brief captured</small>
              </div>
            </div>
            <div className="product-node node-catalyst">
              <span className="node-mark">I</span>
              <div>
                <strong>Incaty</strong>
                <small>Approval synced</small>
              </div>
            </div>
            <div className="product-node node-learning">
              <span className="node-mark">A</span>
              <div>
                <strong>AlgoDesk</strong>
                <small>Progress saved</small>
              </div>
            </div>
            <div className="product-node node-chat">
              <span className="node-mark">T</span>
              <div>
                <strong>Turn Q → Text</strong>
                <small>Guidance sent</small>
              </div>
            </div>
            <div className="product-node node-whisper">
              <span className="node-mark">W</span>
              <div>
                <strong>Whisper</strong>
                <small>Message secured</small>
              </div>
            </div>

            <div className="handoff-toast">
              <span>✓</span>
              <div>
                <strong>Live handoff complete</strong>
                <small>Neatve → product workspace</small>
              </div>
            </div>
          </div>

          <div className="dashboard-cards">
            {homeFeatured.map((product, index) => (
              <Link
                key={product.slug}
                href={product.route}
                className={`dashboard-card dashboard-card-${index + 1}`}
              >
                <span className="dashboard-card-signal" style={{ background: product.accent }} />
                <div className="dashboard-card-copy">
                  <strong>{product.name}</strong>
                  <small>{product.category}</small>
                </div>
                <div className="dashboard-card-event">
                  <strong>{liveProductStates[index]?.event}</strong>
                  <small>{liveProductStates[index]?.time}</small>
                </div>
              </Link>
            ))}
          </div>

          <div className="rating-strip">
            <span className="stream-label"><i /> Product stream</span>
            <div className="stream-track" aria-hidden>
              <span>Prompt saved</span>
              <b>→</b>
              <span>Invoice cleared</span>
              <b>→</b>
              <span>Lesson passed</span>
              <b>→</b>
              <span>Question answered</span>
              <b>→</b>
              <span>Message secured</span>
            </div>
          </div>
        </div>
      </section>

      <section className="logo-strip" aria-label="Neatve product categories" data-reveal>
        {["AI Workflow", "Finance Operations", "Modern Learning", "Conversation Intelligence", "Private Messaging", "Product Launch", "Commercial Clarity"].map((item) => (
          <span key={item}>{item}</span>
        ))}
      </section>

      <section
        className="section-block product-cinema"
        aria-label="Animated Neatve product experiences"
        data-reveal
        data-motion-scene
      >
        <div className="section-intro">
          <span className="section-number">00</span>
          <span className="section-kicker">Products in motion</span>
          <h2>See useful work move from open to done.</h2>
          <p>
            Each scene mirrors a real product moment: an invoice becomes ready
            for approval, a valuable prompt gets captured, and a learner sees
            progress turn into confidence.
          </p>
        </div>

        <div className="cinema-grid">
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
                <h3>From document to decision.</h3>
              </div>
              <p>Details surface, checks resolve, and approval lands in one calm flow.</p>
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
                <h3>Keep the work worth repeating.</h3>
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
                <h3>Make progress feel visible.</h3>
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
                <h3>Stay present. Never lose the thread.</h3>
              </div>
              <p>Live speech becomes grounded text guidance while attention stays on the conversation.</p>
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
                <h3>Say it once. Keep it private.</h3>
              </div>
              <p>End-to-end encrypted conversations with a calm, minimal interface built for people who already trust each other.</p>
            </div>
          </article>
        </div>
      </section>

      <section id="features" className="section-block split-section" data-reveal>
        <div className="section-intro">
          <span className="section-number">01</span>
          <span className="section-kicker">Features</span>
          <h2>Everything feels organized before the visitor ever leaves Neatve.</h2>
          <p>
            The company site works like a central product command layer: simple
            enough to understand quickly, polished enough to trust, and direct
            enough to move visitors into action.
          </p>
        </div>
        <div className="feature-grid">
          {featureCards.map((card) => (
            <article key={card.title} className="feature-card">
              <span>{card.number}</span>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="benefits" className="section-block benefits-section" data-reveal>
        <div className="section-head">
          <div>
            <span className="section-number">02</span>
            <span className="section-kicker">Benefits</span>
            <h2>Why the Neatve layer matters.</h2>
          </div>
          <Link className="button button-ghost" href="/company">
            Read company profile
          </Link>
        </div>
        <div className="benefit-grid">
          {benefitCards.map((benefit) => (
            <article key={benefit.label} className="benefit-card">
              <strong>
                <CountUpNumber end={benefit.value} suffix={benefit.suffix} />
              </strong>
              <span>{benefit.label}</span>
              <p>{benefit.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="products" className="section-block products-showcase" data-reveal>
        <div className="section-intro centered">
          <span className="section-number">03</span>
          <span className="section-kicker">Products</span>
          <h2>Five product routes. One coherent house.</h2>
          <p>
            Browse the collection here, then continue into the live product
            environment when the use case matches the work in front of you.
          </p>
        </div>
        <div className="product-grid">
          {homeFeatured.map((product) => (
            <article key={product.slug} className="product-card">
              <span className="product-signal" style={{ background: product.accent }} aria-hidden />
              <p className="product-meta">
                {product.category} <span>{product.status}</span>
              </p>
              <h3>{product.name}</h3>
              <p className="product-label">{product.label}</p>
              <p className="product-summary">{product.summary}</p>
              <ul className="chip-row">
                {product.metrics.map((metric) => (
                  <li key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </li>
                ))}
              </ul>
              <div className="card-actions">
                <Link className="button button-primary" href={product.route}>
                  View brief
                </Link>
                <a className="button button-secondary" href={product.launch.href} target="_blank" rel="noreferrer">
                  Open product
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block why-section" data-reveal>
        <div className="why-panel">
          <span className="section-number">04</span>
          <span className="section-kicker">Why Neatve</span>
          <h2>More clarity. Less friction. Better product handoffs.</h2>
          <p>
            Neatve exists to make commercial software feel easier to evaluate.
            The site does not overload visitors with noise; it frames each
            product, explains the promise, and hands off to the real app.
          </p>
          <div className="check-list">
            <span>Premium first impression</span>
            <span>Clear collection structure</span>
            <span>Direct live product access</span>
          </div>
        </div>
        <div className="story-panel">
          <h3>Designed for focused commercial products</h3>
          <p>
            The portfolio can grow without losing trust because every product
            inherits the same company-level language, design discipline, and
            route into action.
          </p>
          <Link className="button button-secondary" href="/app">
            Browse collection
          </Link>
        </div>
      </section>

      <section className="section-block testimonials-section" data-reveal>
        <div className="section-intro centered">
          <span className="section-number">05</span>
          <span className="section-kicker">Voices</span>
          <h2>What customers will be able to say.</h2>
          <p>
            Real testimonials go here as they come in. Each slot below is a
            placeholder showing the kind of feedback that belongs in it —
            not a live quote yet.
          </p>
        </div>
        <div className="testimonial-grid">
          {testimonialCards.map((card, index) => (
            <article key={card.focus} className="testimonial-card">
              <div className="testimonial-card-head">
                <Mascot size={40} animated={false} wave={index % 3 === 0} />
                <span className="testimonial-badge">Sample</span>
              </div>
              <p className="testimonial-focus">{card.focus}</p>
              <p className="testimonial-prompt">{card.prompt}</p>
              <p className="testimonial-attribution">Customer name — role</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block faq-section" data-reveal>
        <div className="section-intro">
          <span className="section-number">06</span>
          <span className="section-kicker">FAQ</span>
          <h2>Everything you need to know upfront.</h2>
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

      <section className="section-block cta-band" data-reveal>
        <div>
          <span className="section-kicker">Get started</span>
          <h2>Ready to choose the product that matches your next move?</h2>
          <p>
            Start from the collection, evaluate the brief, then enter the live
            product when the fit is obvious.
          </p>
        </div>
        <Link className="button button-primary" href="/app">
          Enter the collection
        </Link>
      </section>

      <section className="section-block developer-guide-band" data-reveal>
        <div>
          <span className="section-kicker">Developer Guide</span>
          <h2>Free APIs and clean developer starting points.</h2>
          <p>
            Open the developer documentation for the Neatve CLI, animated API
            picker, live JSON fetching, and a curated shelf of free public data
            sources developers can use in demos and product experiments.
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
