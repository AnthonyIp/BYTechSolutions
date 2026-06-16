"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Project media gallery used inside the modal. Falls back to placeholder gradient
 * tiles (3 by default) when a project has no real screenshots yet.
 */
export function ProjectGallery({
  images,
  activeIndex,
  onSelect,
  hue,
  title,
}: {
  images: string[];
  activeIndex: number;
  onSelect: (index: number) => void;
  hue: number;
  title: string;
}) {
  const hasImages = images.length > 0;
  const slots = hasImages ? images : [0, 1, 2];
  const active = activeIndex % slots.length;

  return (
    <>
      <div
        className="relative h-[300px]"
        style={{
          background: `repeating-linear-gradient(135deg, oklch(0.7 0.1 ${hue + active * 22} / 0.2) 0 13px, transparent 13px 26px), var(--surface-2)`,
        }}
      >
        {hasImages ? (
          <Image
            src={images[active]}
            alt={`${title} — ${active + 1}/${slots.length}`}
            fill
            sizes="760px"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center">
            <span className="rounded-lg border border-dashed border-border-2 bg-surface px-3.5 py-2 font-mono text-xs text-text-3">
              screenshot {active + 1}/{slots.length}
            </span>
          </div>
        )}
      </div>

      {slots.length > 1 && (
        <div className="flex gap-2.5 border-b border-border px-7 py-3">
          {slots.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Image ${i + 1}`}
              aria-current={i === active}
              onClick={() => onSelect(i)}
              className={cn(
                "h-12 flex-1 rounded-[9px] border-2 transition-colors",
                i === active ? "border-accent" : "border-border"
              )}
              style={{
                background: `repeating-linear-gradient(135deg, oklch(0.7 0.1 ${hue + i * 22} / 0.25) 0 7px, transparent 7px 14px), var(--surface-2)`,
              }}
            />
          ))}
        </div>
      )}
    </>
  );
}
