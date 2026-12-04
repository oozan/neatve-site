import { accessAudit } from "@/lib/access-audit";

// Prices and features here must match what each product says on its own site.
export type Product = {
  slug: string;
  name: string;
  route: string;
  accent: string;
  // Short text for the home page, the Products page and the top of the
  // product's own page: what a visitor wants to do, what the product does,
  // who it is for and what it costs.
  plain: { need: string; does: string; who: string; price: string };
  launch: { label: string; href: string };
  // The rest of the product's page. Access Audit has its own page instead.
  page?: {
    title: string;
    features: string[];
    steps: string[];
    price: string[];
    notes: string[];
  };
};

const promptSaverUrl =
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
    route: "/app/prompt-saver-pro",
    accent: "var(--accent-gold)",
    plain: {
      need: "Save and reuse my best AI prompts",
      does: "A Firefox add-on that keeps your good AI prompts in one place, so you can find them and use them again.",
      who: "People who use AI tools every week",
      price: "Free for 10 prompts, then $12 a month",
    },
    launch: { label: "Get it for Firefox", href: promptSaverUrl },
    page: {
      title: "Save your AI prompts in Firefox",
      features: [
        "Save a prompt that worked well",
        "Copy it again with one click",
        "Sort prompts into folders and search them (paid plan)",
        "Save the background details you give an AI, so you don’t have to type them again (paid plan)",
        "Export your prompts as a backup file or a PDF (paid plan)",
      ],
      steps: [
        "Add Prompt Saver Pro to Firefox.",
        "Paste a prompt you like and save it.",
        "Open the add-on when you need it again and copy the prompt.",
      ],
      price: [
        "Free: save up to 10 prompts.",
        "Premium, $12 a month: save as many as you like, with folders, search and export.",
      ],
      notes: ["It works in Firefox only for now."],
    },
  },
  {
    slug: "incaty",
    name: "Incaty",
    route: "/app/incaty",
    accent: "var(--accent-emerald)",
    plain: {
      need: "Review and approve invoices",
      does: "Upload an invoice, check its details and approve it. Everyone can see what is waiting and what is done.",
      who: "Bookkeepers, agencies and small finance teams",
      price: "10 invoices free, then €10 for 150",
    },
    launch: { label: "Open Incaty", href: incatyUrl },
    page: {
      title: "Check and approve invoices",
      features: [
        "Upload an invoice and let AI read the supplier, amount and due date",
        "See how sure the AI is about each detail, so you know what to check",
        "Approve invoices, with a record of who approved what and when",
        "Keep the invoices of all your clients in one list",
        "Invite your team and give each person a role",
        "Export your data as a CSV file",
      ],
      steps: [
        "Create an account and upload an invoice.",
        "Check the details it found and correct them if needed.",
        "Approve the invoice. It is saved with its history.",
      ],
      price: [
        "The first 10 invoices are read for free.",
        "After that, €10 pays for 150 more. There is no subscription.",
        "All other features are included.",
      ],
      notes: [
        "AI can make mistakes, so check the details before you approve.",
        "Incaty uses OpenAI to read your invoices.",
      ],
    },
  },
  {
    slug: "algodesk",
    name: "AlgoDesk",
    route: "/app/algodesk",
    accent: "var(--accent-sky)",
    plain: {
      need: "Prepare for a coding interview",
      does: "Short lessons and quizzes that teach the patterns behind common coding interview questions, step by step.",
      who: "Self-taught developers and career changers",
      price: "Free preview, then €60 once",
    },
    launch: { label: "Open AlgoDesk", href: algoDeskUrl },
    page: {
      title: "Prepare for coding interviews",
      features: [
        "Learn the common patterns in 46 lessons, from the basics to harder topics",
        "Compare a simple solution with a faster one",
        "Test yourself with 400 review questions",
        "Start with Dev Path if you are still learning JavaScript, TypeScript or React",
        "Keep your notes and progress in your account",
      ],
      steps: [
        "Try the three preview questions.",
        "Unlock the full version if you like the style.",
        "Follow the lessons in order and take the quiz at the end of each part.",
      ],
      price: [
        "The preview is free and has three questions.",
        "Everything else costs €60. You pay once and keep access.",
      ],
      notes: [
        "You can ask for a refund within 7 days of buying. The refund policy on the AlgoDesk site has the details.",
        "It mostly covers coding questions. Courses on system design and frontend interviews are planned but not ready.",
      ],
    },
  },
  {
    slug: "turn-questions-to-text",
    name: "Turn questions to Text",
    route: "/app/turn-questions-to-text",
    accent: "var(--accent-violet)",
    plain: {
      need: "Get help answering questions as I talk",
      does: "Listens to a conversation, with everyone’s permission, and turns spoken questions into text with a suggested answer.",
      who: "People in project talks or practising for them",
      price: "€10 of credit to start",
    },
    launch: { label: "Open Turn questions to Text", href: turnQuestionsToTextUrl },
    page: {
      title: "Get suggested answers while you talk",
      features: [
        "See spoken questions as text while people talk",
        "Get a suggested answer that you can read and put in your own words",
        "Add background details first, so the answers fit your topic",
        "Accept, edit or reject answers to get better suggestions",
        "Start and stop listening whenever you want",
      ],
      steps: [
        "Describe the topic and what you want from the conversation.",
        "Ask everyone if it is OK to use AI and record sound, then start listening.",
        "Read the suggested answer and say it your way.",
      ],
      price: [
        "Creating an account is free, but you need €10 of credit to use it.",
        "Credit is used up by the text and sound it handles, so €10 is not a fixed number of questions.",
        "There is no subscription.",
      ],
      notes: [
        "It is in early access, so it is still changing.",
        "Sound and background details are sent to outside AI services to make the text and answers.",
        "It can mishear words or suggest a wrong answer, so check important facts.",
      ],
    },
  },
  {
    slug: "whisper",
    name: "Whisper",
    route: "/app/whisper",
    accent: "var(--accent-coral)",
    plain: {
      need: "Chat privately with people I know",
      does: "A simple private chat with no feed and no public search for people.",
      who: "Close friends and small teams",
      price: "Free in early access",
    },
    launch: { label: "Open Whisper", href: whisperUrl },
    page: {
      title: "Chat privately with people you know",
      features: [
        "Send messages that only you and the people in the chat can read",
        "Chat with one person or make a group",
        "Share photos and files, and choose when they are deleted",
        "Edit, delete, reply to and react to messages",
        "Block or report someone",
      ],
      steps: [
        "Create an account with your email address.",
        "Invite someone you know. They need a Whisper account too.",
        "Start chatting when they accept.",
      ],
      price: ["Whisper is free in early access."],
      notes: [
        "Messages are end-to-end encrypted, so Neatve can’t read them. Whisper does see who is in a chat and when messages are sent.",
        "No outside expert has checked its security yet. Don’t use it when your safety depends on it.",
        "It is in early access, so it is still changing.",
      ],
    },
  },
  {
    slug: "neatve-access-audit",
    name: "Neatve Access Audit",
    route: accessAudit.route,
    accent: "var(--accent-sky)",
    plain: {
      need: "Make my WordPress site usable for everyone",
      does: "A WordPress plugin that finds what makes your site hard to use for disabled people, shows you where it is and helps you fix it.",
      who: "WordPress site owners, freelancers and agencies",
      price: "Free",
    },
    launch: { label: "Get the plugin", href: accessAudit.pluginUrl },
  },
];

// The plugin comes first in product lists.
export const homeFeatured = [
  ...products.filter((product) => product.route === accessAudit.route),
  ...products.filter((product) => product.route !== accessAudit.route),
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
