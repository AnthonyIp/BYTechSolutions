"use client";

import { ALL_FILTER } from "@/lib/projectFilters";
import { cn } from "@/lib/utils";

export function ProjectFilters({
  technologies,
  active,
  onChange,
  allLabel,
}: {
  technologies: string[];
  active: string;
  onChange: (value: string) => void;
  allLabel: string;
}) {
  const filters = [{ key: ALL_FILTER, label: allLabel }, ...technologies.map((t) => ({ key: t, label: t }))];

  return (
    <div
      role="group"
      aria-label="Filtres"
      className="mb-9 flex flex-wrap justify-center gap-2.5"
    >
      {filters.map((f) => {
        const isActive = f.key === active;
        return (
          <button
            key={f.key}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(f.key)}
            className={cn(
              "rounded-full border px-4 py-2.5 font-mono text-[12.5px] font-medium transition-all hover:border-accent",
              isActive
                ? "border-accent bg-accent text-on-accent"
                : "border-border-2 bg-surface text-text-2"
            )}
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}
