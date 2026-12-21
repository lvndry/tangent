import { requestLanguages } from "@/contexts/requestLanguage";
import { getContent } from "@/resources/content";
import { pageMetadata } from "@/resources/pageMetadata";
import { HomeClient } from "./HomeClient";

export async function generateMetadata() {
  const { language } = await requestLanguages();
  return pageMetadata(getContent(language).home, language);
}

export default function Home() {
  return <HomeClient />;
}
