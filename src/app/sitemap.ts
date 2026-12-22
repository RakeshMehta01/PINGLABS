import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { resourceArticles } from "@/data/resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/courses/ccna",
    "/learning-experience",
    "/career-support",
    "/about",
    "/resources",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/refund-and-cancellation-policy",
  ];

  const resourceRoutes = resourceArticles.map(
    (article) => `/resources/${article.slug}`
  );

  return [...staticRoutes, ...resourceRoutes].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/courses/ccna" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/courses/ccna" ? 0.9 : 0.7,
  }));
}
