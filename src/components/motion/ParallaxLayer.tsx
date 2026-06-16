"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

type ParallaxLayerProps = {
  children?: ReactNode;
  /** Relative scroll speed. Positive moves down, negative moves up. */
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
  "aria-hidden"?: boolean;
};

/**
 * Subtle parallax driven by the page scroll. Disabled under reduced-motion so the
 * layer stays perfectly still for users who opt out.
 */
export function ParallaxLayer({
  children,
  speed = 0.1,
  className,
  style,
  ...rest
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 1000 * speed * 0.15]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ ...style, y: reduced ? 0 : y }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
