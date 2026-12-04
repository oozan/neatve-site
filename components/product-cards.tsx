import Link from "next/link";
import { homeFeatured } from "@/lib/products";
import styles from "./product-cards.module.css";

// Used on the home page and the Products page.
export function ProductCards() {
  return (
    <div className="product-grid">
      {homeFeatured.map((product) => (
        <article key={product.slug} className={`product-card ${styles.card}`}>
          <span className="product-signal" style={{ background: product.accent }} aria-hidden />
          <h3>{product.name}</h3>
          <p>{product.plain.does}</p>
          <dl>
            <div>
              <dt>For</dt>
              <dd>{product.plain.who}</dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd>{product.plain.price}</dd>
            </div>
          </dl>
          <div className="card-actions">
            <Link
              className="button button-primary"
              href={product.route}
              aria-label={`Learn more about ${product.name}`}
            >
              Learn more
            </Link>
            <a
              className="button button-secondary"
              href={product.launch.href}
              aria-label={`Open ${product.name}`}
            >
              Open it
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
