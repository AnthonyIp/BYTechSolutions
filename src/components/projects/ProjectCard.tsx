"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/types/project";
import { statusHue } from "@/lib/projectFilters";

export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  const reduced = useReducedMotion();
  const hue = statusHue[project.status];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduced ? undefined : { y: -7 }}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(project);
        }
      }}
      className="group cursor-pointer overflow-hidden rounded-[18px] border border-border bg-surface transition-colors hover:border-accent hover:shadow-ds"
    >
      <div
        className="relative h-[172px] overflow-hidden"
        style={{
          background: `repeating-linear-gradient(135deg, oklch(0.7 0.1 ${hue} / 0.18) 0 11px, transparent 11px 22px), var(--surface-2)`,
        }}
      >
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center transition-transform duration-500 group-hover:scale-105">
            <span className="rounded-lg border border-dashed border-border-2 bg-surface px-3 py-1.5 font-mono text-[11px] tracking-wide text-text-3">
              screenshot · {project.id}
            </span>
          </div>
        )}
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1.5 font-mono text-[10.5px] font-semibold shadow-ds-sm">
          <span
            className="h-[7px] w-[7px] rounded-full"
            style={{ background: `oklch(0.62 0.16 ${hue})` }}
          />
          {project.statusLabel}
        </span>
      </div>
      <div className="p-[20px_20px_22px]">
        <div className="mb-2.5 font-mono text-[11px] tracking-wide text-accent-strong">
          {project.type} · {project.period}
        </div>
        <h3 className="mb-2.5 font-display text-[18px] font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="mb-[15px] text-[14px] leading-[1.55] text-text-2">
          {project.shortDescription}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-border bg-bg-2 px-2.5 py-1 font-mono text-[11px] text-text-2"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
