import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { getAllBlogPosts, getBlogPostBySlug, formatBlogDate } from "@/lib/blog";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllBlogPosts({ includeDrafts: true }).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  const url = `https://neatve.com/blogs/${post.slug}`;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blogs/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | Neatve`,
      description: post.excerpt,
      url,
      siteName: "Neatve",
      type: "article",
      images: [
        {
          url: "/brand/neatve-mark.png",
          width: 512,
          height: 512,
          alt: "Neatve mark",
        },
      ],
    },
    twitter: {
      card: "summary",
      title: `${post.title} | Neatve`,
      description: post.excerpt,
      images: ["/brand/neatve-mark.png"],
    },
  };
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/app", label: "Collection" },
  { href: "/company", label: "Company" },
  { href: "/blogs", label: "Blog" },
  { href: "/contact", label: "Inquiries" },
];

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="brand-shell archive-page">
      <SiteHeader tag="Blog" navLinks={navLinks} />

      <article className="legal-hero">
        <span className="eyebrow">
          {formatBlogDate(post.date)} · {post.readingTime} · {post.author}
        </span>
        <h1>{post.title}</h1>
        <p className="lead">{post.excerpt}</p>
      </article>

      <section className="section-block">
        <div
          className="legal-note blog-post-body"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
        <div className="hero-actions blog-post-actions">
          <Link className="button button-secondary" href="/blogs">
            ← Back to all posts
          </Link>
        </div>
      </section>
    </main>
  );
}
