import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { listings } from "@/data/listings";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/properties",
    "/video-tours",
    "/services",
    "/areas",
    "/overseas",
    "/about",
    "/sell",
    "/contact",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: new Date("2026-12-19"),
  }));

  const listingEntries: MetadataRoute.Sitemap = listings.map((l) => ({
    url: `${siteConfig.siteUrl}/properties/${l.slug}`,
    lastModified: new Date(l.postedAt),
  }));

  return [...staticEntries, ...listingEntries];
}
