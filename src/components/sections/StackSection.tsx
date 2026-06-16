import type { Stack, Ui } from "@/types/content";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";

export function StackSection({ stack, ui }: { stack: Stack; ui: Ui }) {
  return (
    <section id="stack" className="px-6 py-[clamp(64px,8vw,108px)]">
      <div className="mx-auto max-w-site">
        <SectionHeading kicker={ui.stackKicker} title={ui.stackTitle} subtitle={ui.stackSub} />
        <div className="flex flex-col gap-[30px]">
          {stack.map((group, gi) => (
            <Reveal key={group.category}>
              <div className="mb-3.5 flex items-center gap-3">
                <span className="font-mono text-[11px] text-text-3">
                  {String(gi + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-base font-semibold tracking-tight">
                  {group.category}
                </h3>
                <span className="h-px flex-1 bg-border" />
              </div>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
                {group.items.map((it) => (
                  <div
                    key={it.name}
                    tabIndex={0}
                    className="group cursor-default rounded-[14px] border border-border bg-surface p-[18px] outline-none transition-all hover:-translate-y-1 hover:border-accent hover:shadow-ds-sm focus-visible:border-accent"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-[34px] w-[34px] place-items-center rounded-[9px] bg-accent-soft font-mono text-xs font-semibold uppercase text-accent-strong">
                        {it.abbr}
                      </span>
                      <span className="font-display text-[15.5px] font-semibold">{it.name}</span>
                    </div>
                    <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out sm:grid-rows-[0fr] sm:group-hover:grid-rows-[1fr] sm:group-focus-within:grid-rows-[1fr]">
                      <div className="overflow-hidden">
                        <p className="mt-[11px] text-[13px] leading-[1.5] text-text-2">
                          {it.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
