"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { fadeUp, revealViewport } from "@/lib/motion";

export function Testimonials() {
  return (
    <section className="relative bg-surface py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Client Voices"
          heading="Reviews are on the way"
          align="center"
          className="mx-auto"
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="mx-auto mt-14 max-w-2xl rounded-2xl border border-dashed border-line bg-background p-10 text-center"
        >
          <Quote className="mx-auto mb-5 text-accent-green/40" size={32} />
          <div className="mb-4 flex justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} className="text-line" />
            ))}
          </div>
          <p className="text-base leading-relaxed text-muted md:text-lg">
            We&apos;re just getting client reviews collected — book a session with Coach WallyG and
            be one of the first voices featured here.
          </p>
          <Button href="/contact" className="mt-7">
            Book Free Consultation
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
