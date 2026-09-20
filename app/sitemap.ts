import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { getAllBlogPosts } from "@/lib/blog";

const baseUrl = "https://neatve.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/app",
    "/company",
    "/contact",
    "/dev",
    "/archive",
    "/blogs",
    "/privacy",
    "/terms",
  ];
  const productRoutes = products.map((product) => product.route);
  const blogRoutes = getAllBlogPosts().map((post) => `/blogs/${post.slug}`);

  return [...staticRoutes, ...productRoutes, ...blogRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}
