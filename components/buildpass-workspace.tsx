"use client";

import type { CSSProperties } from "react";
import { useMemo, useRef, useState } from "react";

type WorkspaceTab = "overview" | "obligations" | "documents" | "costs";
type Urgency = "Critical" | "Upcoming" | "Healthy";
type DocumentStatus = "Verified" | "Review" | "Expiring";

type Building = {
  id: string;
  name: string;
  location: string;
  type: string;
  built: number;
  area: string;
  score: number;
  documentHealth: number;
  nextDeadline: string;
};

type Obligation = {
  id: string;
  buildingId: string;
  title: string;
  category: string;
  due: string;
  urgency: Urgency;
  owner: string;
};

type BuildingDocument = {
  id: string;
  buildingId: string;
  name: string;
  category: string;
  updated: string;
  status: DocumentStatus;
  size: string;
};

type CostLine = {
  buildingId: string;
  label: string;
  spent: number;
  budget: number;
};

const buildings: Building[] = [
  {
    id: "aurora-house",
    name: "Aurora House",
    location: "Helsinki · Kallio",
    type: "Residential cooperative",
    built: 1968,
    area: "8,420 m²",
    score: 84,
    documentHealth: 91,
    nextDeadline: "Fire inspection · 12 days",
  },
  {
    id: "harbor-yard",
    name: "Harbor Yard",
    location: "Espoo · Keilaniemi",
    type: "Mixed-use property",
    built: 1994,
    area: "12,180 m²",
    score: 72,
    documentHealth: 78,
    nextDeadline: "Energy certificate · 31 days",
  },
  {
    id: "pine-house",
    name: "Pine House",
    location: "Vantaa · Tikkurila",
    type: "Residential property",
    built: 1982,
    area: "5,960 m²",
    score: 93,
    documentHealth: 96,
    nextDeadline: "Elevator service · 68 days",
  },
];

const initialObligations: Obligation[] = [
  {
    id: "fire-2026",
    buildingId: "aurora-house",
    title: "Annual fire-safety inspection",
    category: "Safety",
    due: "15 Aug 2026",
    urgency: "Critical",
    owner: "North Safety Oy",
  },
  {
    id: "roof-warranty",
    buildingId: "aurora-house",
    title: "Roof warranty evidence review",
    category: "Warranty",
    due: "04 Sep 2026",
    urgency: "Upcoming",
    owner: "Property board",
  },
  {
    id: "energy-plan",
    buildingId: "aurora-house",
    title: "2030 energy renovation plan",
    category: "Energy",
    due: "20 Nov 2026",
    urgency: "Upcoming",
    owner: "Vireo Engineering",
  },
  {
    id: "lift-aurora",
    buildingId: "aurora-house",
    title: "Elevator maintenance record",
    category: "Maintenance",
    due: "18 Jan 2027",
    urgency: "Healthy",
    owner: "Kone Service",
  },
  {
    id: "epc-harbor",
    buildingId: "harbor-yard",
    title: "Energy performance certificate renewal",
    category: "Energy",
    due: "03 Sep 2026",
    urgency: "Critical",
    owner: "GreenMetric Oy",
  },
  {
    id: "water-harbor",
    buildingId: "harbor-yard",
    title: "Domestic water condition assessment",
    category: "Maintenance",
    due: "11 Oct 2026",
    urgency: "Upcoming",
    owner: "Harbor Facilities",
  },
  {
    id: "lift-pine",
    buildingId: "pine-house",
    title: "Elevator service evidence",
    category: "Maintenance",
    due: "10 Oct 2026",
    urgency: "Healthy",
    owner: "Kone Service",
  },
];

const initialDocuments: BuildingDocument[] = [
  {
    id: "doc-1",
    buildingId: "aurora-house",
    name: "Fire-safety-inspection-2025.pdf",
    category: "Inspection",
    updated: "22 Jul 2026",
    status: "Expiring",
    size: "2.4 MB",
  },
  {
    id: "doc-2",
    buildingId: "aurora-house",
    name: "Energy-certificate-Aurora.pdf",
    category: "Energy",
    updated: "14 Jun 2026",
    status: "Verified",
    size: "1.1 MB",
  },
  {
    id: "doc-3",
    buildingId: "aurora-house",
    name: "Roof-renovation-warranty.pdf",
    category: "Warranty",
    updated: "02 Jun 2026",
    status: "Review",
    size: "4.8 MB",
  },
  {
    id: "doc-4",
    buildingId: "aurora-house",
    name: "HVAC-service-log-2026.pdf",
    category: "Maintenance",
    updated: "19 May 2026",
    status: "Verified",
    size: "980 KB",
  },
  {
    id: "doc-5",
    buildingId: "harbor-yard",
    name: "Harbor-energy-certificate.pdf",
    category: "Energy",
    updated: "26 Jul 2026",
    status: "Expiring",
    size: "1.3 MB",
  },
  {
    id: "doc-6",
    buildingId: "pine-house",
    name: "Elevator-service-record.pdf",
    category: "Maintenance",
    updated: "08 Jul 2026",
    status: "Verified",
    size: "740 KB",
  },
];

