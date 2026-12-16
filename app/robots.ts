import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://mpossoftware.com.np/sitemap.xml",
    host: "https://mpossoftware.com.np",
  };
}
