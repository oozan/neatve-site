import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Mascot } from "@/components/mascot";
import { SiteHeader } from "@/components/site-header";
import { getProductBySlug, products } from "@/lib/products";
import styles from "./product.module.css";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  // Access Audit has its own page in app/app/neatve-access-audit.
  return products
    .filter((product) => product.page)
    .map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product?.page) {
    return {
      title: "Product not found",
    };
  }

  const url = `https://www.neatve.com${product.route}`;

  return {
    title: `${product.name}: ${product.page.title}`,
    description: product.plain.does,
    alternates: {
      canonical: product.route,
    },
    openGraph: {
      title: `${product.name}: ${product.page.title} | Neatve`,
      description: product.plain.does,
      url,
      siteName: "Neatve",
      images: [
        {
          url: "/brand/neatve-mark.png",
          width: 512,
          height: 512,
          alt: "Neatve mark",
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: `${product.name}: ${product.page.title} | Neatve`,
      description: product.plain.does,
      images: ["/brand/neatve-mark.png"],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product?.page) {
    notFound();
  }

  const { name, plain, launch, page } = product;

  return (
    <main className="brand-shell">
      <SiteHeader tag="Products" />

      <section className={`product-hero ${styles.hero}`}>
        <div className="product-hero-copy">
          <Mascot size={56} className={styles.mascot} />
          <p className={styles.name}>{name}</p>
          <h1 className={styles.title}>{page.title}</h1>
          <p className="lead">{plain.does}</p>

          <div className="hero-actions">
            <a className="button button-primary" href={launch.href}>
              {launch.label}
            </a>
            <Link className="button button-secondary" href="/app">
              See all products
            </Link>
          </div>
        </div>

        <aside className={`product-sidecard ${styles.facts}`} aria-label={`About ${name}`}>
          <div className={styles.fact}>
            <strong>Who it is for</strong>
            <span>{plain.who}</span>
          </div>
          <div className={styles.fact}>
            <strong>Price</strong>
            <span>{plain.price}</span>
          </div>
        </aside>
      </section>

      <section className="section-block detail-grid">
        <article className="detail-card">
          <h2 className={styles.heading}>What you can do</h2>
          <ul className="detail-list">
            {page.features.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="detail-card">
          <h2 className={styles.heading}>How to start</h2>
          <ol className={styles.steps}>
            {page.steps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </article>

        <article className="detail-card">
          <h2 className={styles.heading}>What it costs</h2>
          <ul className={styles.plainList}>
            {page.price.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="detail-card">
          <h2 className={styles.heading}>Good to know</h2>
          <ul className={styles.plainList}>
            {page.notes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className={`section-block ${styles.next}`}>
        <a className="button button-primary" href={launch.href}>
          {launch.label}
        </a>
        <Link className="button button-secondary" href="/contact">
          Ask a question
        </Link>
      </section>
    </main>
  );
}
