import { Search } from "lucide-react";

export function ProjectEmptyState({
  title,
  subtitle,
  resetLabel,
  onReset,
}: {
  title: string;
  subtitle: string;
  resetLabel: string;
  onReset: () => void;
}) {
  return (
    <div className="rounded-[18px] border border-dashed border-border-2 bg-surface px-6 py-16 text-center">
      <div className="mx-auto mb-[18px] grid h-14 w-14 place-items-center rounded-[15px] border border-border bg-bg-2">
        <Search size={26} strokeWidth={1.7} className="text-text-3" />
      </div>
      <h3 className="mb-2 font-display text-xl font-semibold">{title}</h3>
      <p className="mb-5 text-text-2">{subtitle}</p>
      <button
        type="button"
        onClick={onReset}
        className="h-11 rounded-xl bg-accent px-[22px] font-semibold text-on-accent transition-colors hover:bg-accent-strong"
      >
        {resetLabel}
      </button>
    </div>
  );
}
