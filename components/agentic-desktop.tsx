"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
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
      { label: "Products", value: "3" },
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
    title: "Three focused products inside one calm system.",
    body: "PromptKick, Content Catalyst, and Dev Lab each get a desktop slot with a clear role, status, and view inside this workspace.",
    status: "3 rooms online",
    bullets: ["PromptKick · AI workflow", "Content Catalyst · Finance operations", "Dev Lab · Modern learning"],
    stats: [
      { label: "PromptKick", value: "AI" },
      { label: "Content", value: "Ops" },
      { label: "Dev Lab", value: "Learn" },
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

function segmentStyle(accent: string) {
  return { "--segment-accent": accent } as CSSProperties;
}

function renderMiddleView(segment: DesktopSegment) {
  if (segment.id === "products") {
    return (
      <div className="agentic-product-board">
        {[
          ["PromptKick", "AI workflow", "Briefs saved"],
          ["Content Catalyst", "Finance ops", "Invoices cleared"],
          ["Dev Lab", "Modern learning", "Progress visible"],
        ].map(([name, category, status]) => (
          <div key={name} className="agentic-product-card">
            <span />
            <div>
              <strong>{name}</strong>
              <small>{category}</small>
            </div>
            <em>{status}</em>
          </div>
        ))}
      </div>
    );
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
    const document = archiveDocuments[0];

    return (
      <div className="agentic-archive-card">
        <span>Archive PDF</span>
        <strong>{document.title}</strong>
        <small>{document.description}</small>
        <div>
          <em>{document.pages}</em>
          <em>{document.size}</em>
        </div>
        <span className="agentic-archive-note">Available inside the Archive room</span>
      </div>
    );
  }

  if (segment.id === "inquiries") {
    return (
      <div className="agentic-inquiry-card">
        <span>Private request</span>
        <strong>Tell us what you want to build.</strong>
        <small>Product context, partnerships, rollout questions, or anything that needs a human reply.</small>
      </div>
    );
  }

  return (
    <div className="agentic-orbit-board" style={segmentStyle(segment.accent)}>
      <span className="agentic-orbit-core">{segment.icon}</span>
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
        <strong>Neatve Studio OS</strong>
        <span>Everything opens inside the center room</span>
        <kbd>choose a room</kbd>
        <button className="agentic-normal-button" type="button" onClick={returnToNormalView}>
          Normal view
        </button>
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
            <span className="desktop-icon-mark">{segment.icon}</span>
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
            <div className="agentic-stat-grid">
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
        {desktopSegments.slice(0, 8).map((segment) => (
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
