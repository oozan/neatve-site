import Link from "next/link";
import type { Metadata } from "next";
import { Mascot } from "@/components/mascot";
import { ProductCards } from "@/components/product-cards";
import { SiteHeader } from "@/components/site-header";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "All six Neatve products: what each one does, who it is for and what it costs. Five are free to start.",
  alternates: {
    canonical: "/app",
  },
};

export default function AppHubPage() {
  return (
    <main className="brand-shell">
      <SiteHeader tag="Products" />

      <section className="hero-frame compact-hero">
        <div className="hero-copy">
          <h1>All our products</h1>
          <p className="lead">
            Each product does one job. See what it does, who it is for and what
            it costs, then open it and try it.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#products">
              See the products
            </Link>
            <Link className="button button-secondary" href="/contact">
              Ask a question
            </Link>
          </div>
        </div>
        <div className="hub-preview">
          <span className="section-number">{products.length}</span>
          <strong>Products, five free to start</strong>
          <p>
            Turn questions to Text needs €10 of credit first. Each product’s price
            is listed below.
          </p>
        </div>

        <span className="hub-hero-mascot" aria-hidden>
          <Mascot size={150} anime />
        </span>
      </section>

      <section id="products" className="section-block" aria-labelledby="products-heading">
        <div className="section-head">
          <h2 id="products-heading">What each product does</h2>
        </div>
        <ProductCards />
      </section>
    </main>
  );
}
