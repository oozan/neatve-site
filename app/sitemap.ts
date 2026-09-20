import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { getAllBlogPosts } from "@/lib/blog";

const baseUrl = "https://neatve.com";
const blogBaseUrl = "https://blog.neatve.com";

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

  // The blog lives at blog.neatve.com (see middleware.ts), so its sitemap
  // entries point there rather than at neatve.com/blogs.
  const blogEntries = [
    { url: blogBaseUrl, lastModified: new Date() },
    ...getAllBlogPosts().map((post) => ({
      url: `${blogBaseUrl}/${post.slug}`,
      lastModified: new Date(),
    })),
  ];

  return [...mainEntries, ...blogEntries];
}
