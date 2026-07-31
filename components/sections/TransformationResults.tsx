"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { results } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { staggerContainer, staggerItem, revealViewport } from "@/lib/motion";

export function TransformationResults() {
  return (
    <section id="results" className="relative overflow-hidden bg-background py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow={results.eyebrow} heading={results.heading} description="Training, equipment, and gym setup — all under one roof." />

        <motion.dl
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="mt-14 grid grid-cols-2 gap-8 border-y border-line py-10 md:grid-cols-4"
        >
          {results.stats.map((stat) => (
            <motion.div key={stat.label} variants={staggerItem} className="text-center md:text-left">
              <dt className="font-display text-4xl font-semibold text-foreground md:text-5xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dt>
              <dd className="mt-2 text-xs uppercase tracking-wide text-muted md:text-sm">{stat.label}</dd>
            </motion.div>
          ))}
        </motion.dl>

        <div className="mt-16 flex justify-center">
          <Reveal className="w-full max-w-2xl">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-line">
              <Image src={results.image.src} alt={results.image.alt} fill sizes="(max-width: 768px) 100vw, 700px" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
