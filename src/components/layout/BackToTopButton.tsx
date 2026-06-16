"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useScrolled } from "@/hooks/useScrollState";

export function BackToTopButton({ label }: { label: string }) {
  const show = useScrolled(600);
  const reduced = useReducedMotion();

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })
          }
          aria-label={label}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          whileHover={reduced ? undefined : { y: -3 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-[55] grid h-12 w-12 place-items-center rounded-[14px] bg-accent text-on-accent shadow-ds transition-colors hover:bg-accent-strong"
        >
          <ArrowUp size={22} strokeWidth={2.2} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
