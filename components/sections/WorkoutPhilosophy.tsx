"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal, TrendingUp, BatteryCharging, type LucideIcon } from "lucide-react";
import { philosophy } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, staggerItem, revealViewport } from "@/lib/motion";

const iconMap: Record<string, LucideIcon> = {
  SlidersHorizontal,
  TrendingUp,
  BatteryCharging,
};

export function WorkoutPhilosophy() {
  return (
    <section className="relative bg-surface py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow={philosophy.eyebrow}
          heading={philosophy.heading}
          description={philosophy.intro}
          align="center"
          className="mx-auto"
        />

        <motion.div
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="relative mt-16 grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          {philosophy.pillars.map((pillar, i) => {
            const Icon = iconMap[pillar.icon];
            return (
              <motion.div
                key={pillar.title}
                variants={staggerItem}
                className="relative flex flex-col items-center rounded-2xl border border-line bg-background p-8 text-center"
              >
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-accent-green/30 bg-accent-green/10 text-accent-green">
                  {Icon && <Icon size={24} />}
                </span>
                <h3 className="font-heading text-xl font-semibold text-foreground">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{pillar.description}</p>
                {i < philosophy.pillars.length - 1 && (
                  <span className="absolute -right-4 top-1/2 hidden h-px w-8 -translate-y-1/2 bg-line md:block" />
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
