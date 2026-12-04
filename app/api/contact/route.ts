import { NextResponse } from "next/server";
import {
  escapeHtml,
  getInquiryMailer,
  getTrimmedValue,
  hasDeliverableEmailDomain,
  isValidEmail,
} from "@/lib/inquiry-mail";

type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
  company?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = getTrimmedValue(body.name);
    const email = getTrimmedValue(body.email);
    const message = getTrimmedValue(body.message);
    const company = getTrimmedValue(body.company);

    if (company) {
      return NextResponse.json({ ok: true });
    }

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 },
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (!(await hasDeliverableEmailDomain(email))) {
      return NextResponse.json(
        { error: "Please use a real email address that can receive replies." },
        { status: 400 },
      );
    }

    if (message.length < 12) {
      return NextResponse.json(
        { error: "Please add a bit more detail to your message." },
        { status: 400 },
      );
    }

    const sendInquiry = getInquiryMailer();

    if (!sendInquiry) {
      return NextResponse.json(
        { error: "Contact form is not configured yet." },
        { status: 500 },
      );
    }

    const safeMessage = message.replace(/\r\n/g, "\n");

    await sendInquiry({
      replyTo: `${name} <${email}>`,
      subject: `Neatve contact form | ${name}`,
      text: [
        "New message from neatve.com",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        "Message:",
        safeMessage,
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#102108">
          <h2 style="margin:0 0 16px">New message from neatve.com</h2>
          <p style="margin:0 0 8px"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin:0 0 8px"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin:16px 0 8px"><strong>Message:</strong></p>
          <div style="padding:16px;border-radius:12px;background:#f3f8ec;border:1px solid #d7e4c8;white-space:pre-wrap">${escapeHtml(
            safeMessage,
          )}</div>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form send failed:", error);
    return NextResponse.json(
      { error: "Could not send your message right now." },
      { status: 500 },
    );
  }
}
