"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { programs } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { staggerContainer, staggerItem, revealViewport } from "@/lib/motion";

export function Programs() {
  return (
    <section id="programs" className="relative bg-background py-24 md:py-32">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Services"
            heading="Six services, one goal"
            description="Training, equipment, and gym setup — everything you need to get fit, in one place."
          />
          <Button href="/programs" variant="secondary" className="hidden shrink-0 md:inline-flex">
            View All Services
            <ArrowUpRight size={16} />
          </Button>
        </div>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {programs.map((program) => (
            <motion.div key={program.slug} variants={staggerItem} className="group relative">
              <Link href={`/programs#${program.slug}`} id={program.slug} className="block overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={program.image.src}
                    alt={program.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/10 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold text-foreground">{program.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{program.shortDescription}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-medium text-accent-green">
                    Learn more
                    <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 flex justify-center md:hidden">
          <Button href="/programs" variant="secondary">
            View All Services
            <ArrowUpRight size={16} />
          </Button>
        </div>
      </Container>
    </section>
  );
}
