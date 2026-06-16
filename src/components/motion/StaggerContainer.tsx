"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

/**
 * Wraps a grid/list so children using `staggerItem` (or <Reveal delay>) appear in
 * sequence. Children control their own transitions; this only orchestrates timing.
 */
export function StaggerContainer({ children, ...props }: HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ amount: 0.12, margin: "0px 0px -6% 0px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.07 } },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export const staggerItem = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
