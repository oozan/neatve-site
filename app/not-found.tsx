import Link from "next/link";

export default function NotFound() {
  return (
    <main className="brand-shell not-found-shell">
      <div className="detail-card not-found-card">
        <span className="section-kicker">Route unavailable</span>
        <h1>This room is not currently open.</h1>
        <p>
          Return to the collection and step back into one of the live product
          experiences from there.
        </p>
        <div className="hero-actions">
          <Link href="/app" className="button button-primary">
            Open collection
          </Link>
          <Link href="/" className="button button-secondary">
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
