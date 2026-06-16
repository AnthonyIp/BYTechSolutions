"use client";

import type { Cases, Ui } from "@/types/content";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";
import { ServiceIcon } from "@/components/ui/service-icon";

export function ConcreteCasesSection({ cases, ui }: { cases: Cases; ui: Ui }) {
  return (
    <section
      id="cas"
      className="border-y border-border bg-bg-2 px-6 py-[clamp(64px,8vw,108px)]"
    >
      <div className="mx-auto max-w-[1000px]">
        <SectionHeading kicker={ui.casesKicker} title={ui.casesTitle} subtitle={ui.casesSub} />
        <Reveal>
          <Accordion type="single" collapsible defaultValue="case-0" className="flex flex-col gap-3">
            {cases.map((c, i) => (
              <AccordionItem key={c.title} value={`case-${i}`}>
                <AccordionTrigger>
                  <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-strong">
                    <ServiceIcon name={c.icon} size={20} />
                  </span>
                  <span className="flex-shrink-0 font-mono text-[13px] text-text-3">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-display text-[17.5px] font-semibold tracking-tight">
                    {c.title}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pl-[82px] pr-5">
                  <div className="grid gap-[18px] md:grid-cols-3">
                    <PanelCard label={ui.lblProblem} text={c.problem} />
                    <PanelCard label={ui.lblSolution} text={c.solution} />
                    <PanelCard label={ui.lblBenefit} text={c.benefit} accent />
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

function PanelCard({
  label,
  text,
  accent = false,
}: {
  label: string;
  text: string;
  accent?: boolean;
}) {
  return (
    <div
      className={
        accent
          ? "rounded-xl border border-accent bg-accent-soft p-[14px_16px]"
          : "rounded-xl border border-border bg-bg-2 p-[14px_16px]"
      }
    >
      <div
        className={
          "mb-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] " +
          (accent ? "text-accent-strong" : "text-text-3")
        }
      >
        {label}
      </div>
      <div
        className={
          "text-[14px] leading-[1.55] " + (accent ? "font-medium text-text" : "text-text-2")
        }
      >
        {text}
      </div>
    </div>
  );
}
