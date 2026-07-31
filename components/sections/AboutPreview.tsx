"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { about } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { fadeUp, revealViewport } from "@/lib/motion";

export function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-background py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-line">
              <Image src={about.image.src} alt={about.image.alt} fill sizes="(max-width: 1024px) 100vw, 480px" className="object-cover object-top" />
            </div>
          </motion.div>

          <div className="order-1 lg:order-2">
            <SectionHeading eyebrow={about.eyebrow} heading={about.heading} />
            <Reveal delay={0.1} className="mt-6">
              <p className="text-base leading-relaxed text-muted md:text-lg">{about.bioShort}</p>
            </Reveal>
            <Reveal delay={0.2} className="mt-8">
              <Button href="/about" variant="secondary">
                Our Full Story
                <ArrowUpRight size={16} />
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
