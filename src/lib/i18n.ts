import type { Locale } from "@/types/content";

export const locales = ["fr", "en"] as const;
export const defaultLocale: Locale = "fr";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
};

/** Returns the "other" locale, for the FR/EN switcher. */
export function alternateLocale(locale: Locale): Locale {
  return locale === "fr" ? "en" : "fr";
}
