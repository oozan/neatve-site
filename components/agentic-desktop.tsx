"use client";

import Image from "next/image";
import type { CSSProperties, FormEvent } from "react";
import { useMemo, useState } from "react";
import { archiveDocuments } from "@/lib/archive";

type DesktopSegment = {
  id: string;
  label: string;
  icon: string;
  accent: string;
  eyebrow: string;
  title: string;
  body: string;
  status: string;
  bullets: string[];
  stats: { label: string; value: string }[];
};

type InquiryState = "idle" | "submitting" | "success" | "error";

const desktopSegments: DesktopSegment[] = [
  {
    id: "home",
    label: "Home",
    icon: "N",
    accent: "#d8ecfb",
    eyebrow: "Studio layer",
    title: "Neatve is a product desktop, not a brochure.",
    body: "Agentic mode turns the company site into a working surface. Pick a desktop icon and the center window changes context without losing the Neatve layer.",
    status: "Live desktop",
    bullets: ["One house shell", "Live product rooms", "Fast visual scanning"],
    stats: [
      { label: "Products", value: "5" },
      { label: "Concept pages", value: "0" },
      { label: "House standard", value: "1" },
    ],
  },
  {
    id: "products",
    label: "Products",
    icon: "▦",
    accent: "#d3eafa",
    eyebrow: "Live apps",
    title: "Five focused products inside one calm system.",
    body: "Prompt Saver Pro, Incaty, AlgoDesk, Turn questions to Text, and Whisper each get a desktop slot with a clear role, status, and view inside this workspace.",
    status: "5 rooms online",
    bullets: [
      "Prompt Saver Pro · AI workflow",
      "Incaty · Finance operations",
      "AlgoDesk · Technical interview prep",
      "Turn questions to Text · Conversation intelligence",
      "Whisper · Private messaging",
    ],
    stats: [
      { label: "Prompt Saver", value: "AI" },
      { label: "Incaty", value: "Ops" },
      { label: "AlgoDesk", value: "Learn" },
      { label: "Turn Q2T", value: "Talk" },
      { label: "Whisper", value: "Private" },
    ],
  },
  {
    id: "method",
    label: "Method",
    icon: "↳",
    accent: "#e6f4ff",
    eyebrow: "Launch discipline",
    title: "Every product gets a brief before it asks for action.",
    body: "The method is simple: explain the work, show the trust signals, then hand the visitor into the live product when intent is clear.",
    status: "Brief first",
    bullets: ["Clear commercial purpose", "Low-noise evaluation", "Direct product handoff"],
    stats: [
      { label: "Brief", value: "01" },
      { label: "Trust", value: "02" },
      { label: "Handoff", value: "03" },
    ],
  },
  {
    id: "benefits",
    label: "Benefits",
    icon: "★",
    accent: "#cfe3f2",
    eyebrow: "Why it matters",
    title: "More orientation, less friction, better decisions.",
    body: "Agentic mode makes the site feel like something you can operate. Normal mode stays polished and editorial. Both lead to the same products.",
    status: "Decision ready",
    bullets: ["Faster discovery", "More memorable brand", "Cleaner product navigation"],
    stats: [
      { label: "Discovery", value: "Fast" },
      { label: "Noise", value: "Low" },
      { label: "Handoff", value: "Clear" },
    ],
  },
  {
    id: "developer",
    label: "Dev Guide",
    icon: "⌘",
    accent: "#daeefb",
    eyebrow: "Developer shelf",
    title: "Install Neatve CLI and explore 150 APIs.",
    body: "The developer guide stays available as its own desktop icon because the CLI has become a meaningful part of the Neatve surface.",
    status: "CLI ready",
    bullets: ["npm install -g neatve", "Animated API picker", "Live JSON fetches"],
    stats: [
      { label: "CLI", value: "0.3" },
      { label: "APIs", value: "150" },
      { label: "Fetch", value: "JSON" },
    ],
  },
  {
    id: "future",
    label: "2030 Brief",
    icon: "30",
    accent: "#e3f1fb",
    eyebrow: "Agentic future",
    title: "How to stay useful in the 2030 agentic world.",
    body: "The useful worker of 2030 will not compete with agents by clicking faster. They will set direction, verify outputs, design workflows, and know when human taste matters.",
    status: "Training room",
    bullets: ["Write better briefs than prompts", "Verify agent work with evidence", "Design workflows, not tasks"],
    stats: [
      { label: "Skill", value: "Brief" },
      { label: "Edge", value: "Taste" },
      { label: "Habit", value: "Verify" },
    ],
  },
  {
    id: "company",
    label: "Company",
    icon: "◎",
    accent: "#d6e8f5",
    eyebrow: "Private software house",
    title: "A company layer that compounds trust across launches.",
    body: "Neatve is structured so every product benefits from the same visual language, positioning, and path into action.",
    status: "House layer",
    bullets: ["Shared standards", "Premium first impression", "Expandable product house"],
    stats: [
      { label: "Brand", value: "Calm" },
      { label: "Launches", value: "More" },
      { label: "Trust", value: "High" },
    ],
  },
  {
    id: "inquiries",
    label: "Inquiries",
    icon: "@",
    accent: "#dceffc",
    eyebrow: "Private line",
    title: "Open a direct path when the fit is clear.",
    body: "Questions, partnerships, product context, and rollout requests all flow through one inquiry surface.",
    status: "Private inbox",
    bullets: ["Product questions", "Partnerships", "Rollout context"],
    stats: [
      { label: "Reply", value: "Human" },
      { label: "Context", value: "Safe" },
      { label: "Flow", value: "Direct" },
    ],
  },
  {
    id: "archive",
    label: "Archive",
    icon: "□",
    accent: "#e8f4fc",
    eyebrow: "Reading shelf",
    title: "Archive useful references, not noise.",
    body: "The archive keeps compact source material visitors can actually read. Start with the Domo data report, then connect it to product, analytics, and agentic workflow thinking.",
    status: "1 PDF ready",
    bullets: ["Readable PDF shelf", "Data behavior context", "Useful product background"],
    stats: [
      { label: "PDFs", value: "1" },
      { label: "Pages", value: "7" },
      { label: "Size", value: "1.7 MB" },
    ],
  },
];

