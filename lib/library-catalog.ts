export type LibraryBook = {
  id: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  priceEnvVar: string;
  filename: string;
  pages: string;
  format: string;
  description: string;
  highlights: string[];
  chapters: string[];
};

// Add new books here as the library grows. Each book needs a Stripe Price
// (one-time, not recurring) created in the dashboard, with its id stored in
// the env var named by priceEnvVar. The actual PDF lives outside /public in
// /private/library/<filename> and is only ever served through the signed
// download route after a verified purchase.
export const libraryBooks: LibraryBook[] = [
  {
    id: "build-a-startup-with-ai-agents",
    title: "How to Build a Startup from Ground Zero with AI Agents",
    subtitle: "A Neatve Book",
    priceLabel: "$10",
    priceEnvVar: "STRIPE_LIBRARY_PRICE_ID_STARTUP_AGENTS",
    filename: "build-a-startup-with-ai-agents.pdf",
    pages: "87 pages",
    format: "PDF, first edition 2026",
    description:
      "A practical, plain-language guide to finding an idea, building it with AI agents instead of a full team, and launching it to real paying customers. Follows one founder's path from a blank page to a working business, step by step.",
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
];

export function getLibraryBook(id: string) {
  return libraryBooks.find((book) => book.id === id);
}
