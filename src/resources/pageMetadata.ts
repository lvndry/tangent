import type { Metadata } from "next";
import type { Language } from "@/contexts/language";
import { baseURL, schema } from "@/resources";

type Page = { title: string; description: string; path: string };

export function pageMetadata(
  { title, description, path }: Page,
  language: Language,
  paths?: Record<Language, string>,
): Metadata {
  const url = baseURL + path;
  const images = [
    { url: baseURL + "/images/og/tangent.png", width: 1200, height: 630, alt: "Tangent" },
  ];
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: paths && { en: baseURL + paths.en, fr: baseURL + paths.fr },
    },
    openGraph: {
      title,
      description,
      url,
      images,
      type: "website",
      siteName: schema.name,
      locale: language === "fr" ? "fr_FR" : "en_US",
      alternateLocale: language === "fr" ? "en_US" : "fr_FR",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
