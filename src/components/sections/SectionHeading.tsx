import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  kicker,
  title,
  subtitle,
  className,
  align = "center",
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal
      className={cn(
        "mb-12",
        align === "center" ? "mx-auto max-w-[700px] text-center" : "max-w-[640px]",
        className
      )}
    >
      <p className="mb-3.5 font-mono text-[12.5px] uppercase tracking-[0.16em] text-accent-strong">
        {kicker}
      </p>
      <h2 className="text-balance font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.1] tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-pretty text-[17px] text-text-2">{subtitle}</p>
      )}
    </Reveal>
  );
}
