"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { X, ArrowRight, ExternalLink, Github } from "lucide-react";
import type { Locale, Ui } from "@/types/content";
import type { Project } from "@/types/project";
import { statusHue } from "@/lib/projectFilters";
import { scrollToHash } from "@/lib/scroll";
import { ProjectGallery } from "./ProjectGallery";

export function ProjectModal({
  project,
  ui,
  onClose,
}: {
  project: Project;
  ui: Ui;
  locale: Locale;
  onClose: () => void;
}) {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const hue = statusHue[project.status];

  // Scroll lock + initial focus + Escape
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const trapTab = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
      'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const goContact = () => {
    onClose();
    window.setTimeout(() => scrollToHash("#contact"), 120);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-[oklch(0.18_0.02_160/0.55)] px-4 py-[clamp(16px,5vh,60px)] backdrop-blur-[5px]"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onKeyDown={trapTab}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="w-[min(760px,100%)] overflow-hidden rounded-[22px] border border-border bg-surface shadow-ds-lg"
      >
        <div className="relative">
          <ProjectGallery
            images={project.gallery}
            activeIndex={galleryIndex}
            onSelect={setGalleryIndex}
            hue={hue}
            title={project.title}
          />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={ui.mClose}
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-[11px] border border-border bg-surface shadow-ds-sm transition-all hover:rotate-90 hover:bg-bg-2"
          >
            <X size={20} strokeWidth={2} />
          </button>
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[11px] font-semibold shadow-ds-sm">
            <span className="h-[7px] w-[7px] rounded-full" style={{ background: `oklch(0.62 0.16 ${hue})` }} />
            {project.statusLabel}
          </span>
        </div>

        <div className="p-7">
          <div className="mb-2 font-mono text-[11.5px] tracking-wide text-accent-strong">
            {project.type} · {project.period}
          </div>
          <h3 className="mb-2.5 font-display text-[26px] font-bold tracking-tight">
            {project.title}
          </h3>
          <p className="mb-6 text-[15.5px] leading-[1.6] text-text-2">
            {project.shortDescription}
          </p>

          <div className="flex flex-col gap-[18px]">
            <DetailRow color="oklch(0.7 0.1 25)" label={ui.mProblem} text={project.problem} />
            <DetailRow color="oklch(0.78 0.11 85)" label={ui.mSolution} text={project.solution} />
            <DetailRow color="var(--accent)" label={ui.mResults} text={project.benefit} emphasis />
          </div>

          <div className="mt-6">
            <div className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-text-3">
              {ui.mStack}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-border bg-bg-2 px-3 py-1.5 font-mono text-xs text-text-2"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-6 flex flex-wrap gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-border-2 bg-surface px-[18px] text-sm font-semibold transition-colors hover:border-accent"
                >
                  <ExternalLink size={17} strokeWidth={1.8} /> {ui.mLive}
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-border-2 bg-surface px-[18px] text-sm font-semibold transition-colors hover:border-accent"
                >
                  <Github size={17} strokeWidth={1.8} /> {ui.mGithub}
                </a>
              )}
            </div>
          )}

          <div className="mt-[26px] flex flex-wrap items-center justify-between gap-3.5 rounded-[15px] border border-accent bg-accent-soft p-[20px_22px]">
            <span className="font-display text-[16.5px] font-semibold text-text">
              {ui.mSimilar}
            </span>
            <button
              type="button"
              onClick={goContact}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-[14.5px] font-semibold text-on-accent transition-transform hover:-translate-y-0.5"
            >
              {ui.mSimilarCta} <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function DetailRow({
  color,
  label,
  text,
  emphasis = false,
}: {
  color: string;
  label: string;
  text: string;
  emphasis?: boolean;
}) {
  return (
    <div className="flex gap-3.5">
      <span className="w-1 flex-shrink-0 rounded-sm" style={{ background: color }} />
      <div>
        <div
          className={
            "mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] " +
            (emphasis ? "text-accent-strong" : "text-text-3")
          }
        >
          {label}
        </div>
        <p
          className={
            "text-[14.5px] leading-[1.6] " + (emphasis ? "font-medium text-text" : "text-text-2")
          }
        >
          {text}
        </p>
      </div>
    </div>
  );
}
