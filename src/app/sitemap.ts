import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/marketing";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://therapy-management-web.vercel.app";
  const staticRoutes = ["", "/about", "/services", "/features", "/pricing", "/resources", "/contact", "/faq", "/book-demo", "/security", "/privacy", "/terms", "/login", "/signup"];
  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...BLOG_POSTS.map((p) => ({
      url: `${base}/resources/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
