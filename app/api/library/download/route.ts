import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { getLibraryBook } from "@/lib/library-catalog";
import { verifyDownloadToken } from "@/lib/library-download-token";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const bookId = url.searchParams.get("bookId") ?? "";
  const token = url.searchParams.get("token") ?? "";

  const book = getLibraryBook(bookId);
  if (!book) {
    return NextResponse.json({ error: "Unknown book." }, { status: 404 });
  }

  if (!token || !verifyDownloadToken(token, bookId)) {
    return NextResponse.json(
      { error: "This download link is invalid or has expired. Check your email receipt for a fresh one, or contact support." },
      { status: 403 },
    );
  }

  // Files live outside /public on purpose: a path under /public is served
  // unauthenticated to anyone who finds or guesses the URL, which would
  // bypass payment entirely. This route is the only way to reach the file.
  const filePath = path.join(process.cwd(), "private", "library", book.filename);

  let file: Buffer;
  try {
    file = await readFile(filePath);
  } catch (err) {
    console.error(`Library file missing on disk for ${bookId}:`, err);
    return NextResponse.json(
      { error: "This file is temporarily unavailable. Contact support and we'll sort it out." },
      { status: 500 },
    );
  }

  return new NextResponse(new Uint8Array(file), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${book.filename}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
