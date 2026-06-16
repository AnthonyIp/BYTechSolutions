"use client";

import type { Faq, Ui } from "@/types/content";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";

export function FaqSection({ faq, ui }: { faq: Faq; ui: Ui }) {
  return (
    <section id="faq" className="px-6 py-[clamp(64px,8vw,108px)]">
      <div className="mx-auto max-w-[820px]">
        <SectionHeading kicker={ui.faqKicker} title={ui.faqTitle} subtitle={ui.faqSub} />
        <Reveal>
          <Accordion type="single" collapsible defaultValue="faq-0" className="flex flex-col gap-3">
            {faq.map((item, i) => (
              <AccordionItem key={item.question} value={`faq-${i}`} className="hover:border-border-2">
                <AccordionTrigger>
                  <span className="flex-1 font-display text-[16.5px] font-semibold tracking-tight">
                    {item.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-[15px] leading-[1.6] text-text-2">{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
