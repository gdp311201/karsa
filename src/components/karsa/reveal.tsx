"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

// Aligned with Elixir Royal `move-up` keyframe (opacity 0 → 1, y offset → 0,
// duration ~1s ease-out). Kept slightly shorter (0.9s) and a smaller y for the
// lighter landing page so reveals feel premium without being theatrical.
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

export function Reveal({
  children,
  delay = 0,
  className,
  y = 32,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.9, ease: "easeOut", delay },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
