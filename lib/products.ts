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
    label: "Prompt Saver Pro extension",
    category: "AI workflow",
    route: "/app/promptkick",
    summary:
      "A browser extension that turns ChatGPT prompting into a reusable operating system instead of a pile of forgotten chats.",
    pitch:
      "Save prompts, capture context, replay working flows, and keep AI output tied to what actually produced it.",
    audience: "Creators, researchers, operators, and AI-heavy freelancers",
    price: "Free tier + EUR 12 monthly premium",
    status: "Firefox live now",
    accent: "var(--accent-lime)",
    availability: [
      "Live Firefox listing",
      "Prompt capture and replay workflows",
      "Search, folders, backups, and imports",
      "Stripe-backed premium unlock",
    ],
    metrics: [
      { label: "Surface", value: "Browser extension" },
      { label: "Core loop", value: "Capture > organize > replay" },
      { label: "Monetization", value: "Monthly premium" },
    ],
    highlights: [
      "Save prompts and selected ChatGPT replies without leaving the page",
      "Organize prompt systems with folders, search, backup exports, and imports",
      "Capture Context Capsules, Replay Flows, and Result Memory assets",
      "Install across Firefox, Chrome, and Opera from one codebase",
    ],
    stack: ["WebExtension MV3", "Firebase", "Stripe", "ChatGPT integration"],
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
    label: "Invoice automation workspace",
    category: "Finance ops",
    route: "/app/content-catalyst",
    summary:
      "A finance operations product for routing invoices from upload to approval with audit visibility and subscription-ready billing.",
    pitch:
      "It packages invoice parsing, workflow controls, vendor signals, trust assets, and a clean free-to-Pro upgrade loop.",
    audience: "Operations teams, finance leads, and agencies handling invoice flow",
    price: "Free starter tier + Pro expansion",
    status: "Live at content.neatve.com",
    accent: "var(--accent-sea)",
    availability: [
      "Live at content.neatve.com",
      "Invoice intake to approval workflow",
      "Trust center and ops visibility",
      "Stripe-backed subscription flow",
    ],
    metrics: [
      { label: "Surface", value: "Next.js web app" },
      { label: "Promise", value: "Invoice flow with control" },
      { label: "Access", value: "content.neatve.com" },
    ],
    highlights: [
      "Workflow states and approval routing instead of just raw invoice upload",
      "Vendor risk and anomaly visibility layered into the workspace",
      "Billing integrity surfaced inside the product with Stripe webhook updates",
      "Trust pages ready for buyers before procurement starts asking questions",
    ],
    stack: ["Next.js", "Prisma", "Stripe", "Google GenAI"],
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
    label: "Interview learning suite",
    category: "Developer education",
    route: "/app/junior-dev-lab",
    summary:
      "An interactive learning platform for JavaScript, TypeScript, React, algorithm prep, and a calmer JuniorPath on-ramp.",
    pitch:
      "It turns technical interview prep into a structured product with lessons, quizzes, readings, gated upgrades, and a softer bridge for early-career developers.",
    audience: "Junior developers, self-taught engineers, and interview switchers",
    price: "Free preview + EUR 60 full unlock",
    status: "Live at learn.neatve.com",
    accent: "var(--accent-sky)",
    availability: [
      "Live at learn.neatve.com",
      "Free preview flow",
      "Full lesson workspace",
      "Stripe one-time unlock",
    ],
    metrics: [
      { label: "Surface", value: "Next.js learning app" },
      { label: "Offer", value: "Preview + full unlock" },
      { label: "Access", value: "learn.neatve.com" },
    ],
    highlights: [
      "Tracks for JavaScript, TypeScript, React, and interview-style review",
      "JuniorPath gives beginners a softer entry before the heavier prep flow",
      "Lesson checkpoints, mini challenges, and progress-aware structure",
      "Built to sell as a focused learning product, not a static content dump",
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
