import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { getAllBlogPosts, formatBlogDate } from "@/lib/blog";

const title = "Product Updates & Practical Guides";
const description =
  "Practical guides and build notes from Neatve: public APIs, WordPress accessibility, AI prompt workflows and product updates.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://www.neatve.com/blogs",
  },
  openGraph: {
    title: `${title} | Neatve`,
    description,
    url: "/blogs",
    siteName: "Neatve",
    type: "website",
    images: [{ url: "/brand/neatve-mark.png", width: 512, height: 512, alt: "Neatve" }],
  },
  twitter: {
    card: "summary",
    title: `${title} | Neatve`,
    description,
    images: ["/brand/neatve-mark.png"],
  },
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <main className="brand-shell archive-page">
      <SiteHeader tag="Blog" />

      <section className="legal-hero">
        <span className="eyebrow">Neatve blog</span>
        <h1>Notes from building Neatve.</h1>
        <p className="lead">
          Short, plain write-ups on product updates, build decisions, and the
          honest current state of things across the collection — posted as
          they happen, not polished after the fact.
        </p>
      </section>

      <section className="section-block legal-grid">
        {posts.length === 0 ? (
          <article className="detail-card blog-empty-card">
            <h2>Nothing published yet</h2>
            <p>The first post is on its way. Check back soon.</p>
          </article>
        ) : (
          posts.map((post) => (
            <article key={post.slug} className="detail-card blog-card">
              {post.coverImage ? (
                <div className="blog-card-thumb">
                  <Image
                    src={post.coverImage}
                    alt=""
                    fill
                    sizes="(max-width: 760px) 100vw, 560px"
                  />
                </div>
              ) : null}
              <div className="archive-meta-row">
                <span>{formatBlogDate(post.date)}</span>
                <span>{post.readingTime}</span>
                {post.tags.slice(0, 2).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <Link className="button button-secondary" href={`/blogs/${post.slug}`}>
                Read post
              </Link>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
