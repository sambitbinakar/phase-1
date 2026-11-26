import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: profile.url,
      lastModified: new Date("2026-11-26"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
