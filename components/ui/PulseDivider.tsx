"use client";

import { motion } from "framer-motion";
import { EASE_SIGNATURE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const PULSE_PATH = "M0,30 L328,30 L344,30 L352,18 L360,42 L368,6 L377,30 L392,30 L800,30";

export function PulseDivider({ className }: { className?: string }) {
  return (
    <div className={cn("relative w-full", className)} aria-hidden>
      <svg viewBox="0 0 800 60" preserveAspectRatio="none" className="h-[18px] w-full overflow-visible md:h-6">
        <path d={PULSE_PATH} fill="none" stroke="var(--color-line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <motion.path
          d={PULSE_PATH}
          fill="none"
          stroke="var(--color-accent-green)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          style={{ filter: "drop-shadow(0 0 6px rgba(50,215,75,0.65))" }}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-40% 0px -40% 0px" }}
          transition={{ duration: 1.4, ease: EASE_SIGNATURE }}
        />
      </svg>
    </div>
  );
}
