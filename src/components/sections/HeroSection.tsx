"use client";

import { ArrowRight, Check } from "lucide-react";
import type { Locale, Ui } from "@/types/content";
import { Reveal } from "@/components/motion/Reveal";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { PointerGlow } from "@/components/motion/PointerGlow";
import { SectionLink } from "@/components/layout/SectionLink";

export function HeroSection({ ui, locale }: { ui: Ui; locale: Locale }) {
  return (
    <section className="relative flex min-h-[calc(100vh-72px)] flex-col justify-center overflow-hidden px-6 py-[clamp(40px,6vw,72px)] pb-[clamp(28px,4vw,52px)]">
      {/* Parallax gradient blobs */}
      <ParallaxLayer
        aria-hidden
        speed={0.18}
        className="pointer-events-none absolute -right-20 -top-[120px] h-[520px] w-[520px] rounded-full opacity-[0.16] blur-[20px]"
        style={{ background: "radial-gradient(circle at 30% 30%, var(--accent), transparent 68%)" }}
      />
      <ParallaxLayer
        aria-hidden
        speed={-0.12}
        className="pointer-events-none absolute -bottom-40 -left-24 h-[460px] w-[460px] rounded-full opacity-[0.12] blur-[24px]"
        style={{ background: "radial-gradient(circle at 50% 50%, var(--mint), transparent 70%)" }}
      />
      <div aria-hidden className="grid-mask pointer-events-none absolute inset-0" />
      <PointerGlow />

      <div className="relative mx-auto grid max-w-site items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[12.5px] font-medium text-text-2 shadow-ds-sm">
            <span className="relative h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-accent" />
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent" />
            </span>
            {ui.heroBadge}
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 text-balance font-display text-[clamp(36px,5.2vw,62px)] font-bold leading-[1.04] tracking-[-0.03em]">
              {ui.heroTitleA}{" "}
              <span className="bg-gradient-to-br from-accent to-mint bg-clip-text text-transparent">
                {ui.heroTitleB}
              </span>{" "}
              {ui.heroTitleC}
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-5 max-w-[560px] text-pretty text-[clamp(16px,1.5vw,19px)] text-text-2">
              {ui.heroSub}
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-8 flex flex-wrap gap-3.5">
            <SectionLink
              locale={locale}
              hash="#contact"
              className="inline-flex h-[52px] items-center gap-2.5 rounded-[13px] bg-accent px-[26px] text-base font-semibold text-on-accent shadow-ds transition-all hover:-translate-y-[3px] hover:bg-accent-strong hover:shadow-ds-lg"
            >
              {ui.heroCtaPrimary} <ArrowRight size={18} />
            </SectionLink>
            <SectionLink
              locale={locale}
              hash="#realisations"
              className="inline-flex h-[52px] items-center gap-2.5 rounded-[13px] border border-border-2 bg-surface px-6 text-base font-semibold transition-all hover:-translate-y-[3px] hover:border-accent"
            >
              {ui.heroCtaSecondary}
            </SectionLink>
          </Reveal>

          <Reveal delay={0.32}>
            <ul className="mt-9 flex flex-wrap gap-x-[22px] gap-y-2.5">
              {ui.heroBullets.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-2.5 text-[14.5px] font-medium text-text-2"
                >
                  <span className="grid h-5 w-5 place-items-center rounded-md bg-accent-soft text-accent-strong">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Code card + floating badges */}
        <Reveal delay={0.1} className="relative hidden lg:block">
          <ParallaxLayer speed={0.06} className="relative overflow-hidden rounded-[20px] border border-border bg-surface shadow-ds-lg">
            <div className="flex items-center gap-2 border-b border-border bg-surface-2 px-4 py-3.5">
              <span className="h-[11px] w-[11px] rounded-full bg-[oklch(0.7_0.13_25)]" />
              <span className="h-[11px] w-[11px] rounded-full bg-[oklch(0.82_0.11_85)]" />
              <span className="h-[11px] w-[11px] rounded-full bg-accent" />
              <span className="ml-2.5 font-mono text-[11.5px] text-text-3">bytech.config.ts</span>
            </div>
            <div className="px-[18px] py-[18px] pb-5 font-mono text-[12.5px] leading-[1.85]">
              <div>
                <span className="text-text-3">const</span>{" "}
                <span className="text-accent-strong">project</span> = {"{"}
              </div>
              <div className="pl-[18px]">
                <span className="text-text-2">stack</span>: [
                <span className="text-accent">&quot;PHP&quot;</span>,{" "}
                <span className="text-accent">&quot;TS&quot;</span>,{" "}
                <span className="text-accent">&quot;n8n&quot;</span>],
              </div>
              <div className="pl-[18px]">
                <span className="text-text-2">focus</span>:{" "}
                <span className="text-accent">&quot;performance&quot;</span>,
              </div>
              <div className="pl-[18px]">
                <span className="text-text-2">delivery</span>:{" "}
                <span className="text-accent">&quot;clean &amp; clear&quot;</span>,
              </div>
              <div>{"};"}</div>
            </div>
          </ParallaxLayer>

          <div className="absolute -bottom-6 -right-[18px] flex animate-floaty items-center gap-3 rounded-[15px] border border-border bg-surface px-[17px] py-3.5 shadow-ds">
            <span className="grid h-10 w-10 place-items-center rounded-[11px] bg-accent-soft font-display font-bold text-accent-strong">
              8
            </span>
            <div>
              <div className="font-display text-[15px] font-bold">{ui.heroFloatYears}</div>
              <div className="text-xs text-text-3">{ui.heroFloatYearsSub}</div>
            </div>
          </div>

          <div className="absolute -left-6 -top-[22px] flex animate-floaty2 items-center gap-2.5 rounded-[14px] border border-border bg-surface px-[15px] py-3 shadow-ds">
            <span className="h-[9px] w-[9px] rounded-full bg-accent shadow-[0_0_0_4px_var(--accent-soft)]" />
            <span className="font-mono text-[12.5px] font-semibold">n8n · API · CI</span>
          </div>
        </Reveal>
      </div>

      <SectionLink
        locale={locale}
        hash="#confiance"
        aria-hidden
        tabIndex={-1}
        className="mx-auto mt-[clamp(40px,6vw,70px)] flex w-fit flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-text-3"
      >
        {ui.heroScroll}
        <span className="relative flex h-[38px] w-6 justify-center rounded-[14px] border-2 border-border-2 pt-[7px]">
          <span className="h-2 w-1 animate-scrolldot rounded-[3px] bg-accent" />
        </span>
      </SectionLink>
    </section>
  );
}
