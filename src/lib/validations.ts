import { z } from "zod";

/* ---------------------------------- UI ---------------------------------- */
export const navItemSchema = z.object({
  id: z.string(),
  href: z.string(),
  label: z.string(),
});

export const uiSchema = z.object({
  themeAria: z.string(),
  langAria: z.string(),
  headerCta: z.string(),
  menuAria: z.string(),
  // hero
  heroBadge: z.string(),
  heroTitleA: z.string(),
  heroTitleB: z.string(),
  heroTitleC: z.string(),
  heroSub: z.string(),
  heroCtaPrimary: z.string(),
  heroCtaSecondary: z.string(),
  heroScroll: z.string(),
  heroFloatYears: z.string(),
  heroFloatYearsSub: z.string(),
  heroBullets: z.array(z.string()),
  // shared labels
  lblProblem: z.string(),
  lblSolution: z.string(),
  lblBenefit: z.string(),
  // section headers
  trustKicker: z.string(),
  servicesKicker: z.string(),
  servicesTitle: z.string(),
  servicesSub: z.string(),
  casesKicker: z.string(),
  casesTitle: z.string(),
  casesSub: z.string(),
  checklistKicker: z.string(),
  checklistTitle: z.string(),
  checklistSub: z.string(),
  checklistIncluded: z.string(),
  workKicker: z.string(),
  workTitle: z.string(),
  workSub: z.string(),
  filterAll: z.string(),
  workEmptyTitle: z.string(),
  workEmptySub: z.string(),
  workReset: z.string(),
  stackKicker: z.string(),
  stackTitle: z.string(),
  stackSub: z.string(),
  methodKicker: z.string(),
  methodTitle: z.string(),
  methodSub: z.string(),
  maintKicker: z.string(),
  maintTitle: z.string(),
  maintSub: z.string(),
  maintCta: z.string(),
  maintIncluded: z.string(),
  whyKicker: z.string(),
  whyTitle: z.string(),
  whySub: z.string(),
  faqKicker: z.string(),
  faqTitle: z.string(),
  faqSub: z.string(),
  contactKicker: z.string(),
  contactTitle: z.string(),
  contactSub: z.string(),
  fallbackLabel: z.string(),
  contactEmail: z.string(),
  // modal
  mProblem: z.string(),
  mSolution: z.string(),
  mResults: z.string(),
  mStack: z.string(),
  mGithub: z.string(),
  mLive: z.string(),
  mClose: z.string(),
  mSimilar: z.string(),
  mSimilarCta: z.string(),
  // form
  fName: z.string(),
  fEmail: z.string(),
  fCompany: z.string(),
  fType: z.string(),
  fBudget: z.string(),
  fMessage: z.string(),
  fNamePh: z.string(),
  fEmailPh: z.string(),
  fCompanyPh: z.string(),
  fMessagePh: z.string(),
  fSelect: z.string(),
  fConsent: z.string(),
  fSubmit: z.string(),
  fSending: z.string(),
  fSuccessTitle: z.string(),
  fSuccess: z.string(),
  fErr: z.string(),
  errName: z.string(),
  errEmail: z.string(),
  errMessage: z.string(),
  errConsent: z.string(),
  types: z.array(z.string()),
  budgets: z.array(z.string()),
  // footer / misc
  footerTag: z.string(),
  footerNav: z.string(),
  footerContact: z.string(),
  footerLegal: z.string(),
  legalNotice: z.string(),
  privacy: z.string(),
  rights: z.string(),
  paletteHint: z.string(),
  palettePh: z.string(),
  paletteEmpty: z.string(),
  backTop: z.string(),
  infoBack: z.string(),
  nav: z.array(navItemSchema),
});

/* -------------------------------- Trust --------------------------------- */
export const trustSchema = z.array(
  z.object({ value: z.string(), label: z.string() })
);

/* ------------------------- Services / Use cases ------------------------- */
const psbSchema = z.object({
  icon: z.string(),
  title: z.string(),
  problem: z.string(),
  solution: z.string(),
  benefit: z.string(),
});
export const servicesSchema = z.array(psbSchema);
export const casesSchema = z.array(psbSchema);

/* ------------------------------ Checklist ------------------------------- */
export const checklistSchema = z.array(z.string());

/* -------------------------------- Stack --------------------------------- */
export const stackSchema = z.array(
  z.object({
    category: z.string(),
    items: z.array(
      z.object({
        name: z.string(),
        abbr: z.string(),
        description: z.string(),
      })
    ),
  })
);

/* ------------------------------- Process -------------------------------- */
export const processSchema = z.array(
  z.object({ title: z.string(), description: z.string() })
);

/* ----------------------------- Maintenance ------------------------------ */
export const maintenanceSchema = z.array(
  z.object({
    name: z.string(),
    description: z.string(),
    items: z.array(z.string()),
    featured: z.boolean().optional(),
  })
);

/* --------------------------------- FAQ ---------------------------------- */
export const faqSchema = z.array(
  z.object({ question: z.string(), answer: z.string() })
);

/* --------------------------------- Why ---------------------------------- */
export const whySchema = z.array(
  z.object({ title: z.string(), description: z.string() })
);

/* --------------------------------- SEO ---------------------------------- */
export const seoSchema = z.object({
  title: z.string(),
  description: z.string(),
  ogTitle: z.string(),
  ogDescription: z.string(),
});

/* -------------------------------- Legal --------------------------------- */
const legalPageSchema = z.object({
  kicker: z.string(),
  title: z.string(),
  intro: z.string(),
  updated: z.string(),
  ctaText: z.string(),
  sections: z.array(z.object({ heading: z.string(), body: z.string() })),
});
export const legalSchema = z.object({
  legal: legalPageSchema,
  privacy: legalPageSchema,
});

/* ------------------------------- Projects ------------------------------- */
export const projectStatusSchema = z.enum(["done", "demo", "inprogress", "concept"]);

export const projectSchema = z.object({
  id: z.string(),
  status: projectStatusSchema,
  statusLabel: z.string(),
  period: z.string(),
  type: z.string(),
  title: z.string(),
  shortDescription: z.string(),
  problem: z.string(),
  solution: z.string(),
  benefit: z.string(),
  technologies: z.array(z.string()),
  coverImage: z.string().optional().default(""),
  gallery: z.array(z.string()).optional().default([]),
  githubUrl: z.string().optional().default(""),
  liveUrl: z.string().optional().default(""),
});

export const projectsSchema = z.array(projectSchema);

/* ----------------------- Contact form (client-side) --------------------- */
export const contactFormSchema = z.object({
  name: z.string().trim().min(1),
  email: z.string().trim().regex(/^[^@\s]+@[^@\s]+\.[^@\s]+$/),
  company: z.string().optional(),
  type: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().trim().min(10),
  consent: z.literal(true),
});

export type ContactFormValues = {
  name: string;
  email: string;
  company: string;
  type: string;
  budget: string;
  message: string;
  consent: boolean;
};
