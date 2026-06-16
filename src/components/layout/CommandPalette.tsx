"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";
import { scrollToHash } from "@/lib/scroll";

export type PaletteItem = { label: string; href: string };

export function CommandPalette({
  items,
  placeholder,
  emptyLabel,
}: {
  items: PaletteItem[];
  placeholder: string;
  emptyLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        setQuery("");
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      const id = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => {
        window.clearTimeout(id);
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = "";
  }, [open]);

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    return items.filter((i) => i.label.toLowerCase().includes(q));
  }, [items, query]);

  const go = (href: string) => {
    setOpen(false);
    scrollToHash(href);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[90] flex justify-center bg-[oklch(0.2_0.02_160/0.45)] px-4 pt-[14vh] backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={placeholder}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-fit max-h-[70vh] w-[min(560px,92vw)] flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-ds-lg"
          >
            <div className="flex items-center gap-3 border-b border-border px-5 py-4">
              <Search size={20} strokeWidth={1.7} className="text-text-3" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                className="flex-1 bg-transparent text-base outline-none placeholder:text-text-3"
              />
              <kbd className="rounded-md border border-border px-1.5 py-1 font-mono text-[11px] text-text-3">
                esc
              </kbd>
            </div>
            <div className="overflow-y-auto p-2">
              {results.length > 0 ? (
                results.map((r) => (
                  <button
                    key={r.href + r.label}
                    type="button"
                    onClick={() => go(r.href)}
                    className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left transition-colors hover:bg-bg-2"
                  >
                    <span className="grid h-[30px] w-[30px] place-items-center rounded-lg bg-accent-soft text-accent-strong">
                      <ArrowRight size={15} />
                    </span>
                    <span className="text-[15px] font-medium">{r.label}</span>
                  </button>
                ))
              ) : (
                <div className="p-8 text-center text-sm text-text-3">{emptyLabel}</div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