const costLines: CostLine[] = [
  { buildingId: "aurora-house", label: "Energy planning", spent: 18400, budget: 24000 },
  { buildingId: "aurora-house", label: "Safety and inspections", spent: 9200, budget: 12000 },
  { buildingId: "aurora-house", label: "Planned maintenance", spent: 38600, budget: 52000 },
  { buildingId: "harbor-yard", label: "Energy planning", spent: 26800, budget: 30000 },
  { buildingId: "harbor-yard", label: "Safety and inspections", spent: 14600, budget: 18000 },
  { buildingId: "harbor-yard", label: "Planned maintenance", spent: 61200, budget: 72000 },
  { buildingId: "pine-house", label: "Energy planning", spent: 11200, budget: 18000 },
  { buildingId: "pine-house", label: "Safety and inspections", spent: 6800, budget: 10000 },
  { buildingId: "pine-house", label: "Planned maintenance", spent: 22400, budget: 40000 },
];

const tabs: Array<{ id: WorkspaceTab; label: string }> = [
  { id: "overview", label: "Overview" },
  { id: "obligations", label: "Obligations" },
  { id: "documents", label: "Documents" },
  { id: "costs", label: "Costs" },
];

function euro(value: number) {
  return new Intl.NumberFormat("en-FI", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

function fileSize(bytes: number) {
  if (bytes < 1024 * 1024) {
    return Math.max(1, Math.round(bytes / 1024)) + " KB";
  }
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

export function BuildPassWorkspace() {
  const [activeBuildingId, setActiveBuildingId] = useState(buildings[0].id);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("overview");
  const [reviewed, setReviewed] = useState<string[]>([]);
  const [documents, setDocuments] = useState(initialDocuments);
  const [query, setQuery] = useState("");
  const [manifestReady, setManifestReady] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeBuilding =
    buildings.find((building) => building.id === activeBuildingId) ?? buildings[0];
  const obligations = initialObligations.filter(
    (obligation) => obligation.buildingId === activeBuilding.id,
  );
  const buildingDocuments = documents.filter(
    (document) => document.buildingId === activeBuilding.id,
  );
  const visibleDocuments = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return buildingDocuments;
    return buildingDocuments.filter((document) =>
      (document.name + " " + document.category + " " + document.status)
        .toLowerCase()
        .includes(normalized),
    );
  }, [buildingDocuments, query]);
  const buildingCosts = costLines.filter((line) => line.buildingId === activeBuilding.id);
  const spent = buildingCosts.reduce((total, line) => total + line.spent, 0);
  const budget = buildingCosts.reduce((total, line) => total + line.budget, 0);
  const criticalCount = obligations.filter(
    (obligation) => obligation.urgency === "Critical" && !reviewed.includes(obligation.id),
  ).length;
  const verifiedCount = buildingDocuments.filter(
    (document) => document.status === "Verified",
  ).length;

  function toggleReviewed(obligationId: string) {
    setReviewed((current) =>
      current.includes(obligationId)
        ? current.filter((id) => id !== obligationId)
        : [...current, obligationId],
    );
  }

  function addDocuments(files: FileList | null) {
    if (!files?.length) return;

    const date = new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date());
    const additions = Array.from(files).map((file, index): BuildingDocument => ({
      id: "local-" + Date.now() + "-" + index,
      buildingId: activeBuilding.id,
      name: file.name,
      category: "New evidence",
      updated: date,
      status: "Review",
      size: fileSize(file.size),
    }));

    setDocuments((current) => [...additions, ...current]);
    setActiveTab("documents");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function downloadEvidenceManifest() {
    const manifest = {
      product: "BuildPass by Neatve",
      generatedAt: new Date().toISOString(),
      building: activeBuilding,
      compliance: {
        openObligations: obligations.filter((item) => !reviewed.includes(item.id)),
        reviewedObligations: obligations.filter((item) => reviewed.includes(item.id)),
      },
      documents: buildingDocuments,
      renovationBudget: { spent, budget, remaining: budget - spent },
      note: "Interactive preview manifest. Connect BuildPass onboarding for persistent storage and verified source files.",
    };
    const blob = new Blob([JSON.stringify(manifest, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = activeBuilding.id + "-evidence-manifest.json";
    anchor.click();
    URL.revokeObjectURL(url);
    setManifestReady(true);
  }

  return (
    <section id="workspace" className="buildpass-workspace-section" aria-labelledby="workspace-title">
      <div className="buildpass-section-copy">
        <span>Interactive product room</span>
        <h2 id="workspace-title">See the building record before the deadline becomes a problem.</h2>
        <p>
          Explore realistic sample data, add local documents, review obligations,
          and export an evidence manifest. The preview stores nothing remotely.
        </p>
      </div>

      <div className="buildpass-app-shell">
        <header className="buildpass-appbar">
          <div className="buildpass-app-identity">
            <span className="buildpass-app-mark">B</span>
            <div>
              <strong>BuildPass</strong>
              <small>Building evidence workspace</small>
            </div>
          </div>
          <div className="buildpass-app-actions">
            <span className="buildpass-sync-state"><i /> Local preview ready</span>
            <button type="button" onClick={downloadEvidenceManifest}>
              Export evidence manifest
            </button>
          </div>
        </header>

        <div className="buildpass-app-grid">
          <aside className="buildpass-building-rail" aria-label="Buildings">
            <div className="buildpass-rail-heading">
              <span>Portfolio</span>
              <strong>{buildings.length} buildings</strong>
            </div>
            <div className="buildpass-building-list">
              {buildings.map((building) => (
                <button
                  key={building.id}
                  type="button"
                  aria-pressed={activeBuilding.id === building.id}
                  onClick={() => {
                    setActiveBuildingId(building.id);
                    setManifestReady(false);
                  }}
                >
                  <span>{building.name.slice(0, 1)}</span>
                  <div>
                    <strong>{building.name}</strong>
                    <small>{building.location}</small>
                  </div>
                  <em>{building.score}</em>
                </button>
              ))}
            </div>

            <div className="buildpass-next-action">
              <span>Next action</span>
              <strong>{criticalCount ? "Resolve critical evidence" : "Portfolio is on track"}</strong>
              <p>{activeBuilding.nextDeadline}</p>
              <button type="button" onClick={() => setActiveTab("obligations")}>
                Open queue
              </button>
            </div>
          </aside>

          <div className="buildpass-main-room">
            <div className="buildpass-room-heading">
              <div>
                <span>{activeBuilding.type}</span>
                <h3>{activeBuilding.name}</h3>
                <p>
                  Built {activeBuilding.built} · {activeBuilding.area} · {activeBuilding.location}
                </p>
              </div>
              <div
                className="buildpass-score"
                style={{ "--score": activeBuilding.score } as CSSProperties}
              >
                <strong>{activeBuilding.score}</strong>
                <span>readiness</span>
              </div>
            </div>

            <nav className="buildpass-tabs" aria-label="Building workspace views">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            <div className="buildpass-tab-panel" aria-live="polite">
              {activeTab === "overview" ? (
                <div className="buildpass-overview-grid">
                  <div className="buildpass-metric-card">
                    <span>Compliance readiness</span>
                    <strong>{activeBuilding.score}%</strong>
                    <small>{criticalCount ? criticalCount + " critical item needs evidence" : "No critical gaps"}</small>
                  </div>
                  <div className="buildpass-metric-card">
                    <span>Document health</span>
                    <strong>{activeBuilding.documentHealth}%</strong>
                    <small>{verifiedCount} verified source files</small>
                  </div>
                  <div className="buildpass-metric-card">
                    <span>Renovation budget</span>
                    <strong>{euro(budget - spent)}</strong>
                    <small>Remaining from {euro(budget)}</small>
                  </div>

                  <article className="buildpass-priority-card">
                    <div>
                      <span>Priority queue</span>
                      <strong>What requires attention next</strong>
                    </div>
                    {obligations.slice(0, 3).map((obligation) => (
                      <button
                        key={obligation.id}
                        type="button"
                        onClick={() => setActiveTab("obligations")}
                      >
                        <i data-urgency={obligation.urgency} />
                        <span>
                          <strong>{obligation.title}</strong>
                          <small>{obligation.due} · {obligation.owner}</small>
                        </span>
                        <em>{reviewed.includes(obligation.id) ? "Reviewed" : obligation.urgency}</em>
                      </button>
                    ))}
                  </article>

                  <article className="buildpass-document-card">
                    <div>
                      <span>Evidence register</span>
                      <strong>Recent building documents</strong>
                    </div>
                    {buildingDocuments.slice(0, 4).map((document) => (
                      <button
                        key={document.id}
                        type="button"
                        onClick={() => setActiveTab("documents")}
                      >
                        <span className="buildpass-file-mark">PDF</span>
                        <span>
                          <strong>{document.name}</strong>
                          <small>{document.category} · {document.updated}</small>
                        </span>
                        <em data-status={document.status}>{document.status}</em>
                      </button>
                    ))}
                  </article>
                </div>
              ) : null}

              {activeTab === "obligations" ? (
                <div className="buildpass-list-view">
                  <div className="buildpass-list-heading">
                    <div>
                      <span>Compliance queue</span>
                      <strong>{obligations.length} tracked obligations</strong>
                    </div>
                    <small>Reviewing an item records local preview state.</small>
                  </div>
                  {obligations.map((obligation) => {
                    const isReviewed = reviewed.includes(obligation.id);
                    return (
                      <article key={obligation.id} className={isReviewed ? "is-reviewed" : ""}>
                        <i data-urgency={obligation.urgency} />
                        <div>
                          <span>{obligation.category}</span>
                          <strong>{obligation.title}</strong>
                          <small>{obligation.owner}</small>
                        </div>
                        <div className="buildpass-due-date">
                          <span>Due</span>
                          <strong>{obligation.due}</strong>
                        </div>
                        <button type="button" onClick={() => toggleReviewed(obligation.id)}>
                          {isReviewed ? "Reopen" : "Mark reviewed"}
                        </button>
                      </article>
                    );
                  })}
                </div>
              ) : null}

              {activeTab === "documents" ? (
                <div className="buildpass-documents-view">
                  <div className="buildpass-document-tools">
                    <label>
                      <span>Search evidence</span>
                      <input
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Certificate, warranty, inspection..."
                      />
                    </label>
                    <input
                      ref={fileInputRef}
                      className="buildpass-file-input"
                      type="file"
                      multiple
                      accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
                      onChange={(event) => addDocuments(event.target.files)}
                    />
                    <button type="button" onClick={() => fileInputRef.current?.click()}>
                      Add local documents
                    </button>
                  </div>

                  <div className="buildpass-document-table">
                    <div className="buildpass-table-head">
                      <span>Document</span>
                      <span>Category</span>
                      <span>Updated</span>
                      <span>Status</span>
                    </div>
                    {visibleDocuments.map((document) => (
                      <article key={document.id}>
                        <div>
                          <span className="buildpass-file-mark">DOC</span>
                          <span>
                            <strong>{document.name}</strong>
                            <small>{document.size}</small>
                          </span>
                        </div>
                        <span>{document.category}</span>
                        <span>{document.updated}</span>
                        <em data-status={document.status}>{document.status}</em>
                      </article>
                    ))}
                    {!visibleDocuments.length ? (
                      <p className="buildpass-empty-state">No documents match “{query}”.</p>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {activeTab === "costs" ? (
                <div className="buildpass-cost-view">
                  <div className="buildpass-cost-summary">
                    <div>
                      <span>Approved budget</span>
                      <strong>{euro(budget)}</strong>
                    </div>
                    <div>
                      <span>Committed</span>
                      <strong>{euro(spent)}</strong>
                    </div>
                    <div>
                      <span>Available</span>
                      <strong>{euro(budget - spent)}</strong>
                    </div>
                  </div>
                  <div className="buildpass-cost-lines">
                    {buildingCosts.map((line) => {
                      const percentage = Math.round((line.spent / line.budget) * 100);
                      return (
                        <article key={line.label}>
                          <div>
                            <strong>{line.label}</strong>
                            <span>{euro(line.spent)} of {euro(line.budget)}</span>
                          </div>
                          <div className="buildpass-budget-track" aria-label={percentage + "% used"}>
                            <span style={{ width: percentage + "%" }} />
                          </div>
                          <em>{percentage}%</em>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>

            {manifestReady ? (
              <p className="buildpass-download-note" role="status">
                Evidence manifest downloaded for {activeBuilding.name}.
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
