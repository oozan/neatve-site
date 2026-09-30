import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { stripe } from "@/lib/stripe";
import { getLibraryBook } from "@/lib/library-catalog";
import { createDownloadToken } from "@/lib/library-download-token";

export const dynamic = "force-dynamic";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/libraries", label: "Libraries" },
  { href: "/contact", label: "Inquiries" },
];

export default async function LibrarySuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;

  let content: React.ReactNode;

  if (!sessionId) {
    content = (
      <p className="lead">
        We couldn&rsquo;t find your order. If you just paid, check your email
        for the download link, or{" "}
        <Link href="/contact">contact us</Link>.
      </p>
    );
  } else {
    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      const bookId = session.metadata?.bookId;
      const book = bookId ? getLibraryBook(bookId) : undefined;

      if (session.payment_status === "paid" && book) {
        const token = createDownloadToken(book.id);
        const downloadUrl = `/api/library/download?bookId=${book.id}&token=${token}`;
        content = (
          <>
            <p className="lead">
              Thanks for buying <strong>{book.title}</strong>. Your download
              is ready below, and we&rsquo;ve also emailed you the link in
              case you lose this tab.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={downloadUrl}>
                Download your PDF
              </a>
            </div>
          </>
        );
      } else {
        content = (
          <p className="lead">
            This order isn&rsquo;t marked as paid yet. If you completed
            checkout, give it a moment and refresh, or{" "}
            <Link href="/contact">contact us</Link> and we&rsquo;ll sort it
            out.
          </p>
        );
      }
    } catch (err) {
      console.error("Library success page: failed to retrieve session", err);
      content = (
        <p className="lead">
          We couldn&rsquo;t confirm your order right now. Check your email
          for the download link, or <Link href="/contact">contact us</Link>.
        </p>
      );
    }
  }

  return (
    <main className="brand-shell">
      <SiteHeader tag="Libraries" navLinks={navLinks} />
      <section className="legal-hero">
        <span className="eyebrow">Order confirmed</span>
        <h1>Thanks for the support.</h1>
        {content}
      </section>
    </main>
  );
}
