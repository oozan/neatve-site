import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { getLibraryBook } from "@/lib/library-catalog";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { bookId?: string } | null;
  const bookId = body?.bookId;

  const book = bookId ? getLibraryBook(bookId) : undefined;
  if (!book || !book.priceEnvVar) {
    return NextResponse.json({ error: "Unknown book." }, { status: 404 });
  }

  const priceId = process.env[book.priceEnvVar];
  if (!priceId) {
    console.error(`Missing Stripe price env var: ${book.priceEnvVar}`);
    return NextResponse.json(
      { error: "This book is not available for purchase yet." },
      { status: 500 },
    );
  }

  // Guard against a misconfigured price silently charging the wrong amount.
  const price = await stripe.prices.retrieve(priceId);
  if (!price.active || price.type !== "one_time") {
    console.error(`Stripe price ${priceId} is not an active one-time price.`);
    return NextResponse.json(
      { error: "This book is not available for purchase yet." },
      { status: 500 },
    );
  }

  const origin = req.headers.get("origin") ?? "https://www.neatve.com";

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price: priceId, quantity: 1 }],
    metadata: { bookId: book.id },
    customer_creation: "always",
    invoice_creation: { enabled: true },
    success_url: `${origin}/libraries/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/libraries?checkout=canceled`,
  });

  return NextResponse.json({ url: session.url });
}
