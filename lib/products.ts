export type Product = {
  slug: string;
  name: string;
  label: string;
  category: string;
  route: string;
  summary: string;
  pitch: string;
  audience: string;
  price: string;
  status: string;
  accent: string;
  availability: string[];
  metrics: Array<{ label: string; value: string }>;
  highlights: string[];
  experience: string[];
  launch: {
    label: string;
    href: string;
    note: string;
  };
  links: Array<{
    label: string;
    href: string;
    external?: boolean;
    pending?: boolean;
  }>;
};

const promptKickFirefoxUrl =
  process.env.NEXT_PUBLIC_PROMPTKICK_FIREFOX_URL ||
  "https://addons.mozilla.org/en-US/firefox/addon/prompt-saver-pro/";
const contentCatalystUrl =
  process.env.NEXT_PUBLIC_CONTENT_CATALYST_URL || "https://content.neatve.com";
const devLabUrl = process.env.NEXT_PUBLIC_DEV_LAB_URL || "https://learn.neatve.com";

export const products: Product[] = [
  {
    slug: "promptkick",
    name: "PromptKick",
    label: "AI workflow archive for people who live in prompts",
    category: "AI systems",
    route: "/app/promptkick",
    summary:
      "PromptKick turns messy AI experimentation into a polished command layer for saving, replaying, and improving the prompt systems that actually work.",
    pitch:
      "Capture prompts, reusable context, and proven multi-step flows inside the browser so good AI work stops disappearing into old tabs.",
    audience: "Creators, consultants, operators, researchers, and premium AI users",
    price: "Freemium with a monthly premium tier",
    status: "Live product",
    accent: "var(--accent-gold)",
    availability: [
      "Live browser-store access",
      "Prompt capture, context capsules, and replay flows",
      "Folders, search, import, and backup portability",
      "Premium upgrade path available",
    ],
    metrics: [
      { label: "Product type", value: "AI workflow tool" },
      { label: "Value loop", value: "Capture > refine > replay" },
      { label: "Revenue model", value: "Monthly premium" },
    ],
    highlights: [
      "Save prompts and selected ChatGPT outputs without breaking flow",
      "Store the setup behind a result, not only the raw text that produced it",
      "Replay successful AI patterns with structure instead of guesswork",
      "Designed to expand across the browser workflows where AI users already work",
    ],
    experience: [
      "Fast capture from active work sessions",
      "Portable organization for repeatable prompt systems",
      "A premium path for people who rely on AI every week",
    ],
    launch: {
      label: "Open product",
      href: promptKickFirefoxUrl,
      note: "PromptKick is available through its live product listing, with broader availability planned as the rollout expands.",
    },
    links: [
      { label: "Open product", href: promptKickFirefoxUrl, external: true },
      { label: "Neatve brief", href: "/app/promptkick" },
    ],
  },
  {
    slug: "content-catalyst",
    name: "Content Catalyst",
    label: "An invoice command room for calm finance operations",
    category: "Operational finance",
    route: "/app/content-catalyst",
    summary:
      "Content Catalyst gives finance teams a cleaner way to move invoices from intake to approval with visibility, control, and buyer-ready trust surfaces.",
    pitch:
      "Upload, review, and approve invoices inside a workspace that feels more like a calm command room than another administrative form.",
    audience: "Finance leads, operations teams, agencies, and modern back offices",
    price: "Free starter access with Pro expansion",
    status: "Live at content.neatve.com",
    accent: "var(--accent-emerald)",
    availability: [
      "Live at content.neatve.com",
      "Invoice intake, review, and approval flow",
      "Vendor context, workspace visibility, and audit shape",
      "Trust, pricing, and billing surfaces included",
      "Subscription-ready commercial flow",
    ],
    metrics: [
      { label: "Product type", value: "Finance workspace" },
      { label: "Core promise", value: "Invoice flow with control" },
      { label: "Live access", value: "content.neatve.com" },
    ],
    highlights: [
      "A structured workflow instead of a dead-end upload screen",
      "Vendor and invoice signals layered into the same operating view",
      "Subscriptions, billing state, and product access stay in sync",
      "Trust pages are built into the commercial story from day one",
    ],
    experience: [
      "A focused dashboard for moving invoice work forward",
      "Clear buyer trust surfaces for teams reviewing the product",
      "A commercial path that supports starter access and Pro expansion",
    ],
    launch: {
      label: "Open live app",
      href: contentCatalystUrl,
      note: "The live finance workspace now opens directly at content.neatve.com.",
    },
    links: [
      { label: "Neatve brief", href: "/app/content-catalyst" },
      { label: "Open product", href: contentCatalystUrl, external: true },
    ],
  },
  {
    slug: "dev-lab",
    name: "Dev Lab",
    label: "A more elegant path into early-career software confidence",
    category: "Modern learning",
    route: "/app/dev-lab",
    summary:
      "Dev Lab turns career preparation into a structured premium learning experience instead of a scattered content hunt.",
    pitch:
      "Lessons, checkpoints, interview drills, and a softer Dev Path on-ramp are packaged as one focused product for ambitious learners.",
    audience: "Self-taught learners, career switchers, and developers building confidence",
    price: "Free preview with one-time full unlock",
    status: "Live at learn.neatve.com",
    accent: "var(--accent-sky)",
    availability: [
      "Live at learn.neatve.com",
      "Free preview entry point",
      "Full lesson and quiz workspace",
      "Progress-aware learning flow",
      "One-time unlock for the complete experience",
    ],
    metrics: [
      { label: "Product type", value: "Learning experience" },
      { label: "Commercial shape", value: "Preview + full unlock" },
      { label: "Live access", value: "learn.neatve.com" },
    ],
    highlights: [
      "Structured tracks for core skills and opportunity-focused review",
      "Dev Path lowers the intimidation barrier for earlier learners",
      "Mini challenges, lessons, and checkpoints stay inside one flow",
      "It behaves like a focused education product, not a static article pile",
    ],
    experience: [
      "A calmer learning path for people preparing for real opportunities",
      "Progress-aware lessons that keep momentum visible",
      "A preview-to-unlock model that makes the offer easy to evaluate",
    ],
    launch: {
      label: "Open live app",
      href: devLabUrl,
      note: "The live learning product now opens directly at learn.neatve.com.",
    },
    links: [
      { label: "Neatve brief", href: "/app/dev-lab" },
      { label: "Open product", href: devLabUrl, external: true },
    ],
  },
  {
    slug: "buildpass",
    name: "BuildPass",
    label: "The living compliance and renovation record for every building",
    category: "Building operations",
    route: "/buildpass",
    summary:
      "BuildPass turns certificates, inspections, warranties, obligations, invoices, and renovation costs into one calm building evidence workspace.",
    pitch:
      "Know what expires, what is missing, what the next renovation requires, and which source document proves the work is complete.",
    audience:
      "Housing companies, independent property managers, renovation partners, and building owners",
    price: "Private beta from €99 per month",
    status: "Interactive private beta",
    accent: "var(--accent-cyan)",
    availability: [
      "Interactive workspace available at neatve.com/buildpass",
      "Portfolio-level building readiness view",
      "Obligation and evidence register",
      "Local document intake preview",
      "Downloadable evidence manifests",
    ],
    metrics: [
      { label: "Product type", value: "Building OS" },
      { label: "Core promise", value: "Evidence before deadlines" },
      { label: "Entry point", value: "/buildpass" },
    ],
    highlights: [
      "One address-level record instead of scattered folders and inboxes",
      "Deadlines stay connected to the documents that prove compliance",
      "Renovation budgets sit beside obligations and warranty evidence",
      "Evidence packs make audits, board reviews, and property handoffs calmer",
    ],
    experience: [
      "A focused portfolio view for long-lived physical assets",
      "Clear next actions without becoming another general property platform",
      "A private-beta path built around real building records",
    ],
    launch: {
      label: "Open workspace",
      href: "/buildpass",
      note:
        "The interactive BuildPass private-beta workspace is available directly inside Neatve.",
    },
    links: [
      { label: "Open workspace", href: "/buildpass" },
      { label: "Discuss a pilot", href: "/contact?product=buildpass" },
    ],
  },
];

export const homeFeatured = products;

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
