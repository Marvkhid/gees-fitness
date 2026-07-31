"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { pricing } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { staggerContainer, staggerItem, revealViewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="relative bg-background py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Get Started"
          heading="Pricing built around what you need"
          description="Every training plan, equipment order, and gym setup is scoped to you — reach out for exact pricing."
          align="center"
          className="mx-auto"
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {pricing.map((tier) => (
            <motion.div
              key={tier.name}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className={cn(
                "relative flex flex-col rounded-2xl border p-8",
                tier.highlighted
                  ? "border-accent-green bg-surface shadow-[0_0_50px_-12px_rgba(50,215,75,0.35)] lg:-my-4 lg:py-12"
                  : "border-line bg-surface",
              )}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent-green px-4 py-1 font-heading text-xs font-semibold uppercase tracking-wide text-background">
                  Most Popular
                </span>
              )}

              <h3 className="font-heading text-xl font-semibold text-foreground">{tier.name}</h3>
              <p className="mt-2 text-sm text-muted">{tier.description}</p>

              <ul className="mt-8 flex-1 space-y-3.5">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-muted">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent-green" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button href="/contact" variant={tier.highlighted ? "primary" : "secondary"} className="mt-8 w-full">
                {tier.cta}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
