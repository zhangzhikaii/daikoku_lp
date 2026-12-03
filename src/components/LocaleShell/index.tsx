import { Geist, Geist_Mono } from "next/font/google";
import type { Metadata } from "next";
import { PropsWithChildren } from "react";
import "@/app/globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import type { Locale } from "@/i18n/config";
import { I18nProvider } from "@/i18n/I18nProvider";
import { detectLocaleScript } from "@/i18n/detectLocale";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteName = "Tokyo JDM Experience";

export const shellMetadata: Metadata = {
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
};

/** For pages outside a locale layout, where the title template does not apply. */
export const withSiteName = (title: string) => `${title} | ${siteName}`;

/** The <html> document for one locale. Used by each locale's root layout. */
export default function LocaleShell({
  locale,
  detectLocale = false,
  children,
}: PropsWithChildren<{
  locale: Locale;
  /** Redirect to the visitor's preferred language (see src/i18n/detectLocale.ts). */
  detectLocale?: boolean;
}>) {
  return (
    <html lang={locale}>
      {detectLocale && (
        <head>
          <script dangerouslySetInnerHTML={{ __html: detectLocaleScript() }} />
        </head>
      )}
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <I18nProvider locale={locale}>
          <Header />
          {children}
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
