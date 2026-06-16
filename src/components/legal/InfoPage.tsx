import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale, Ui } from "@/types/content";
import type { Legal } from "@/types/content";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLink } from "@/components/layout/SectionLink";

type InfoPageData = Legal["legal"];

export function InfoPage({
  page,
  ui,
  locale,
}: {
  page: InfoPageData;
  ui: Ui;
  locale: Locale;
}) {
  return (
    <main className="min-h-[calc(100vh-72px)] px-6 pb-[clamp(56px,8vw,96px)] pt-[clamp(44px,6vw,80px)]">
      <div className="mx-auto max-w-[820px]">
        <Link
          href={`/${locale}`}
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm font-semibold text-text-2 transition-all hover:-translate-x-[3px] hover:border-accent hover:text-text"
        >
          <ArrowLeft size={16} /> {ui.infoBack}
        </Link>

        <p className="mb-3 mt-[30px] font-mono text-[12.5px] uppercase tracking-[0.16em] text-accent-strong">
          {page.kicker}
        </p>
        <h1 className="text-balance font-display text-[clamp(30px,4vw,46px)] font-bold leading-[1.08] tracking-tight">
          {page.title}
        </h1>
        <p className="mt-4 max-w-[640px] text-pretty text-[17px] text-text-2">{page.intro}</p>
        <p className="mt-3.5 font-mono text-xs text-text-3">{page.updated}</p>

        <div className="mt-10 flex flex-col gap-4">
          {page.sections.map((section, i) => (
            <Reveal
              key={section.heading}
              delay={i * 0.04}
              className="rounded-[18px] border border-border bg-surface p-[24px_26px] shadow-ds-sm transition-all hover:translate-x-1 hover:border-accent"
            >
              <h2 className="mb-3 flex items-center gap-3 font-display text-[19px] font-semibold tracking-tight">
                <span className="font-mono text-[13px] text-accent-strong">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {section.heading}
              </h2>
              <p className="text-pretty text-[15px] leading-[1.65] text-text-2">{section.body}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-3.5 rounded-2xl border border-accent bg-accent-soft p-[22px_24px]">
          <span className="font-display text-[16.5px] font-semibold text-text">{page.ctaText}</span>
          <SectionLink
            locale={locale}
            hash="#contact"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-[14.5px] font-semibold text-on-accent transition-transform hover:-translate-y-0.5"
          >
            {ui.headerCta} <ArrowRight size={16} />
          </SectionLink>
        </div>
      </div>
    </main>
  );
}
