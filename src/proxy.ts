import { type NextRequest, NextResponse } from "next/server";
import { interviewLanguage } from "@/contexts/language";

// Let the root layout render the requested interview language without changing
// a visitor’s saved preference when a link is shared or prefetched.
export function proxy(request: NextRequest) {
  const language = interviewLanguage(request.nextUrl.pathname);
  const headers = new Headers(request.headers);
  if (language) headers.set("x-interview-language", language);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/services/technical-interviews", "/services/entretiens-techniques"],
};
