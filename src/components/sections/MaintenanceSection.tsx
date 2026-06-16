import { Check } from "lucide-react";
import type { Locale, Maintenance, Ui } from "@/types/content";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";
import { SectionLink } from "@/components/layout/SectionLink";
import { cn } from "@/lib/utils";

export function MaintenanceSection({
  maintenance,
  ui,
  locale,
}: {
  maintenance: Maintenance;
  ui: Ui;
  locale: Locale;
}) {
  return (
    <section id="maintenance" className="px-6 py-[clamp(64px,8vw,108px)]">
      <div className="mx-auto max-w-site">
        <SectionHeading kicker={ui.maintKicker} title={ui.maintTitle} subtitle={ui.maintSub} />
        <div className="grid items-start gap-5 md:grid-cols-3">
          {maintenance.map((plan, i) => {
            const featured = !!plan.featured;
            return (
              <Reveal
                key={plan.name}
                delay={(i % 3) * 0.07}
                className={cn(
                  "relative flex flex-col rounded-[18px] border p-[28px_26px] transition-all hover:-translate-y-1.5 hover:shadow-ds",
                  featured
                    ? "border-accent bg-accent-soft shadow-ds"
                    : "border-border bg-surface shadow-ds-sm"
                )}
              >
                {featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-on-accent shadow-ds-sm">
                    ★ {ui.maintIncluded}
                  </span>
                )}
                <h3 className="mb-2 font-display text-[21px] font-bold tracking-tight">
                  {plan.name}
                </h3>
                <p className="mb-5 min-h-[46px] text-[14.5px] leading-[1.55] text-text-2">
                  {plan.description}
                </p>
                <ul className="mb-6 flex flex-col gap-2.5">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[14px] text-text">
                      <span
                        className={cn(
                          "grid h-5 w-5 flex-shrink-0 place-items-center rounded-md",
                          featured
                            ? "bg-accent text-on-accent"
                            : "bg-accent-soft text-accent-strong"
                        )}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <SectionLink
                  locale={locale}
                  hash="#contact"
                  className={cn(
                    "mt-auto flex h-[46px] items-center justify-center rounded-xl border text-[14.5px] font-semibold transition-transform hover:-translate-y-0.5",
                    featured
                      ? "border-accent bg-accent text-on-accent"
                      : "border-border-2 bg-surface text-text"
                  )}
                >
                  {ui.maintCta}
                </SectionLink>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
