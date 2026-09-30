import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { getLibraryBook } from "@/lib/library-catalog";
import { createDownloadToken } from "@/lib/library-download-token";

export const runtime = "nodejs";

async function sendDownloadEmail(toEmail: string, bookTitle: string, downloadUrl: string) {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  if (!smtpUser || !smtpPass) {
    console.error("Library email skipped: missing SMTP credentials.");
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : true,
    auth: { user: smtpUser, pass: smtpPass },
  });

  const fromAddress = process.env.CONTACT_FORM_FROM || `Neatve <${smtpUser}>`;

  await transporter.sendMail({
    to: toEmail,
    from: fromAddress,
    subject: `Your download: ${bookTitle}`,
    text: [
      `Thanks for buying "${bookTitle}" from Neatve.`,
      "",
      `Download link (valid for 48 hours): ${downloadUrl}`,
      "",
      "If the link expires, just reply to this email and we'll send a fresh one.",
    ].join("\n"),
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#102108">
        <p>Thanks for buying <strong>${bookTitle}</strong> from Neatve.</p>
        <p><a href="${downloadUrl}" style="display:inline-block;padding:12px 20px;border-radius:10px;background:#1f5c3f;color:#fff;text-decoration:none;font-weight:600">Download your PDF</a></p>
        <p style="color:#5b6b5e;font-size:13px">This link is valid for 48 hours. If it expires, just reply to this email and we'll send a fresh one.</p>
      </div>
    `,
  });
}

export async function POST(req: Request) {
  const signature = req.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_LIBRARY_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: "Webhook not configured." }, { status: 500 });
  }

  const rawBody = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    console.error("Library webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const bookId = session.metadata?.bookId;
    const buyerEmail = session.customer_details?.email;

    if (session.payment_status !== "paid" || !bookId || !buyerEmail) {
      return NextResponse.json({ received: true });
    }

    const book = getLibraryBook(bookId);
    if (!book) {
      console.error(`Library webhook: unknown bookId ${bookId}`);
      return NextResponse.json({ received: true });
    }

    const origin = new URL(req.url).origin;
    const token = createDownloadToken(book.id);
    const downloadUrl = `${origin}/api/library/download?bookId=${book.id}&token=${token}`;

    try {
      await sendDownloadEmail(buyerEmail, book.title, downloadUrl);
    } catch (err) {
      console.error("Failed to send library download email:", err);
      // Don't fail the webhook over an email hiccup -- the success page
      // already gives the buyer an immediate download link.
    }
  }

  return NextResponse.json({ received: true });
}
