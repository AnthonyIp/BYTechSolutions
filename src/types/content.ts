/**
 * Shared content types. The actual runtime validation lives in `src/lib/validations.ts`
 * (Zod). These types are inferred from those schemas so JSON data and components stay
 * in sync automatically.
 */
import type { z } from "zod";
import type {
  servicesSchema,
  casesSchema,
  checklistSchema,
  stackSchema,
  processSchema,
  maintenanceSchema,
  faqSchema,
  whySchema,
  trustSchema,
  seoSchema,
  uiSchema,
  legalSchema,
} from "@/lib/validations";

export type Locale = "fr" | "en";

export type ProblemSolutionBenefit = {
  title: string;
  problem: string;
  solution: string;
  benefit: string;
  icon: string;
};

export type Service = ProblemSolutionBenefit;
export type UseCase = ProblemSolutionBenefit;

export type Ui = z.infer<typeof uiSchema>;
export type Trust = z.infer<typeof trustSchema>;
export type Services = z.infer<typeof servicesSchema>;
export type Cases = z.infer<typeof casesSchema>;
export type Checklist = z.infer<typeof checklistSchema>;
export type Stack = z.infer<typeof stackSchema>;
export type Process = z.infer<typeof processSchema>;
export type Maintenance = z.infer<typeof maintenanceSchema>;
export type Faq = z.infer<typeof faqSchema>;
export type Why = z.infer<typeof whySchema>;
export type Seo = z.infer<typeof seoSchema>;
export type Legal = z.infer<typeof legalSchema>;

export type Dictionary = {
  ui: Ui;
  trust: Trust;
  services: Services;
  cases: Cases;
  checklist: Checklist;
  stack: Stack;
  process: Process;
  maintenance: Maintenance;
  faq: Faq;
  why: Why;
  seo: Seo;
  legal: Legal;
};
