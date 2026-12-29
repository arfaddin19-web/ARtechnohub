export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { POSTS } from "./blog/posts";
import { FEATURES } from "./features/data";
import { USE_CASES } from "./use-cases/data";

const BASE_URL = "https://mpossoftware.com.np";

/** Date a route's content was last substantively revised. Routes without an
 *  entry omit `lastModified` rather than reporting the build date, so the
 *  signal stays meaningful to search engines. */
const LAST_TOUCHED: Record<string, string> = {
  "/pos-software-nepal/": "2026-12-10",
  "/pos-software-gandaki/": "2026-12-18",
  "/billing-software-nepal/": "2026-12-10",
  "/spa-salon-software/": "2026-12-10",
  "/hotel-pos-software/": "2026-12-10",
  "/restaurant-pos-software/": "2026-12-10",
  "/banquet-management-software/": "2026-12-10",
  "/hotel-management-software/": "2026-12-10",
  "/inventory-management-software/": "2026-12-10",
  "/payroll-software-nepal/": "2026-12-10",
  "/ird-approved-billing-software-nepal/": "2026-12-12",
  "/loyalty-program-software-nepal/": "2026-12-12",
  "/features/": "2026-12-10",
  "/use-cases/": "2026-12-10",
  "/faq/": "2026-12-11",
  "/customers/": "2026-12-11",
  "/pricing/": "2026-12-18",
  "/pos-billing-software-pokhara/": "2026-12-29",
  "/booking-software-nepal/": "2026-12-29",
  "/retail-billing-software-nepal/": "2026-12-29",
  "/pharmacy-software-nepal/": "2026-12-29",
};

/** Routes whose priority differs from the default. A lookup rather than the
 *  nested ternary this replaced, which was already four deep and had to be
 *  reopened every time a commercial landing page was added. */
const PRIORITY_OVERRIDES: Record<string, number> = {
  "": 1,
  "/mpos/": 0.95,
  "/ird-approved-billing-software-nepal/": 0.85,
  "/loyalty-program-software-nepal/": 0.85,
  "/pos-software-gandaki/": 0.85,
  "/restaurant-software-gandaki/": 0.8,
};

function priorityFor(
  route: string,
  flags: { isHub: boolean; isDetail: boolean; isFaq: boolean },
): number {
  if (route in PRIORITY_OVERRIDES) return PRIORITY_OVERRIDES[route];
  if (flags.isHub || flags.isFaq) return 0.8;
  if (flags.isDetail) return 0.75;
  if (route.startsWith("/products/")) return 0.9;
  return 0.7;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/blog/",
    ...POSTS.map((post) => "/blog/" + post.slug + "/"),
    "",
    "/mpos/",
    "/products/",
    "/ird-approved-billing-software-nepal/",
    "/loyalty-program-software-nepal/",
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
    "/pos-billing-software-pokhara/",
    "/booking-software-nepal/",
    "/retail-billing-software-nepal/",
    "/pharmacy-software-nepal/",
    "/restaurant-software-gandaki/",
    "/pos-software-gandaki/",
    "/products/masterpos/",
    "/products/hotel/",
    "/products/spa/",
    "/products/banquet/",
    "/products/hr-payroll/",
    "/products/retail/",
    "/features/",
    ...FEATURES.map((f) => "/features/" + f.slug + "/"),
    "/use-cases/",
    ...USE_CASES.map((u) => "/use-cases/" + u.slug + "/"),
    "/faq/",
    "/customers/",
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

    const isHub = route === "/features/" || route === "/use-cases/";
    const isDetail = route.startsWith("/features/") || route.startsWith("/use-cases/");
    const isFaq = route === "/faq/";

    const entry: MetadataRoute.Sitemap[number] = {
      url: BASE_URL + route,
      changeFrequency: route === "" || route === "/mpos/" ? "weekly" : "monthly",
      priority: priorityFor(route, { isHub, isDetail, isFaq }),
    };

    // Blog entries carry their own publication/revision date; everything else
    // reports the date its content was last substantively revised.
    const lastModified = post ? post.updated ?? post.date : LAST_TOUCHED[route];
    if (lastModified) entry.lastModified = new Date(lastModified);

    return entry;
  });
}
