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
    "/privacy",
    "/terms",
  ];
  const productRoutes = products.map((product) => product.route);

  const mainEntries = [...staticRoutes, ...productRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const blogEntries = [
    { url: `${baseUrl}/blogs`, lastModified: new Date() },
    ...getAllBlogPosts().map((post) => ({
      url: `${baseUrl}/blogs/${post.slug}`,
      lastModified: new Date(),
    })),
  ];

  return [...mainEntries, ...blogEntries];
}
