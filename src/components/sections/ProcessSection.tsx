import type { Process, Ui } from "@/types/content";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";

export function ProcessSection({ process, ui }: { process: Process; ui: Ui }) {
  return (
    <section
      id="methode"
      className="border-y border-border bg-bg-2 px-6 py-[clamp(64px,8vw,108px)]"
    >
      <div className="mx-auto max-w-[1100px]">
        <SectionHeading kicker={ui.methodKicker} title={ui.methodTitle} subtitle={ui.methodSub} />
        <div className="flex flex-col">
          {process.map((step, i) => {
            const last = i === process.length - 1;
            return (
              <Reveal key={step.title} delay={i * 0.04} className="flex items-start gap-[22px]">
                <div className="flex flex-col items-center self-stretch">
                  <span className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-[13px] border border-border bg-surface font-display text-base font-bold text-accent-strong shadow-ds-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {!last && (
                    <span className="my-1.5 w-0.5 flex-1 rounded-sm bg-gradient-to-b from-accent to-border" />
                  )}
                </div>
                <div className="pb-[30px] pt-2">
                  <h3 className="mb-1.5 font-display text-[19px] font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="max-w-[560px] text-[15px] leading-[1.55] text-text-2">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
