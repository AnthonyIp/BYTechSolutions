import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Space_Grotesk, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "../globals.css";
import { locales, isLocale } from "@/lib/i18n";
import type { Locale } from "@/types/content";
import { getDictionary } from "@/lib/getDictionary";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { ToastProvider } from "@/components/ui/toast";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackToTopButton } from "@/components/layout/BackToTopButton";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { PageLoader } from "@/components/layout/PageLoader";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});
const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  const { seo } = dict;

  return {
    metadataBase: new URL("https://bytech-solutions.fr"),
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { fr: "/fr", en: "/en" },
    },
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      title: seo.ogTitle,
      description: seo.ogDescription,
      siteName: "BYTech Solutions",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.ogTitle,
      description: seo.ogDescription,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);
  const { ui } = dict;

  const paletteItems = [
    ...ui.nav.map((n) => ({ label: n.label, href: n.href })),
    { label: ui.methodKicker.replace("// ", ""), href: "#methode" },
    { label: ui.faqKicker, href: "#faq" },
    { label: ui.casesKicker, href: "#cas" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "BYTech Solutions",
    description: dict.seo.description,
    email: ui.contactEmail,
    url: `https://bytech-solutions.fr/${locale}`,
    areaServed: "FR",
    knowsLanguage: ["fr", "en"],
    serviceType: dict.services.map((s) => s.title),
  };

  return (
    <html lang={locale} className={`${spaceGrotesk.variable} ${ibmPlexSans.variable} ${jetBrainsMono.variable}`} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <ToastProvider>
            <PageLoader />
            <Header ui={ui} locale={locale as Locale} />
            {children}
            <Footer ui={ui} locale={locale as Locale} />
            <BackToTopButton label={ui.backTop} />
            <CommandPalette
              items={paletteItems}
              placeholder={ui.palettePh}
              emptyLabel={ui.paletteEmpty}
            />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
