import type { Trust, Ui } from "@/types/content";
import { Reveal } from "@/components/motion/Reveal";

export function TrustSection({ trust, ui }: { trust: Trust; ui: Ui }) {
  return (
    <section
      id="confiance"
      className="border-y border-border bg-bg-2 px-6 py-[clamp(40px,6vw,72px)]"
    >
      <div className="mx-auto max-w-site">
        <Reveal>
          <p className="mb-7 text-center font-mono text-[12.5px] uppercase tracking-[0.16em] text-accent-strong">
            {ui.trustKicker}
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {trust.map((item, i) => (
            <Reveal
              key={item.value + item.label}
              delay={(i % 3) * 0.05}
              className="rounded-2xl border border-border bg-surface p-[22px_14px] text-center transition-all hover:-translate-y-1 hover:border-accent"
            >
              <div className="bg-gradient-to-br from-accent to-mint bg-clip-text font-display text-[clamp(22px,2.4vw,30px)] font-bold text-transparent">
                {item.value}
              </div>
              <div className="mt-[7px] text-[13px] font-medium leading-[1.4] text-text-2">
                {item.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
