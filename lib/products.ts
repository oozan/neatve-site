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
  localRun: {
    folder: string;
    install: string;
    dev: string;
    note: string;
  };
};

const promptKickFirefoxUrl =
  process.env.NEXT_PUBLIC_PROMPTKICK_FIREFOX_URL ||
  "https://addons.mozilla.org/en-US/firefox/addon/prompt-saver-pro/";
const contentCatalystUrl =
  process.env.NEXT_PUBLIC_CONTENT_CATALYST_URL || "http://localhost:3001";
const juniorDevUrl =
  process.env.NEXT_PUBLIC_JUNIOR_DEV_URL || "http://localhost:3002";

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
    status: "Firefox live. Chrome and Opera rolling through store review.",
    accent: "var(--accent-lime)",
    availability: [
      "Firefox live on AMO",
      "Chrome package submitted",
      "Opera package uploaded",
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
      note: "Use the live Firefox listing today. Chrome and Opera listing links can be added once their reviews finish.",
    },
    links: [
      { label: "Firefox listing", href: promptKickFirefoxUrl, external: true },
      { label: "Chrome listing", href: "#store-release", pending: true },
      { label: "Opera listing", href: "#store-release", pending: true },
      { label: "App route", href: "/app/promptkick" },
    ],
    localRun: {
      folder: "/Users/ozanozayranci/Documents/ww/w/PRs/Neatve/prompt-sidekick",
      install: "npm install",
      dev: "Load the packaged extension from dist/chrome-package or dist/opera-package",
      note: "This product is a browser extension, so the local flow is package and load rather than run one web server.",
    },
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
    status: "Web app in the Neatve workspace",
    accent: "var(--accent-sea)",
    availability: [
      "Upload to approval workflow",
      "Trust center and status surfaces",
      "Stripe-backed subscription flow",
      "Designed for web deployment",
    ],
    metrics: [
      { label: "Surface", value: "Next.js web app" },
      { label: "Promise", value: "Invoice flow with control" },
      { label: "Angle", value: "Enterprise feel on day one" },
    ],
    highlights: [
      "Workflow states and approval routing instead of just raw invoice upload",
      "Vendor risk and anomaly visibility layered into the workspace",
      "Billing integrity surfaced inside the product with Stripe webhook updates",
      "Trust pages ready for buyers before procurement starts asking questions",
    ],
    stack: ["Next.js", "Prisma", "Stripe", "Google GenAI"],
    launch: {
      label: "Open local app",
      href: contentCatalystUrl,
      note: "Default launch target assumes the app is running locally on port 3001. Override with NEXT_PUBLIC_CONTENT_CATALYST_URL when you deploy it.",
    },
    links: [
      { label: "Product route", href: "/app/content-catalyst" },
      { label: "Local app target", href: contentCatalystUrl, external: true },
    ],
    localRun: {
      folder:
        "/Users/ozanozayranci/Documents/ww/w/PRs/Neatve/content-catalyst-invoices",
      install: "npm install",
      dev: "npm run dev -- --port 3001",
      note: "Run it on 3001 so the Neatve site can hand off to it cleanly while the brand site stays on 3010.",
    },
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
    status: "Web app in the Neatve workspace",
    accent: "var(--accent-sky)",
    availability: [
      "Free preview flow",
      "JuniorPath bridge",
      "Full lesson workspace",
      "Stripe one-time unlock",
    ],
    metrics: [
      { label: "Surface", value: "Next.js learning app" },
      { label: "Offer", value: "Preview + full unlock" },
      { label: "Positioning", value: "Calmer serious prep" },
    ],
    highlights: [
      "Tracks for JavaScript, TypeScript, React, and interview-style review",
      "JuniorPath gives beginners a softer entry before the heavier prep flow",
      "Lesson checkpoints, mini challenges, and progress-aware structure",
      "Built to sell as a focused learning product, not a static content dump",
    ],
    stack: ["Next.js", "Prisma", "Auth.js", "Stripe"],
    launch: {
      label: "Open local app",
      href: juniorDevUrl,
      note: "Default launch target assumes the app is running locally on port 3002. Override with NEXT_PUBLIC_JUNIOR_DEV_URL when you deploy it.",
    },
    links: [
      { label: "Product route", href: "/app/junior-dev-lab" },
      { label: "Local app target", href: juniorDevUrl, external: true },
    ],
    localRun: {
      folder:
        "/Users/ozanozayranci/Documents/ww/w/PRs/Neatve/junior-dev-learning-app",
      install: "npm install && npm run db:push",
      dev: "npm run dev -- --port 3002",
      note: "Run it on 3002 so the Neatve site can link into it without fighting the main brand site port.",
    },
  },
];

export const homeFeatured = products;

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
