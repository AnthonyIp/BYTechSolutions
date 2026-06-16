"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type RevealProps = HTMLMotionProps<"div"> & {
  /** Stagger / entrance delay in seconds. */
  delay?: number;
  /** Vertical travel distance in px. */
  y?: number;
};

/**
 * Scroll reveal that animates in both directions (like the maquette): elements fade
 * up when they enter the viewport and reset when they leave. Respects reduced motion.
 */
export function Reveal({ delay = 0, y = 26, className, children, ...props }: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ amount: 0.15 }}
        transition={{ duration: 0.35 }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.18, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
