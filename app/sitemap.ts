export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { POSTS } from "./blog/posts";

const BASE_URL = "https://artechnohub.com.np";

/** Date a route's content was last substantively revised. Routes without an
 *  entry omit `lastModified` rather than reporting the build date, so the
 *  signal stays meaningful to search engines. */
const LAST_TOUCHED: Record<string, string> = {
  "/pos-software-nepal/": "2026-12-10",
  "/billing-software-nepal/": "2026-12-10",
  "/spa-salon-software/": "2026-12-10",
  "/hotel-pos-software/": "2026-12-10",
  "/restaurant-pos-software/": "2026-12-10",
  "/banquet-management-software/": "2026-12-10",
  "/hotel-management-software/": "2026-12-10",
  "/inventory-management-software/": "2026-12-10",
  "/payroll-software-nepal/": "2026-12-10",
  "/ird-approved-billing-software-nepal/": "2026-12-10",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/blog/",
    ...POSTS.map((post) => "/blog/" + post.slug + "/"),
    "",
    "/mpos/",
    "/products/",
    "/products/noor/",
    "/ird-approved-billing-software-nepal/",
    "/inventory-management-software/",
    "/payroll-software-nepal/",
    "/spa-salon-software/",
    "/banquet-management-software/",
    "/hotel-pos-software/",
    "/hotel-management-software/",
    "/billing-software-nepal/",
    "/pos-software-nepal/",
    "/restaurant-pos-software/",
    "/restaurant-management-software-pokhara/",
    "/restaurant-software-gandaki/",
    "/products/masterpos/",
    "/products/hotel/",
    "/products/spa/",
    "/products/banquet/",
    "/products/hr-payroll/",
    "/hardware/",
    "/hardware/pc/",
    "/hardware/thermal-printer/",
    "/hardware/thermal-rolls/",
    "/hardware/peripherals/",
    "/about/",
    "/contact/",
    "/pricing/",
  ];

  return routes.map((route) => {
    const isPost = route.startsWith("/blog/") && route !== "/blog/";
    const post = isPost ? POSTS.find((p) => "/blog/" + p.slug + "/" === route) : undefined;

    const entry: MetadataRoute.Sitemap[number] = {
      url: BASE_URL + route,
      changeFrequency: route === "" || route === "/mpos/" ? "weekly" : "monthly",
      priority:
        route === ""
          ? 1
          : route === "/mpos/"
            ? 0.95
            : route === "/ird-approved-billing-software-nepal/"
              ? 0.85
              : route.startsWith("/products/")
                ? 0.9
                : 0.7,
    };

    // Blog entries carry their own publication/revision date.
    const lastModified = post ? post.updated ?? post.date : LAST_TOUCHED[route];
    if (lastModified) entry.lastModified = new Date(lastModified);

    return entry;
  });
}
