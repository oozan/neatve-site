import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { getAllBlogPosts } from "@/lib/blog";

const baseUrl = "https://www.neatve.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/app",
    "/company",
    "/contact",
    "/dev",
    "/libraries",
    "/archive",
    "/privacy",
    "/terms",
  ];
  const productRoutes = products.map((product) => product.route);

  const mainEntries = [...staticRoutes, ...productRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
  }));

  const blogEntries = [
    { url: `${baseUrl}/blogs` },
    ...getAllBlogPosts().map((post) => ({
      url: `${baseUrl}/blogs/${post.slug}`,
    })),
  ];

  return [...mainEntries, ...blogEntries];
}
