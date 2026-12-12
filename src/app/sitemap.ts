import type { MetadataRoute } from "next";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { getPosts } from "@/lib/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/products/",
    "/partners/",
    "/blog/",
    "/contact/",
    "/careers/",
    "/about/",
    "/privacy/",
    "/complaints/",
    ...products.map((product) => `/products/${product.slug}/`),
    ...getPosts().map((post) => `/blog/${post.slug}/`),
  ];

  return paths.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: "2026-12-12",
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
