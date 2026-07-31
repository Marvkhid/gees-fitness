"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { blogPreview } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, staggerItem, revealViewport } from "@/lib/motion";

export function BlogPreview() {
  return (
    <section className="relative bg-surface py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="From the Blog" heading="Training notes worth reading" description="Short, practical writing on training, nutrition, and getting started." />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {blogPreview.map((post) => (
            <motion.article
              key={post.slug}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="flex h-full flex-col rounded-2xl border border-line bg-background p-7"
            >
              <span className="font-heading text-xs font-medium uppercase tracking-[0.16em] text-accent-green">{post.category}</span>
              <h3 className="mt-4 font-heading text-lg font-semibold leading-snug text-foreground">{post.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 font-heading text-sm font-medium text-foreground/80">
                Read more
                <ArrowUpRight size={14} />
              </span>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
