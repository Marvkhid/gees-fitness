"use client";

import { motion } from "framer-motion";
import {
  BadgeCheck,
  FlaskConical,
  SlidersHorizontal,
  MessageCircle,
  Apple,
  CalendarCheck,
  LineChart,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { whyChooseMe } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, staggerItem, revealViewport } from "@/lib/motion";

const iconMap: Record<string, LucideIcon> = {
  BadgeCheck,
  FlaskConical,
  SlidersHorizontal,
  MessageCircle,
  Apple,
  CalendarCheck,
  LineChart,
  ShieldCheck,
};

export function WhyChooseMe() {
  return (
    <section id="why-choose-me" className="relative bg-background py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why Gee's Fitness"
          heading="Everything you need, in one place"
          description="Not just training — equipment, gym setup, and coaching built around you."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {whyChooseMe.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group rounded-2xl border border-line bg-surface p-7 transition-colors duration-300 hover:border-accent-green/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-green/10 text-accent-green transition-colors duration-300 group-hover:bg-accent-green group-hover:text-background">
                  {Icon && <Icon size={22} />}
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
