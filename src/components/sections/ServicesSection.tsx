import type { Services, Ui } from "@/types/content";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";
import { ServiceIcon } from "@/components/ui/service-icon";

export function ServicesSection({ services, ui }: { services: Services; ui: Ui }) {
  return (
    <section id="services" className="px-6 py-[clamp(64px,8vw,108px)]">
      <div className="mx-auto max-w-site">
        <SectionHeading
          kicker={ui.servicesKicker}
          title={ui.servicesTitle}
          subtitle={ui.servicesSub}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={(i % 3) * 0.07}
              className="group relative flex flex-col overflow-hidden rounded-[18px] border border-border bg-surface p-[26px_24px_24px] transition-all duration-300 hover:-translate-y-1.5 hover:border-accent hover:shadow-ds"
            >
              <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-accent to-mint transition-transform duration-300 group-hover:scale-x-100" />
              <span className="mb-[18px] grid h-12 w-12 place-items-center rounded-[13px] bg-accent-soft text-accent-strong transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                <ServiceIcon name={s.icon} />
              </span>
              <h3 className="mb-3 font-display text-[18.5px] font-semibold tracking-tight">
                {s.title}
              </h3>
              <Row label={ui.lblProblem} text={s.problem} />
              <Row label={ui.lblSolution} text={s.solution} />
              <div className="mt-auto flex gap-2.5 border-t border-dashed border-border pt-3">
                <span className="w-[62px] flex-shrink-0 pt-0.5 font-mono text-[10.5px] font-semibold text-accent-strong">
                  {ui.lblBenefit}
                </span>
                <span className="text-[13.5px] font-medium leading-[1.5] text-text">
                  {s.benefit}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Row({ label, text }: { label: string; text: string }) {
  return (
    <div className="mb-2.5 flex gap-2.5">
      <span className="w-[62px] flex-shrink-0 pt-0.5 font-mono text-[10.5px] font-semibold text-text-3">
        {label}
      </span>
      <span className="text-[13.5px] leading-[1.5] text-text-2">{text}</span>
    </div>
  );
}
