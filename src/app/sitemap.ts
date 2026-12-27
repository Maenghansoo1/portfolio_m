import type { MetadataRoute } from "next";
import { projects } from "@/content/site";
import { siteUrl } from "@/lib/asset";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-28");
  return [
    { url: `${siteUrl}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    ...projects
      .filter((project) => project.caseStudy)
      .map((project) => ({ url: `${siteUrl}/projects/${project.id}/`, lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
