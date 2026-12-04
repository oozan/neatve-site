import { resolveMx } from "node:dns/promises";
import nodemailer from "nodemailer";

export function getTrimmedValue(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function hasDeliverableEmailDomain(email: string) {
  const domain = email.split("@")[1]?.toLowerCase();

  if (!domain) {
    return false;
  }

  try {
    const records = await resolveMx(domain);

    return records.some((record) => Boolean(record.exchange?.trim()));
  } catch (error) {
    // Only a clear "no such domain" or "no mail server" counts. A lookup that
    // failed for another reason must not turn a real person away.
    const code = (error as NodeJS.ErrnoException).code;
    return code !== "ENOTFOUND" && code !== "ENODATA";
  }
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Site forms send to one inbox. Returns null when it isn't configured.
export function getInquiryMailer() {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const recipient = process.env.CONTACT_FORM_TO;

  if (!smtpUser || !smtpPass || !recipient) {
    console.error(
      "Site forms need SMTP_USER, SMTP_PASS and CONTACT_FORM_TO to be set.",
    );
    return null;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : true,
    auth: { user: smtpUser, pass: smtpPass },
  });

  return (message: {
    replyTo: string;
    subject: string;
    text: string;
    html?: string;
  }) =>
    transporter.sendMail({
      to: recipient,
      from: process.env.CONTACT_FORM_FROM || `Neatve Contact <${smtpUser}>`,
      ...message,
    });
}
