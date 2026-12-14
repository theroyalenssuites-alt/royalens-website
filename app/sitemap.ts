import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.theroyalens.in";
  const routes = [
    "",
    "/apartments",
    "/corporate-stays",
    "/amenities",
    "/location",
    "/gallery",
    "/about",
    "/blog",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/contact" || route === "/apartments" ? 0.9 : 0.8,
  }));
}
