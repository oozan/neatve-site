import { accessAudit } from "@/lib/access-audit";

export type Product = {
  slug: string;
  name: string;
  label: string;
  category: string;
  route: string;
  // Plain words for the home page: what a visitor wants to do, what the
  // product does, who it is for and what it costs.
  plain: { need: string; does: string; who: string; price: string };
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
const incatyUrl =
  process.env.NEXT_PUBLIC_INCATY_URL || "https://incaty.neatve.com";
const algoDeskUrl = process.env.NEXT_PUBLIC_ALGODESK_URL || "https://algodesk.neatve.com";
const turnQuestionsToTextUrl =
  process.env.NEXT_PUBLIC_TURN_QUESTIONS_TO_TEXT_URL || "https://chat.neatve.com";
const whisperUrl = process.env.NEXT_PUBLIC_WHISPER_URL || "https://whisper.neatve.com";

export const products: Product[] = [
  {
    slug: "prompt-saver-pro",
    name: "Prompt Saver Pro",
    label: "AI workflow archive for people who live in prompts",
    category: "AI systems",
    route: "/app/prompt-saver-pro",
    plain: {
      need: "Save and reuse my best AI prompts",
      does: "A Firefox add-on that keeps your good AI prompts in folders, so you can find them and use them again.",
      who: "People who use AI tools every week",
      price: "Free, with a paid monthly plan",
    },
    summary:
      "Prompt Saver Pro turns messy AI experimentation into a polished command layer for saving, replaying, and improving the prompt systems that actually work.",
    pitch:
      "Capture prompts, reusable context, and proven multi-step flows inside the browser so good AI work stops disappearing into old tabs.",
    audience: "Creators, consultants, operators, researchers, and premium AI users",
    price: "Freemium with a monthly premium tier",
    status: "Live on Firefox Add-ons",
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
      note: "Prompt Saver Pro is available through its live product listing, with broader browser availability planned as the rollout expands.",
    },
    links: [
      { label: "Open product", href: promptKickFirefoxUrl, external: true },
      { label: "Neatve brief", href: "/app/prompt-saver-pro" },
    ],
  },
  {
    slug: "incaty",
    name: "Incaty",
    label: "An invoice command room for calm finance operations",
    category: "Operational finance",
    route: "/app/incaty",
    plain: {
      need: "Review and approve invoices",
      does: "Upload an invoice, check its details and approve it. Everyone can see what is waiting and what is done.",
      who: "Freelancers, agencies and small finance teams",
      price: "Free to start, with a paid Pro plan",
    },
    summary:
      "Incaty gives finance teams a cleaner way to move invoices from intake to approval with visibility, control, and buyer-ready trust surfaces.",
    pitch:
      "Upload, review, and approve invoices inside a workspace that feels more like a calm command room than another administrative form.",
    audience: "Freelancers, agencies, and small finance/operations teams who don't want a full procure-to-pay suite",
    price: "Free starter access with Pro expansion",
    status: "Live at incaty.neatve.com",
    accent: "var(--accent-emerald)",
    availability: [
      "Live at incaty.neatve.com",
      "Invoice intake, review, and approval flow",
      "Vendor context, workspace visibility, and audit shape",
      "Trust, pricing, and billing surfaces included",
      "Subscription-ready commercial flow",
    ],
    metrics: [
      { label: "Product type", value: "Finance workspace" },
      { label: "Core promise", value: "Invoice flow with control" },
      { label: "Live access", value: "incaty.neatve.com" },
    ],
    highlights: [
      "A structured workflow instead of a dead-end upload screen",
      "Vendor and invoice signals layered into the same operating view",
      "Subscriptions, billing state, and product access stay in sync",
      "Built as a lightweight approval layer, not a replacement for full ERP/AP suites",
    ],
    experience: [
      "A focused dashboard for moving invoice work forward",
      "Clear buyer trust surfaces for teams reviewing the product",
      "A commercial path that supports starter access and Pro expansion",
    ],
    launch: {
      label: "Open live app",
      href: incatyUrl,
      note: "The live finance workspace now opens directly at incaty.neatve.com.",
    },
    links: [
      { label: "Neatve brief", href: "/app/incaty" },
      { label: "Open product", href: incatyUrl, external: true },
    ],
  },
  {
    slug: "algodesk",
    name: "AlgoDesk",
    label: "A pattern-first roadmap for technical interview preparation",
    category: "Technical interview prep",
    route: "/app/algodesk",
    plain: {
      need: "Prepare for a coding interview",
      does: "Short lessons and quizzes that teach the patterns behind common coding interview questions, step by step.",
      who: "Self-taught developers and career changers",
      price: "Free preview, then one payment",
    },
    summary:
      "AlgoDesk is a technical-interview preparation platform: phased algorithm modules and mastery reviews, with a softer Dev Path on-ramp for earlier-career learners building confidence.",
    pitch:
      "Structured coding-interview patterns and mastery reviews, packaged as one focused product instead of a scattered problem hunt.",
    audience: "Self-taught developers, career switchers, and candidates preparing for technical interviews",
    price: "Free preview with one-time full unlock",
    status: "Live at algodesk.neatve.com",
    accent: "var(--accent-sky)",
    availability: [
      "Live at algodesk.neatve.com",
      "Free preview entry point",
      "Full lesson and quiz workspace",
      "Progress-aware learning flow",
      "One-time unlock for the complete experience",
    ],
    metrics: [
      { label: "Product type", value: "Interview prep platform" },
      { label: "Commercial shape", value: "Preview + full unlock" },
      { label: "Live access", value: "algodesk.neatve.com" },
    ],
    highlights: [
      "Structured algorithm patterns and mastery reviews, not a random problem list",
      "Dev Path lowers the intimidation barrier for earlier-career learners",
      "Mini challenges, lessons, and checkpoints stay inside one flow",
      "It behaves like a focused interview-prep product, not a static article pile",
    ],
    experience: [
      "A calmer prep path for people getting ready for real interviews",
      "Progress-aware lessons that keep momentum visible",
      "A preview-to-unlock model that makes the offer easy to evaluate",
    ],
    launch: {
      label: "Open live app",
      href: algoDeskUrl,
      note: "The live interview-prep product now opens directly at algodesk.neatve.com.",
    },
    links: [
      { label: "Neatve brief", href: "/app/algodesk" },
      { label: "Open product", href: algoDeskUrl, external: true },
    ],
  },
  {
    slug: "turn-questions-to-text",
    name: "Turn questions to Text",
    label: "A quieter way to find your words",
    category: "Conversation intelligence",
    route: "/app/turn-questions-to-text",
    plain: {
      need: "Get help answering questions as I talk",
      does: "Listens to a conversation, with your permission, and turns spoken questions into text with a suggested answer.",
      who: "People in project talks or practising for them",
      price: "Free to try in early access",
    },
    summary:
      "Turn questions to Text listens to a live conversation and turns spoken questions into clear, grounded text guidance, so the person can stay present instead of scrambling for a reply.",
    pitch:
      "Live speech becomes clear, context-aware text guidance while you keep your attention on the conversation, not on a transcript.",
    audience: "Professionals in project discussions, practice sessions, and technical conversations",
    price: "Pay-as-you-go credit, planned from €10 (not yet purchasable)",
    status: "Early access at chat.neatve.com — token purchase not yet live",
    accent: "var(--accent-violet)",
    availability: [
      "Live at chat.neatve.com",
      "Live speech transcription with context-aware response drafts",
      "A workspace that keeps the question, context, and response together",
      "User-controlled, consent-based audio capture",
      "Pay-as-you-go credit model planned; purchasing is not live yet",
    ],
    metrics: [
      { label: "Product type", value: "Conversation workspace" },
      { label: "Core promise", value: "Stay in the moment" },
      { label: "Live access", value: "chat.neatve.com" },
    ],
    highlights: [
      "Grounded, reviewable text instead of an auto-pilot response",
      "Private, account-protected access with local learning preferences",
      "Keeps question, context, and possible response in one workspace",
      "Built for conversations where following the thread matters",
    ],
    experience: [
      "Real-time clarity without breaking eye contact or flow",
      "Intentional listening, with the person controlling capture",
      "Free to try today; paid credit packs are planned, not yet available",
    ],
    launch: {
      label: "Open live app",
      href: turnQuestionsToTextUrl,
      note: "The live conversation workspace now opens directly at chat.neatve.com.",
    },
    links: [
      { label: "Neatve brief", href: "/app/turn-questions-to-text" },
      { label: "Open product", href: turnQuestionsToTextUrl, external: true },
    ],
  },
  {
    slug: "whisper",
    name: "Whisper",
    label: "A quiet, account-protected space for conversations that should stay private",
    category: "Private messaging",
    route: "/app/whisper",
    plain: {
      need: "Chat privately with people I know",
      does: "A simple private chat with no feed and no public search for people.",
      who: "Close friends and small teams",
      price: "Free in early access",
    },
    summary:
      "Whisper is a focused, account-protected chat experience built for private conversations between people who already trust each other. It's an early product: no independent security audit or published protocol documentation exists yet.",
    pitch:
      "A minimal, account-protected messaging surface with no noise, no feeds, and no public discovery.",
    audience: "Privacy-conscious individuals, close teams, and trusted small groups",
    price: "Free account access",
    status: "Early access at whisper.neatve.com",
    accent: "var(--accent-coral)",
    availability: [
      "Live at whisper.neatve.com",
      "Encrypted conversations between signed-in accounts",
      "Simple email-based account creation and sign-in",
      "Protected password hashing, never stored in plain text",
    ],
    metrics: [
      { label: "Product type", value: "Private messaging" },
      { label: "Core promise", value: "Account-protected by design" },
      { label: "Live access", value: "whisper.neatve.com" },
    ],
    highlights: [
      "Encryption handled by design, not left to a settings toggle",
      "A quiet, minimal interface with nothing competing for attention",
      "Account security built around protected password hashes",
      "Built for trusted contacts, not public discovery — no published security audit yet",
    ],
    experience: [
      "A calm, distraction-free way to message people you trust",
      "Security that stays in the background instead of the pitch",
      "A simple sign-in flow that gets out of the way fast",
    ],
    launch: {
      label: "Open live app",
      href: whisperUrl,
      note: "The live encrypted messaging workspace now opens directly at whisper.neatve.com.",
    },
    links: [
      { label: "Neatve brief", href: "/app/whisper" },
      { label: "Open product", href: whisperUrl, external: true },
    ],
  },
  {
    slug: "neatve-access-audit",
    name: "Neatve Access Audit",
    label: "Free accessibility checker for WordPress",
    category: "WordPress",
    route: accessAudit.route,
    plain: {
      need: "Make my WordPress site usable for everyone",
      does: "A WordPress plugin that finds what makes your site hard to use for disabled people, shows you where it is and helps you fix it.",
      who: "WordPress site owners, freelancers and agencies",
      price: "Free",
    },
    summary:
      "Neatve Access Audit checks WordPress pages, posts and themes for more than 35 common WCAG 2.2 problems and shows how to fix each one.",
    pitch:
      "Find missing alt text, hard-to-read colours, unclear links and other accessibility problems, then fix them inside WordPress.",
    audience: "WordPress site owners, freelancers and agencies",
    price: "Free",
    status: "Live on WordPress.org",
    accent: "var(--accent-sky)",
    availability: [
      "Free on WordPress.org",
      "Live demo in the browser",
      "Full-site and scheduled scans",
      "No overlay and no account",
    ],
    metrics: [
      { label: "Product type", value: "WordPress plugin" },
      { label: "Standard", value: "WCAG 2.2" },
      { label: "Price", value: "Free" },
    ],
    highlights: [],
    experience: [],
    launch: {
      label: "Get the plugin",
      href: accessAudit.pluginUrl,
      note: "Free on WordPress.org.",
    },
    links: [],
  },
];

// The plugin comes first on the home page.
export const homeFeatured = [
  ...products.filter((product) => product.route === accessAudit.route),
  ...products.filter((product) => product.route !== accessAudit.route),
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
