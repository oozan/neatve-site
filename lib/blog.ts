import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  author: string;
  tags: string[];
  coverImage?: string;
  draft: boolean;
  readingTime: string;
  html: string;
};

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

marked.setOptions({ gfm: true, breaks: false });

function readPostFile(filename: string): BlogPost {
  const fallbackSlug = filename.replace(/\.md$/, "");
  const fullPath = path.join(BLOG_DIR, filename);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const readingTime = `${Math.max(1, Math.round(wordCount / 200))} min read`;

  const slug =
    typeof data.slug === "string" && data.slug.trim().length > 0
      ? data.slug.trim()
      : fallbackSlug;

  return {
    slug,
    title: typeof data.title === "string" ? data.title : "Untitled post",
    date: typeof data.date === "string" ? data.date : "",
    excerpt: typeof data.excerpt === "string" ? data.excerpt : "",
    author: typeof data.author === "string" ? data.author : "Ozan",
    tags: Array.isArray(data.tags) ? data.tags.filter((tag) => typeof tag === "string") : [],
    coverImage: typeof data.coverImage === "string" ? data.coverImage : undefined,
    draft: Boolean(data.draft),
    readingTime,
    html: marked.parse(content) as string,
  };
}

function getAllPostFilenames(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md") && file.toLowerCase() !== "readme.md");
}

export function getAllBlogPosts({ includeDrafts = false }: { includeDrafts?: boolean } = {}): BlogPost[] {
  const posts = getAllPostFilenames().map(readPostFile);
  const visible = includeDrafts ? posts : posts.filter((post) => !post.draft);

  return visible.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts({ includeDrafts: true }).find((post) => post.slug === slug);
}

export function formatBlogDate(date: string): string {
  if (!date) return "";
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
