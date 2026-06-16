import type { Ui, Why } from "@/types/content";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";

export function WhyChooseSection({ why, ui }: { why: Why; ui: Ui }) {
  return (
    <section className="border-y border-border bg-bg-2 px-6 py-[clamp(64px,8vw,108px)]">
      <div className="mx-auto max-w-site">
        <SectionHeading kicker={ui.whyKicker} title={ui.whyTitle} subtitle={ui.whySub} />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {why.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i % 4) * 0.06}
              className="rounded-2xl border border-border bg-surface p-[22px_20px] transition-all hover:-translate-y-1 hover:border-accent"
            >
              <span className="font-mono text-xs text-accent-strong">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-[7px] mt-2.5 font-display text-[16.5px] font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="text-[13.5px] leading-[1.5] text-text-2">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
