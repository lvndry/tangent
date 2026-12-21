import { requestLanguages } from "@/contexts/requestLanguage";
import { getContent } from "@/resources/content";
import { pageMetadata } from "@/resources/pageMetadata";

export async function generateMetadata() {
  const { language } = await requestLanguages();
  return pageMetadata(getContent(language).contact, language);
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
