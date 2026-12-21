import { Interviews } from "@/components/landing/Interviews";
import { interviewPaths } from "@/contexts/language";
import { interviews } from "@/resources/interviews";
import { pageMetadata } from "@/resources/pageMetadata";

export const metadata = pageMetadata(interviews.fr, "fr", interviewPaths);

export default function InterviewPage() {
  return <Interviews language="fr" />;
}
