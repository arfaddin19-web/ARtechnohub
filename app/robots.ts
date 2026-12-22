import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://mpossoftware.com.np/sitemap.xml",
    // No `host:` directive: it is Yandex-only and Google ignores it. It was
    // flagged as dead weight in the competitor gap analysis.
  };
}