const productRooms = [
  {
    id: "prompt-saver-pro",
    name: "Prompt Saver Pro",
    category: "AI workflow",
    status: "Brief room",
    metric: "Ideas sharpened",
    url: "https://addons.mozilla.org/en-US/firefox/addon/prompt-saver-pro/",
    summary: "Turn messy product ideas into clear launch briefs, positioning, and next-step prompts.",
    signal: "Idea → brief → execution",
    details: ["Offer spine", "Audience angle", "Launch copy"],
  },
  {
    id: "incaty",
    name: "Incaty",
    category: "Finance ops",
    status: "Invoice engine",
    metric: "Structured review flow",
    url: "https://incaty.neatve.com",
    summary: "Capture invoice streams, extract the important fields, and prepare approvals without making the user leave this room.",
    signal: "Upload → extract → approve",
    details: ["Vendor detection", "Amount checks", "Approval trail"],
  },
  {
    id: "algodesk",
    name: "AlgoDesk",
    category: "Technical interview prep",
    status: "Interview prep room",
    metric: "Pattern-first roadmap",
    url: "https://algodesk.neatve.com",
    summary: "Phased algorithm modules and mastery reviews for technical interview prep, with a softer Dev Path on-ramp for earlier-career learners.",
    signal: "Learn pattern → drill → review",
    details: ["Algorithm phases", "Mastery reviews", "Dev Path on-ramp"],
  },
  {
    id: "turn-questions-to-text",
    name: "Turn questions to Text",
    category: "Conversation intelligence",
    status: "Live conversation room",
    metric: "Stay in the moment",
    url: "https://chat.neatve.com",
    summary: "Listen to a live conversation and turn spoken questions into clear, grounded text guidance without breaking flow.",
    signal: "Listen → transcribe → guide",
    details: ["Live transcription", "Context-aware drafts", "Consent-based capture"],
  },
  {
    id: "whisper",
    name: "Whisper",
    category: "Private messaging",
    status: "Encrypted room",
    metric: "Private by design",
    url: "https://whisper.neatve.com",
    summary: "A focused, end-to-end encrypted chat experience for private conversations between people who already trust each other.",
    signal: "Sign in → message → stay private",
    details: ["End-to-end encryption", "Protected password hash", "No public discovery"],
  },
] as const;

const initialInquiryForm = {
  name: "",
  email: "",
  message: "",
  company: "",
};

function segmentStyle(accent: string) {
  return { "--segment-accent": accent } as CSSProperties;
}

function SegmentIcon({ segment, className }: { segment: DesktopSegment; className: string }) {
  if (segment.id === "home") {
    return (
      <span className={`${className} agentic-logo-mark`}>
        <Image src="/brand/neatve-mark.png" alt="Neatve" width={72} height={72} priority />
      </span>
    );
  }

  return <span className={className}>{segment.icon}</span>;
}

