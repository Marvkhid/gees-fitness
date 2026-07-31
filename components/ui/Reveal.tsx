"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_SIGNATURE, revealViewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={revealViewport}
      transition={{ duration: 0.7, ease: EASE_SIGNATURE, delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
