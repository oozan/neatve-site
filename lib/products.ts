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
  stack: string[];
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
const juniorDevUrl =
  process.env.NEXT_PUBLIC_JUNIOR_DEV_URL || "https://learn.neatve.com";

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
    status: "Firefox live",
    accent: "var(--accent-gold)",
    availability: [
      "Firefox listing live today",
      "Prompt capture, context capsules, and replay flows",
      "Folders, search, import, and backup portability",
      "Premium unlock handled through Stripe",
    ],
    metrics: [
      { label: "Format", value: "Browser extension" },
      { label: "Value loop", value: "Capture > refine > replay" },
      { label: "Revenue model", value: "Monthly premium" },
    ],
    highlights: [
      "Save prompts and selected ChatGPT outputs without breaking flow",
      "Store the setup behind a result, not only the raw text that produced it",
      "Replay successful AI patterns with structure instead of guesswork",
      "Extend across Firefox, Chrome, and Opera from one product base",
    ],
    stack: ["WebExtension", "Firebase", "Stripe", "AI interface scripting"],
    launch: {
      label: "Install on Firefox",
      href: promptKickFirefoxUrl,
      note: "PromptKick is currently live through the Firefox listing. Chrome and Opera rollout can be linked in here once those store pages are public.",
    },
    links: [
      { label: "Firefox listing", href: promptKickFirefoxUrl, external: true },
      { label: "Chrome listing", href: "#store-release", pending: true },
      { label: "Opera listing", href: "#store-release", pending: true },
      { label: "Product route", href: "/app/promptkick" },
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
      "Upload, review, route, and approve invoices inside a workspace that feels more like an operating system than a form stack.",
    audience: "Finance leads, operations teams, agencies, and modern back offices",
    price: "Free starter access with Pro expansion",
    status: "Live at content.neatve.com",
    accent: "var(--accent-emerald)",
    availability: [
      "Live at content.neatve.com",
      "Invoice intake, review, and approval flow",
      "Vendor context, workspace visibility, and audit shape",
      "Trust, pricing, and billing surfaces included",
      "Stripe-backed subscription flow",
    ],
    metrics: [
      { label: "Format", value: "Next.js SaaS app" },
      { label: "Core promise", value: "Invoice flow with control" },
      { label: "Live access", value: "content.neatve.com" },
    ],
    highlights: [
      "A structured workflow instead of a dead-end upload screen",
      "Vendor and invoice signals layered into the same operating view",
      "Subscriptions, billing state, and product access stay in sync",
      "Trust pages are built into the commercial story from day one",
    ],
    stack: ["Next.js", "Prisma", "Stripe", "AI-assisted extraction"],
    launch: {
      label: "Open live app",
      href: contentCatalystUrl,
      note: "The live finance workspace now opens directly at content.neatve.com.",
    },
    links: [
      { label: "Product route", href: "/app/content-catalyst" },
      { label: "Live app", href: contentCatalystUrl, external: true },
    ],
  },
  {
    slug: "junior-dev-lab",
    name: "JuniorDev Lab",
    label: "A more elegant path into technical interviews and core frontend skills",
    category: "Developer education",
    route: "/app/junior-dev-lab",
    summary:
      "JuniorDev Lab turns junior-level technical preparation into a structured premium learning experience instead of a scattered content hunt.",
    pitch:
      "Lessons, checkpoints, interview drills, and a softer JuniorPath on-ramp are packaged as one focused product for ambitious early-career developers.",
    audience: "Junior developers, self-taught engineers, and career switchers",
    price: "Free preview with one-time full unlock",
    status: "Live at learn.neatve.com",
    accent: "var(--accent-rose)",
    availability: [
      "Live at learn.neatve.com",
      "Free preview entry point",
      "Full lesson and quiz workspace",
      "Progress-aware learning flow",
      "Stripe one-time unlock",
    ],
    metrics: [
      { label: "Format", value: "Next.js learning app" },
      { label: "Commercial shape", value: "Preview + full unlock" },
      { label: "Live access", value: "learn.neatve.com" },
    ],
    highlights: [
      "Tracks for JavaScript, TypeScript, React, and interview-style review",
      "JuniorPath lowers the intimidation barrier for earlier learners",
      "Mini challenges, lessons, and checkpoints stay inside one flow",
      "It behaves like a focused education product, not a static article pile",
    ],
    stack: ["Next.js", "Prisma", "Auth.js", "Stripe"],
    launch: {
      label: "Open live app",
      href: juniorDevUrl,
      note: "The live learning product now opens directly at learn.neatve.com.",
    },
    links: [
      { label: "Product route", href: "/app/junior-dev-lab" },
      { label: "Live app", href: juniorDevUrl, external: true },
    ],
  },
];

export const homeFeatured = products;

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
