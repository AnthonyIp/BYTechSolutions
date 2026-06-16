import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/lib/i18n";
import type { Locale } from "@/types/content";
import { getDictionary } from "@/lib/getDictionary";
import { InfoPage } from "@/components/legal/InfoPage";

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
  const { legal } = await getDictionary(locale);
  return { title: `${legal.privacy.title} — BYTech Solutions`, robots: { index: false } };
}

export default async function ConfidentialitePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);
  return <InfoPage page={dict.legal.privacy} ui={dict.ui} locale={locale as Locale} />;
}
