import type { MetadataRoute } from "next";
import { EVENTS } from "@/data/events";

export const dynamic = "force-static";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://smvlks-trust.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/mahalakshmi-kotinama-japa-yagnam",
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

  const baseEntries: MetadataRoute.Sitemap = staticRoutes.flatMap((route) => {
    const teUrl = `${SITE_URL}${route}/`;
    const enUrl = `${SITE_URL}/en${route}/`;
    const common = {
      lastModified: now,
      changeFrequency: (route === "" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: route === "" ? 1 : 0.8,
      alternates: {
        languages: {
          te: teUrl,
          en: enUrl,
        },
      },
    };
    return [
      { url: teUrl, ...common },
      { url: enUrl, ...common },
    ];
  });

  const eventEntries: MetadataRoute.Sitemap = EVENTS.map((ev) => ({
    url: `${SITE_URL}/events/${ev.slug}/`,
    lastModified: new Date(ev.isoDate),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...baseEntries, ...eventEntries];
}
