import { cookies, headers } from "next/headers";
import { LANGUAGE_COOKIE, resolveLanguage } from "./language";

export async function requestLanguages() {
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()]);
  const preference = cookieStore.get(LANGUAGE_COOKIE)?.value;
  const route = headerStore.get("x-interview-language");
  const language =
    route === "fr" || route === "en"
      ? route
      : resolveLanguage(preference, headerStore.get("accept-language"));
  return {
    language,
    preferred: preference === "fr" || preference === "en" ? preference : language,
  };
}
