"use client";

import { motion } from "framer-motion";
import { fadeUp, revealViewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ eyebrow, heading, description, align = "left", className }: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}
    >
      {eyebrow && (
        <span className="mb-4 inline-flex items-center gap-2 font-heading text-xs font-medium uppercase tracking-[0.2em] text-accent-green">
          <span className="h-px w-6 bg-accent-green" aria-hidden />
          {eyebrow}
        </span>
      )}
      <h2 className="text-balance font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl md:text-5xl">
        {heading}
      </h2>
      {description && (
        <p className="mt-5 text-balance font-body text-base leading-relaxed text-muted md:text-lg">{description}</p>
      )}
    </motion.div>
  );
}
