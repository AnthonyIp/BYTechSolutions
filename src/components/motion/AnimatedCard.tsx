"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type AnimatedCardProps = HTMLMotionProps<"article"> & {
  /** Lift distance on hover in px. */
  lift?: number;
};

/** Card with a premium hover lift; combine with `Reveal` for entrance animation. */
export function AnimatedCard({ lift = 6, className, children, ...props }: AnimatedCardProps) {
  const reduced = useReducedMotion();
  return (
    <motion.article
      whileHover={reduced ? undefined : { y: -lift }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.article>
  );
}
