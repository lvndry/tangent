"use client";

import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Language, LANGUAGE_COOKIE, interviewLanguage, interviewPaths } from "./language";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({
  children,
  initialLanguage,
}: {
  children: ReactNode;
  initialLanguage: Language;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [preferred, setPreferred] = useState<Language>(initialLanguage);
  const routeLanguage = interviewLanguage(pathname);
  const language = routeLanguage ?? preferred;

  useEffect(() => {
    document.documentElement.lang = language;
    // Keep subsequent page requests in the shared link’s language for this visit.
    if (
      routeLanguage &&
      !document.cookie.split("; ").some((c) => c.startsWith(`${LANGUAGE_COOKIE}=`))
    ) {
      document.cookie = `${LANGUAGE_COOKIE}=${language}; path=/; samesite=lax`;
    }
  }, [language, routeLanguage]);

  function setLanguage(lang: Language) {
    document.cookie = `${LANGUAGE_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
    setPreferred(lang);
    if (routeLanguage) {
      router.replace(interviewPaths[lang] + window.location.search + window.location.hash, {
        scroll: false,
      });
    } else {
      router.refresh();
    }
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
