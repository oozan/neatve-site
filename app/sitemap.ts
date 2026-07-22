import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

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

  return [...staticRoutes, ...productRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}
