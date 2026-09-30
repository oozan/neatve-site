export type LibraryBook = {
  id: string;
  title: string;
  // Used where the full title is too long, e.g. section labels.
  shortTitle: string;
  subtitle: string;
  priceLabel: string;
  // Paid books: env var holding the Stripe Price id. Omit for free books.
  priceEnvVar?: string;
  // Free books: public path to the PDF, downloaded directly with no checkout.
  freeDownloadPath?: string;
  filename: string;
  pages: string;
  format: string;
  description: string;
  // Short label shown on the card, e.g. "New". Omit for no badge.
  badge?: string;
  // The book promoted in the /libraries hero. If none is marked, the first book is used.
  featured?: boolean;
  pitch: { kicker: string; title: string; body: string };
  contentsTitle: string;
  highlights: string[];
  chapters: string[];
};

// Add new books here as the library grows. Each paid book needs a Stripe Price
// (one-time, not recurring) created in the dashboard, with its id stored in
// the env var named by priceEnvVar. Paid PDFs live outside /public in
// /private/library/<filename> and are only ever served through the signed
// download route after a verified purchase. Free books skip all of that: their
// PDF sits in /public/library and freeDownloadPath links straight to it.
export const libraryBooks: LibraryBook[] = [
  {
    id: "hidden-prompts-money",
    title: "Hidden Prompts: The Little-Known Claude and ChatGPT Prompts That Help You Make (and Save) Money",
    shortTitle: "Hidden Prompts",
    subtitle: "A Neatve Book",
    priceLabel: "$12",
    priceEnvVar: "STRIPE_LIBRARY_PRICE_ID_MY_NEW_BOOK",
    filename: "hidden-prompts-claude-chatgpt-money.pdf",
    pages: "107 pages",
    format: "PDF, first edition 2026",
    description:
      "Why most people get flat, boring answers from Claude and ChatGPT, and the little-known way of asking that turns them into real help for earning and saving money. A plain-language talk first, then 72 ready prompts you can copy today.",
    badge: "New",
    featured: true,
    pitch: {
      kicker: "Why this one",
      title: "Most people ask AI one short question. This book shows the better way.",
      body: "The tool was never the problem, the question was. This book explains, in plain words, how to get Claude and ChatGPT to ask you questions first, find skills you didn't know you could sell, and help you earn more and spend less. No get-rich-quick promises, just prompts that make you faster, sharper and braver.",
    },
    contentsTitle: "Nineteen short chapters, then 72 prompts",
    highlights: [
      "72 ready-to-copy prompts in 10 sets, from finding your money idea and pricing your offer to your first customers and getting paid more at work",
      "The simple trick most people miss: let the AI ask you questions first, so the answers fit your life instead of reading like a brochure",
      "Saving counts too: prompts for cutting bills, cancelling forgotten subscriptions and negotiating better rates",
      "Honest, no hype: a clear chapter on the traps to avoid, and no promises that AI will make you rich while you sleep",
    ],
    chapters: [
      "The Talk: being honest about money and AI, why most answers are boring, and letting it ask you questions first",
      "Claude and ChatGPT compared, plus the features most people never touch: pictures, voice and files",
      "Earning: selling what you already know, quiet businesses nobody brags about, freelancing, and selling online",
      "Keeping more: saving money, getting paid more at the job you have, and writing and content that sells",
      "The Prompts: 10 sets and 72 prompts, including the strange ones that work surprisingly well",
    ],
  },
  {
    id: "build-a-startup-with-ai-agents",
    title: "How to Build a Startup from Ground Zero with AI Agents",
    shortTitle: "Build a Startup with AI Agents",
    subtitle: "A Neatve Book",
    priceLabel: "$10",
    priceEnvVar: "STRIPE_LIBRARY_PRICE_ID_STARTUP_AGENTS",
    filename: "build-a-startup-with-ai-agents.pdf",
    pages: "87 pages",
    format: "PDF, first edition 2026",
    description:
      "A practical, plain-language guide to finding an idea, building it with AI agents instead of a full team, and launching it to real paying customers. Follows one founder's path from a blank page to a working business, step by step.",
    pitch: {
      kicker: "Why this one",
      title: "If you want to build with agents in 2026 and 2027, start here",
      body: "Most AI-agent content is either too hyped or too abstract to actually act on. This book is neither: it follows one founder, step by step, from a blank page to a working business, and gives you the exact prompts to copy at every stage.",
    },
    contentsTitle: "Five parts, twenty chapters, one 30-day plan",
    highlights: [
      "20 chapters across five parts: the new way to build, finding the right idea, building it, launching and growing, and running the company",
      "Copy-paste prompts for every stage, plus a 50-prompt shortcut library in the appendix",
      "Checklists at the end of every chapter so you know exactly when to move on",
      "Covers the parts most AI hype skips: pricing, legal and admin basics, raising money (or not), and staying safe from common mistakes",
    ],
    chapters: [
      "Part One: The New Way to Build — agent teams, and how to talk to agents",
      "Part Two: Find the Right Idea — testing an idea in 7 days, sizing up the market",
      "Part Three: Build It — building with and without code, naming and landing pages",
      "Part Four: Launch and Grow — your first 100 customers, marketing, sales and support with agents",
      "Part Five: Run the Company — pricing and numbers, legal basics, raising money, avoiding mistakes, and a 30-day plan",
    ],
  },
  {
    id: "brilliant-not-perfect",
    title: "Brilliant, Not Perfect: The Future of AI and Agents",
    shortTitle: "Brilliant, Not Perfect",
    subtitle: "A Neatve Book",
    priceLabel: "Free",
    freeDownloadPath: "/library/brilliant-not-perfect-future-of-ai-and-agents.pdf",
    filename: "brilliant-not-perfect-future-of-ai-and-agents.pdf",
    pages: "59 pages",
    format: "PDF, first edition 2026",
    description:
      "A calm, plain-language look at where AI and agents will shine, where they will still struggle, and how to get ready. No scary headlines and no sales pitch, just a map drawn in pencil.",
    badge: "Free",
    pitch: {
      kicker: "Why this one",
      title: "Less anxious, more prepared",
      body: "Will AI take my job? Will it cure diseases? Will robots fold the laundry? Nobody knows the future, but this book shows you the patterns: which problems are getting solved fast, which ones stay hard for a long time, and simple ways to think about it so nobody can fool you.",
    },
    contentsTitle: "Four parts, twenty-five short chapters",
    highlights: [
      "Where AI will be amazing: building software, research and medicine, office work, learning, creativity, small business and robots",
      "Where it will still struggle: truth and trust, judgment and taste, the human touch, common sense, and agents talking to agents",
      "What it means for you: jobs that grow and change, the skills that matter most, and kids growing up with AI",
      "A simple scorecard for the coming years, plus habits for using AI wisely starting today",
    ],
    chapters: [
      "Part One, Where We Are: today's AI, the shift from chatbots to agents, and thinking about the future without getting fooled",
      "Part Two, Where AI Will Be Amazing: software, science, paperwork, learning, service, creativity, money and robots",
      "Part Three, Where It Will Still Struggle: trust, judgment, the human touch, local knowledge, hidden costs and real risks",
      "Part Four, You in the Agent Age: jobs, skills, kids and schools, daily habits, and the simple scorecard",
    ],
  },
];

export function getFeaturedLibraryBook() {
  return libraryBooks.find((book) => book.featured) ?? libraryBooks[0];
}

export function getLibraryBook(id: string) {
  return libraryBooks.find((book) => book.id === id);
}
