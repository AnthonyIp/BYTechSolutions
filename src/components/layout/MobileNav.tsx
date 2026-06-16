"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import type { Locale } from "@/types/content";
import type { Ui } from "@/types/content";
import { SectionLink } from "./SectionLink";

export function MobileNav({ ui, locale }: { ui: Ui; locale: Locale }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={ui.menuAria}
        aria-expanded={open}
        className="grid h-10 w-10 place-items-center rounded-[10px] border border-border bg-surface"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-[72px] overflow-hidden border-t border-border bg-surface"
          >
            <nav className="flex flex-col gap-0.5 px-6 py-4 pb-5">
              {ui.nav.map((n) => (
                <SectionLink
                  key={n.id}
                  locale={locale}
                  hash={n.href}
                  onNavigate={() => setOpen(false)}
                  className="rounded-xl border-b border-border px-3 py-3.5 text-base font-medium last:border-b-0 hover:bg-bg-2"
                >
                  {n.label}
                </SectionLink>
              ))}
              <SectionLink
                locale={locale}
                hash="#contact"
                onNavigate={() => setOpen(false)}
                className="mt-3.5 flex h-12 items-center justify-center rounded-xl bg-accent font-semibold text-on-accent"
              >
                {ui.headerCta}
              </SectionLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