function ProductRoom() {
  const [activeProductId, setActiveProductId] = useState<(typeof productRooms)[number]["id"]>(productRooms[1].id);
  const activeProduct = productRooms.find((product) => product.id === activeProductId) ?? productRooms[1];

  return (
    <div className="agentic-product-board">
      <div className="agentic-product-selector" aria-label="Product rooms">
        {productRooms.map((product) => (
          <a
            key={product.id}
            className="agentic-product-card"
            href={product.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${product.name} live product in a new tab`}
            aria-pressed={activeProduct.id === product.id}
            onClick={() => setActiveProductId(product.id)}
            onFocus={() => setActiveProductId(product.id)}
            onMouseEnter={() => setActiveProductId(product.id)}
          >
            <span aria-hidden />
            <div>
              <strong>{product.name}</strong>
              <small>{product.category}</small>
            </div>
            <em>Open live ↗</em>
          </a>
        ))}
      </div>

      <article className="agentic-product-detail" aria-live="polite">
        <span>{activeProduct.metric}</span>
        <strong>{activeProduct.name}</strong>
        <p>{activeProduct.summary}</p>
        <div className="agentic-product-signal">{activeProduct.signal}</div>
        <ul>
          {activeProduct.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        <small className="agentic-product-live-note">Click a product card to open the live app in a new tab. This preview stays here.</small>
      </article>
    </div>
  );
}

function ArchiveRoom() {
  const document = archiveDocuments[0];

  return (
    <div className="agentic-archive-card">
      <div className="agentic-archive-header">
        <span>Archive PDF</span>
        <strong>{document.title}</strong>
        <small>{document.description}</small>
        <div>
          <em>{document.pages}</em>
          <em>{document.size}</em>
          <em>{document.source}</em>
        </div>
      </div>
      <iframe
        className="agentic-pdf-frame"
        src={`${document.href}#toolbar=0&navpanes=0&view=FitH`}
        title={`${document.title} PDF reader`}
        loading="lazy"
      />
    </div>
  );
}

function InquiryRoom() {
  const [form, setForm] = useState(initialInquiryForm);
  const [state, setState] = useState<InquiryState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const submitLabel = useMemo(() => {
    switch (state) {
      case "submitting":
        return "Sending inside room...";
      case "success":
        return "Inquiry sent";
      default:
        return "Send from this room";
    }
  }, [state]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(payload.error || "Could not send the inquiry.");
      }

      setState("success");
      setForm(initialInquiryForm);
    } catch (error) {
      setState("error");
      setErrorMessage(error instanceof Error ? error.message : "Could not send the inquiry right now.");
    }
  }

  if (state === "success") {
    return (
      <div className="agentic-inquiry-success" role="status" aria-live="polite">
        <span>Inquiry received</span>
        <strong>Your message stayed inside the Agentic room and reached Neatve.</strong>
        <p>A human reply can follow with product context, rollout direction, or partnership next steps.</p>
        <button type="button" onClick={() => setState("idle")}>Send another inquiry</button>
      </div>
    );
  }

  return (
    <form className="agentic-inquiry-form" onSubmit={handleSubmit} autoComplete="off">
      <div className="agentic-inquiry-grid">
        <label>
          <span>Name</span>
          <input
            type="text"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            minLength={2}
            maxLength={120}
            required
          />
        </label>
        <label>
          <span>Email</span>
          <input
            type="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            maxLength={160}
            required
          />
        </label>
      </div>

      <label className="agentic-inquiry-honeypot" aria-hidden="true">
        <span>Company</span>
        <input
          type="text"
          tabIndex={-1}
          value={form.company}
          onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))}
        />
      </label>

      <label>
        <span>Message</span>
        <textarea
          value={form.message}
          onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
          placeholder="Tell us the product context, rollout question, or partnership idea."
          minLength={12}
          maxLength={4000}
          rows={4}
          required
        />
      </label>

      <div className="agentic-inquiry-footer">
        <small>No redirect. This submits privately from inside the modal.</small>
        <button type="submit" disabled={state === "submitting"}>{submitLabel}</button>
      </div>

      {state === "error" ? <p className="agentic-inquiry-error" role="alert">{errorMessage}</p> : null}
    </form>
  );
}

