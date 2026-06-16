import "server-only";
import type { Dictionary, Locale } from "@/types/content";
import {
  uiSchema,
  trustSchema,
  servicesSchema,
  casesSchema,
  checklistSchema,
  stackSchema,
  processSchema,
  maintenanceSchema,
  faqSchema,
  whySchema,
  seoSchema,
  legalSchema,
} from "@/lib/validations";

/**
 * Loads and validates every JSON content file for a locale, then assembles the
 * full dictionary consumed by the page. Editing a JSON in src/data/<locale>/ and
 * pushing triggers a Netlify rebuild — no code changes needed.
 */
const loaders: Record<Locale, () => Promise<Dictionary>> = {
  fr: () => load("fr"),
  en: () => load("en"),
};

async function load(locale: Locale): Promise<Dictionary> {
  const [
    ui,
    trust,
    services,
    cases,
    checklist,
    stack,
    process,
    maintenance,
    faq,
    why,
    seo,
    legal,
  ] = await Promise.all([
    import(`@/data/${locale}/homepage.json`).then((m) => m.default),
    import(`@/data/${locale}/trust.json`).then((m) => m.default),
    import(`@/data/${locale}/services.json`).then((m) => m.default),
    import(`@/data/${locale}/concrete-cases.json`).then((m) => m.default),
    import(`@/data/${locale}/checklist.json`).then((m) => m.default),
    import(`@/data/${locale}/stack.json`).then((m) => m.default),
    import(`@/data/${locale}/process.json`).then((m) => m.default),
    import(`@/data/${locale}/maintenance.json`).then((m) => m.default),
    import(`@/data/${locale}/faq.json`).then((m) => m.default),
    import(`@/data/${locale}/why.json`).then((m) => m.default),
    import(`@/data/${locale}/seo.json`).then((m) => m.default),
    import(`@/data/${locale}/legal.json`).then((m) => m.default),
  ]);

  return {
    ui: uiSchema.parse(ui),
    trust: trustSchema.parse(trust),
    services: servicesSchema.parse(services),
    cases: casesSchema.parse(cases),
    checklist: checklistSchema.parse(checklist),
    stack: stackSchema.parse(stack),
    process: processSchema.parse(process),
    maintenance: maintenanceSchema.parse(maintenance),
    faq: faqSchema.parse(faq),
    why: whySchema.parse(why),
    seo: seoSchema.parse(seo),
    legal: legalSchema.parse(legal),
  };
}

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return loaders[locale]();
}
