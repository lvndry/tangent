import type { MetadataRoute } from "next";
import { interviewPaths } from "@/contexts/language";
import { baseURL } from "@/resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: baseURL + interviewPaths.en, fr: baseURL + interviewPaths.fr };
  return [
    { url: baseURL + "/", changeFrequency: "weekly", priority: 1 },
    ...Object.values(languages).map((url) => ({
      url,
      alternates: { languages },
      priority: 0.9,
    })),
    { url: baseURL + "/contact", changeFrequency: "monthly", priority: 0.9 },
  ];
}
