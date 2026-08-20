import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

const routes = [
  "/",
  "/features/",
  "/money-ledger/",
  "/expense-tracker/",
  "/income-expense-tracker/",
  "/about/",
  "/support/",
  "/privacy/",
  "/terms/",
] as const;

export function getSitemapEntries(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: new URL(route, site.url).toString(),
    lastModified: new Date("2026-08-21"),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority:
      route === "/" ? 1 : route.includes("tracker") || route.includes("ledger") ? 0.9 : 0.7,
  }));
}

export function getSitemapXml(): string {
  const urls = getSitemapEntries()
    .map((entry) => {
      const lastModified =
        entry.lastModified instanceof Date
          ? entry.lastModified.toISOString()
          : new Date(entry.lastModified ?? "2026-08-21").toISOString();

      return [
        "  <url>",
        `    <loc>${entry.url}</loc>`,
        `    <lastmod>${lastModified}</lastmod>`,
        `    <changefreq>${entry.changeFrequency}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
  ].join("\n");
}
