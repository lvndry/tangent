import classNames from "classnames";
import { requestLanguages } from "@/contexts/requestLanguage";
import Script from "next/script";

import { Footer, Header, Providers, RouteGuard } from "@/components";
import { baseURL, dataStyle, fonts, sameAs, schema, SEO_KEYWORDS, style } from "@/resources";
import { getContent } from "@/resources/content";
import { Column, Flex, Schema } from "@once-ui-system/core";

import "@/resources/custom.css";
import "@once-ui-system/core/css/styles.css";
import "@once-ui-system/core/css/tokens.css";

export const metadata = { keywords: [...SEO_KEYWORDS] };

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { language, preferred } = await requestLanguages();

  return (
    <Flex
      suppressHydrationWarning
      as="html"
      lang={language}
      fillWidth
      className={classNames(
        fonts.heading.variable,
        fonts.body.variable,
        fonts.label.variable,
        fonts.code.variable,
      )}
    >
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            (function() {
              try {
                const root = document.documentElement;
                root.classList.add('js');

                // Set defaults from config
                const config = ${JSON.stringify({
                  brand: style.brand,
                  accent: style.accent,
                  neutral: style.neutral,
                  solid: style.solid,
                  "solid-style": style.solidStyle,
                  border: style.border,
                  surface: style.surface,
                  transition: style.transition,
                  scaling: style.scaling,
                  "viz-style": dataStyle.variant,
                })};

                // Apply default values
                Object.entries(config).forEach(([key, value]) => {
                  root.setAttribute('data-' + key, value);
                });

                root.setAttribute('data-theme', 'dark');

                // Apply any saved style overrides
                const styleKeys = Object.keys(config);
                styleKeys.forEach(key => {
                  const value = localStorage.getItem('data-' + key);
                  if (value) {
                    root.setAttribute('data-' + key, value);
                  }
                });
              } catch (e) {
                console.error('Failed to initialize theme:', e);
                document.documentElement.setAttribute('data-theme', 'dark');
              }
            })();
          `,
          }}
        />
      </head>
      <Providers initialLanguage={preferred}>
        <Column
          as="body"
          fillWidth
          style={{ minHeight: "100vh", background: "var(--ground)" }}
          margin="0"
          padding="0"
          horizontal="center"
        >
          <Schema
            as="organization"
            baseURL={baseURL}
            path="/"
            title={schema.name}
            description={getContent(language).home.description}
            sameAs={[sameAs.linkedin].filter(Boolean)}
          />
          <Header />
          <Flex as="main" fillWidth flex={1} minHeight="0">
            <RouteGuard>{children}</RouteGuard>
          </Flex>
          <Footer />
        </Column>
      </Providers>
    </Flex>
  );
}
