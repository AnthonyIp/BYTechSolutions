"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastType = "success" | "error";
type Toast = { id: number; type: ToastType; message: string };

type ToastContextValue = {
  toast: (type: ToastType, message: string) => void;
};

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  const toast = React.useCallback((type: ToastType, message: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, type, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex flex-col items-center gap-3 px-4">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "pointer-events-auto flex max-w-[calc(100vw-32px)] items-center gap-3 rounded-2xl border bg-surface px-5 py-4 shadow-ds-lg",
                t.type === "success" ? "border-accent" : "border-[oklch(0.7_0.15_25)]"
              )}
            >
              <span
                className={cn(
                  "grid h-[30px] w-[30px] flex-shrink-0 place-items-center rounded-lg",
                  t.type === "success"
                    ? "bg-accent-soft text-accent-strong"
                    : "bg-[oklch(0.93_0.05_25)] text-[oklch(0.55_0.18_25)]"
                )}
              >
                {t.type === "success" ? (
                  <Check size={16} strokeWidth={2.4} />
                ) : (
                  <AlertCircle size={16} strokeWidth={2.2} />
                )}
              </span>
              <span className="text-sm font-medium text-text">{t.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
