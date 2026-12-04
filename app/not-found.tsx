import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <main className="brand-shell not-found-shell">
      <SiteHeader tag="Page not found" />
      <div className="detail-card not-found-card">
        <h1>We can’t find that page</h1>
        <p>
          The address may be wrong, or the page may have moved. Pick where to go
          next.
        </p>
        <div className="hero-actions">
          <Link href="/app" className="button button-primary">
            See the products
          </Link>
          <Link href="/" className="button button-secondary">
            Go to the home page
          </Link>
        </div>
      </div>
    </main>
  );
}
