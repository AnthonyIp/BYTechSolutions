"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Checklist, Ui } from "@/types/content";
import { Reveal } from "@/components/motion/Reveal";

export function ChecklistSection({ checklist, ui }: { checklist: Checklist; ui: Ui }) {
  const reduced = useReducedMotion();

  return (
    <section className="px-6 py-[clamp(64px,8vw,108px)]">
      <div className="mx-auto grid max-w-[1100px] items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <p className="mb-3.5 font-mono text-[12.5px] uppercase tracking-[0.16em] text-accent-strong">
            {ui.checklistKicker}
          </p>
          <h2 className="text-balance font-display text-[clamp(28px,3.4vw,40px)] font-bold leading-[1.12] tracking-tight">
            {ui.checklistTitle}
          </h2>
          <p className="mt-[18px] text-pretty text-[17px] text-text-2">{ui.checklistSub}</p>
          <div className="mt-7 inline-flex items-center gap-3.5 rounded-[14px] border border-border bg-surface px-5 py-4 shadow-ds-sm">
            <div className="relative h-[46px] w-[46px]">
              <svg width="46" height="46" viewBox="0 0 46 46" className="-rotate-90">
                <circle cx="23" cy="23" r="20" fill="none" stroke="var(--border-2)" strokeWidth="4" />
                <motion.circle
                  cx="23"
                  cy="23"
                  r="20"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="126"
                  initial={{ strokeDashoffset: reduced ? 0 : 126 }}
                  whileInView={{ strokeDashoffset: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
                />
              </svg>
            </div>
            <div>
              <div className="font-display text-lg font-bold">100%</div>
              <div className="text-[12.5px] text-text-3">{ui.checklistIncluded}</div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {checklist.map((label, i) => (
            <Reveal
              key={label}
              delay={i * 0.06}
              className="flex items-center gap-3.5 rounded-[13px] border border-border bg-surface px-[17px] py-[15px] transition-all hover:translate-x-1 hover:border-accent"
            >
              <span className="grid h-[26px] w-[26px] flex-shrink-0 place-items-center rounded-lg bg-accent text-on-accent">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <motion.path
                    d="M4 12l5 5L20 6"
                    initial={{ pathLength: reduced ? 1 : 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: 0.12 + i * 0.06, ease: [0.65, 0, 0.35, 1] }}
                  />
                </svg>
              </span>
              <span className="text-[14.5px] font-medium">{label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
