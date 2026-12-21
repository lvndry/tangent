export type Language = "en" | "fr";

export const LANGUAGE_COOKIE = "language";

export function resolveLanguage(
  cookieValue: string | undefined,
  acceptLanguage: string | null,
): Language {
  if (cookieValue === "en" || cookieValue === "fr") {
    return cookieValue;
  }
  return acceptLanguage?.toLowerCase().startsWith("fr") ? "fr" : "en";
}

export const interviewPaths = {
  en: "/services/technical-interviews",
  fr: "/services/entretiens-techniques",
} as const;

export function interviewLanguage(path: string) {
  if (path === interviewPaths.en) return "en";
  if (path === interviewPaths.fr) return "fr";
}