function renderMiddleView(segment: DesktopSegment) {
  if (segment.id === "products") {
    return <ProductRoom />;
  }

  if (segment.id === "method") {
    return (
      <div className="agentic-flow-board">
        {segment.bullets.map((step, index) => (
          <div key={step} className="agentic-flow-step">
            <span>{index + 1}</span>
            <strong>{index === 0 ? "Brief" : index === 1 ? "Proof" : "Handoff"}</strong>
            <small>{step}</small>
          </div>
        ))}
      </div>
    );
  }

  if (segment.id === "developer") {
    return (
      <div className="agentic-terminal">
        <span>ozan@neatve % npm install -g neatve</span>
        <span>✓ CLI installed</span>
        <span>ozan@neatve % neatve apis pick</span>
        <strong>150 free/free-tier APIs ready</strong>
        <span>→ pokemon · weather · finance · maps · public data</span>
      </div>
    );
  }

  if (segment.id === "future") {
    return (
      <div className="agentic-briefing-card">
        <span>2030 agentic world</span>
        <strong>Train for orchestration, judgment, and taste.</strong>
        <div className="briefing-timeline">
          <p><b>Now</b> Learn to brief agents with goals, constraints, examples, and acceptance checks.</p>
          <p><b>Next</b> Build repeatable workflows where agents gather, draft, compare, and escalate.</p>
          <p><b>2030</b> Your edge is deciding what should exist, what is trustworthy, and what feels premium.</p>
        </div>
      </div>
    );
  }

  if (segment.id === "company") {
    return (
      <div className="agentic-company-card">
        <span>Company room</span>
        <strong>Neatve is the trust layer around focused products.</strong>
        <div className="company-room-grid">
          <p><b>Standard</b> Every product gets clear positioning before visitors are asked to act.</p>
          <p><b>Surface</b> The company layer keeps apps visually connected without making them feel generic.</p>
          <p><b>Handoff</b> Visitors should understand the product, then move into the live environment only when ready.</p>
        </div>
      </div>
    );
  }

  if (segment.id === "archive") {
    return <ArchiveRoom />;
  }

  if (segment.id === "inquiries") {
    return <InquiryRoom />;
  }

  return (
    <div className="agentic-orbit-board" style={segmentStyle(segment.accent)}>
      <SegmentIcon segment={segment} className="agentic-orbit-core" />
      <i />
      <i />
      <i />
      <strong>{segment.status}</strong>
    </div>
  );
}

export function AgenticDesktop() {
  const [activeId, setActiveId] = useState(desktopSegments[0].id);
  const activeSegment = desktopSegments.find((segment) => segment.id === activeId) ?? desktopSegments[0];

  function returnToNormalView() {
    document.documentElement.dataset.experience = "normal";
    window.localStorage.setItem("neatve-experience", "normal");
    window.dispatchEvent(new CustomEvent("neatve-experience-change", { detail: "normal" }));
  }

  return (
    <section className="agentic-desktop" aria-label="Agentic desktop experience">
      <div className="agentic-desktop-menu">
        <div className="agentic-menu-copy">
          <strong>Neatve Studio OS</strong>
          <span>Choose a room. The center window updates instantly; product cards open live apps in new tabs.</span>
        </div>
        <div className="agentic-menu-actions">
          <kbd>desktop mode</kbd>
          <button className="agentic-normal-button" type="button" onClick={returnToNormalView}>
            Normal view
          </button>
        </div>
      </div>

      <div className="agentic-desktop-grid" aria-label="Desktop segment icons">
        {desktopSegments.map((segment) => (
          <button
            key={segment.id}
            className="desktop-icon-button"
            style={segmentStyle(segment.accent)}
            type="button"
            aria-pressed={activeSegment.id === segment.id}
            onClick={() => setActiveId(segment.id)}
          >
            <SegmentIcon segment={segment} className="desktop-icon-mark" />
            <strong>{segment.label}</strong>
          </button>
        ))}
      </div>

      <div className="agentic-window" aria-live="polite">
        <div className="agentic-window-bar">
          <div className="agentic-window-dots" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          <strong>{activeSegment.label}.neatve</strong>
          <span>{activeSegment.status}</span>
        </div>

        <div className="agentic-window-body">
          <div className="agentic-window-copy">
            <span className="agentic-eyebrow">{activeSegment.eyebrow}</span>
            <h1>{activeSegment.title}</h1>
            <p>{activeSegment.body}</p>
            <div className="agentic-action-row">
              <span className="agentic-window-action">Loaded in this room</span>
              <span className="agentic-status-pill">{activeSegment.status}</span>
            </div>
          </div>

          <div className="agentic-panel-stack">
            <div className="agentic-middle-view">{renderMiddleView(activeSegment)}</div>
            <div
              className={`agentic-stat-grid${
                activeSegment.stats.length === 4 ? " stat-grid-4" : ""
              }`}
            >
              {activeSegment.stats.map((stat) => (
                <div key={`${activeSegment.id}-${stat.label}`} className="agentic-stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
            {activeSegment.bullets.map((bullet, index) => (
              <article key={bullet} className="agentic-mini-panel">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{bullet}</strong>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="agentic-dock" aria-label="Agentic mode dock">
        {desktopSegments.map((segment) => (
          <button
            key={`dock-${segment.id}`}
            type="button"
            style={segmentStyle(segment.accent)}
            aria-label={`Open ${segment.label}`}
            aria-pressed={activeSegment.id === segment.id}
            onClick={() => setActiveId(segment.id)}
          >
            {segment.icon}
          </button>
        ))}
      </div>
    </section>
  );
}
