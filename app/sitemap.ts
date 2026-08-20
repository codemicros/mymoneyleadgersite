import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/features/", "/money-ledger/", "/expense-tracker/", "/income-expense-tracker/", "/about/", "/support/", "/privacy/", "/terms/"];
  return routes.map((route) => ({
    url: new URL(route, site.url).toString(),
    lastModified: new Date("2026-08-21"),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.includes("tracker") || route.includes("ledger") ? 0.9 : 0.7,
  }));
}
