import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import type { Locale } from "@/types/content";
import { getDictionary } from "@/lib/getDictionary";
import { getProjects } from "@/lib/getProjects";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ConcreteCasesSection } from "@/components/sections/ConcreteCasesSection";
import { ChecklistSection } from "@/components/sections/ChecklistSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { StackSection } from "@/components/sections/StackSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { MaintenanceSection } from "@/components/sections/MaintenanceSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;

  const [dict, projects] = await Promise.all([getDictionary(l), getProjects(l)]);
  const { ui } = dict;

  return (
    <main id="top">
      <HeroSection ui={ui} locale={l} />
      <TrustSection trust={dict.trust} ui={ui} />
      <ServicesSection services={dict.services} ui={ui} />
      <ConcreteCasesSection cases={dict.cases} ui={ui} />
      <ChecklistSection checklist={dict.checklist} ui={ui} />
      <ProjectsSection projects={projects} ui={ui} locale={l} />
      <StackSection stack={dict.stack} ui={ui} />
      <ProcessSection process={dict.process} ui={ui} />
      <MaintenanceSection maintenance={dict.maintenance} ui={ui} locale={l} />
      <WhyChooseSection why={dict.why} ui={ui} />
      <FaqSection faq={dict.faq} ui={ui} />
      <ContactSection ui={ui} />
    </main>
  );
}
