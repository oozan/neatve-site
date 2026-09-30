import { createHmac, timingSafeEqual } from "node:crypto";

// Signs short-lived download links for paid library PDFs without needing a
// database. The token encodes the book id + an expiry timestamp, and is
// verified against LIBRARY_TOKEN_SECRET before a file is ever streamed.

const TOKEN_TTL_MS = 1000 * 60 * 60 * 48; // 48 hours

function getSecret() {
  const secret = process.env.LIBRARY_TOKEN_SECRET;
  if (!secret) {
    throw new Error("Missing LIBRARY_TOKEN_SECRET environment variable.");
  }
  return secret;
}

function sign(payload: string) {
  return createHmac("sha256", getSecret()).update(payload).digest("hex");
}

export function createDownloadToken(bookId: string) {
  const expires = Date.now() + TOKEN_TTL_MS;
  const payload = `${bookId}.${expires}`;
  const signature = sign(payload);
  return Buffer.from(`${payload}.${signature}`).toString("base64url");
}

export function verifyDownloadToken(token: string, expectedBookId: string) {
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const [bookId, expiresStr, signature] = decoded.split(".");
    if (!bookId || !expiresStr || !signature) return false;
    if (bookId !== expectedBookId) return false;

    const expires = Number(expiresStr);
    if (!Number.isFinite(expires) || Date.now() > expires) return false;

    const expectedSignature = sign(`${bookId}.${expiresStr}`);
    const a = Buffer.from(signature);
    const b = Buffer.from(expectedSignature);
    if (a.length !== b.length) return false;

    return timingSafeEqual(a, b);
  } catch {
    return false;
  }
}
