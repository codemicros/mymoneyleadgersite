import { getSitemapXml } from "@/lib/sitemap";

export const dynamic = "force-static";

export function GET() {
  return new Response(getSitemapXml(), {
    headers: {
      "content-type": "application/xml; charset=utf-8",
    },
  });
}
