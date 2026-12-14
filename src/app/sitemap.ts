import type { MetadataRoute } from "next";
import { EVENTS } from "@/data/events";

export const dynamic = "force-static";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://smvlks-trust.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/founder",
    "/spiritual-activities",
    "/social-services",
    "/krishna-pushkaralu-2028",
    "/annadanam",
    "/events",
    "/gallery",
    "/videos",
    "/achievements",
    "/news",
    "/donate",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  const now = new Date();

  const baseEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}/`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const eventEntries: MetadataRoute.Sitemap = EVENTS.map((ev) => ({
    url: `${SITE_URL}/events/${ev.slug}/`,
    lastModified: new Date(ev.isoDate),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...baseEntries, ...eventEntries];
}
