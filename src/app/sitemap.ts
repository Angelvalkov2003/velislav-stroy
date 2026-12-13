import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    ...services.map((s) => ({
      url: absoluteUrl(s.path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: absoluteUrl("/galeriya"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/kontakti"), lastModified, changeFrequency: "yearly", priority: 0.8 },
  ];
}
