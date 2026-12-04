import { NextResponse } from "next/server";
import { proSiteCounts } from "@/lib/access-audit";
import {
  getInquiryMailer,
  getTrimmedValue,
  hasDeliverableEmailDomain,
  isValidEmail,
} from "@/lib/inquiry-mail";

// The list is kept in the inbox: one email per person, easy to search for by
// its subject.
export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    body = Object(await request.json());
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = getTrimmedValue(body.email);
  const sites = getTrimmedValue(body.sites);
  const wish = getTrimmedValue(body.wish).slice(0, 1000);

  // Hidden field that only bots fill in.
  if (getTrimmedValue(body.company)) {
    return NextResponse.json({ ok: true });
  }

  if (email.length > 160 || !isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (!proSiteCounts.includes(sites)) {
    return NextResponse.json(
      { error: "Please choose how many sites you look after." },
      { status: 400 },
    );
  }

  if (!(await hasDeliverableEmailDomain(email))) {
    return NextResponse.json(
      { error: "That address can't receive email. Please check it." },
      { status: 400 },
    );
  }

  const sendInquiry = getInquiryMailer();

  if (!sendInquiry) {
    return NextResponse.json(
      { error: "The list isn't available right now. Please try again later." },
      { status: 500 },
    );
  }

  try {
    await sendInquiry({
      replyTo: email,
      subject: `Access Audit Pro list | ${sites}`,
      text: [
        "New person on the Access Audit Pro list",
        "",
        `Email: ${email}`,
        `Sites: ${sites}`,
        "",
        "What would make it worth paying for:",
        wish || "(no answer)",
      ].join("\n"),
    });
  } catch (error) {
    console.error("Access Audit Pro list send failed:", error);
    return NextResponse.json(
      { error: "That didn't work. Please try again in a moment." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
