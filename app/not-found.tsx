import Link from "next/link";

export default function NotFound() {
  return (
    <main className="brand-shell not-found-shell">
      <div className="detail-card not-found-card">
        <span className="section-kicker">Missing route</span>
        <h1>This Neatve product route does not exist.</h1>
        <p>
          The app hub is still the source of truth. Start there and move back
          into one of the live product routes.
        </p>
        <div className="hero-actions">
          <Link href="/app" className="button button-primary">
            Go to /app
          </Link>
          <Link href="/" className="button button-secondary">
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
