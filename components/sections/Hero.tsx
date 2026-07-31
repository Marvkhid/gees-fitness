"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { hero } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { PulseDivider } from "@/components/ui/PulseDivider";
import { EASE_SIGNATURE, staggerContainer, staggerItem } from "@/lib/motion";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const glowX = useMotionValue(0.5);
  const glowY = useMotionValue(0.3);
  const smoothX = useSpring(glowX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(glowY, { stiffness: 60, damping: 20 });
  const glowBackground = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) => `radial-gradient(600px circle at ${x * 100}% ${y * 100}%, rgba(50,215,75,0.14), transparent 70%)`,
  );

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    glowX.set((e.clientX - rect.left) / rect.width);
    glowY.set((e.clientY - rect.top) / rect.height);
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-background pt-20"
    >
      <motion.div style={{ y: imageY }} className="absolute inset-0 -top-[10%] h-[120%] w-full">
        <Image src={hero.image.src} alt={hero.image.alt} fill priority sizes="100vw" className="object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/20 to-transparent" />
      </motion.div>

      <motion.div aria-hidden style={{ background: glowBackground }} className="pointer-events-none absolute inset-0" />

      <div aria-hidden className="absolute right-[8%] top-[18%] h-64 w-64 rounded-full bg-accent-green/10 blur-3xl animate-float-slow" />
      <div aria-hidden className="absolute left-[6%] top-[42%] h-48 w-48 rounded-full bg-accent-orange/10 blur-3xl animate-float-slower" />

      <Container className="relative z-10 pb-16 pt-40 md:pb-20">
        <motion.div variants={staggerContainer(0.15)} initial="hidden" animate="visible" style={{ opacity: contentOpacity }}>
          <motion.span
            variants={staggerItem}
            className="mb-6 inline-flex items-center gap-2 font-heading text-xs font-medium uppercase tracking-[0.22em] text-accent-green"
          >
            <span className="h-px w-8 bg-accent-green" />
            {hero.eyebrow}
          </motion.span>

          <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            {hero.headline.map((line) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  variants={staggerItem}
                  className="block"
                  style={line === hero.headline[1] ? { color: "var(--color-accent-green)" } : undefined}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={staggerItem} className="mt-7 max-w-lg text-balance font-body text-lg leading-relaxed text-muted md:text-xl">
            {hero.subheadline}
          </motion.p>

          <motion.div variants={staggerItem} className="mt-10 flex flex-wrap items-center gap-4">
            <Button href={hero.primaryCta.href} size="lg">
              {hero.primaryCta.label}
              <ArrowRight size={16} />
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary" size="lg">
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
        </motion.div>

        <div className="mt-16 md:mt-20">
          <PulseDivider className="mb-8 max-w-xl" />
          <motion.dl variants={staggerContainer(0.12, 0.4)} initial="hidden" animate="visible" className="grid max-w-xl grid-cols-3 gap-6">
            {hero.badges.map((badge) => (
              <motion.div key={badge.label} variants={staggerItem}>
                <dt className="font-display text-3xl font-semibold text-foreground md:text-4xl">
                  <Counter value={badge.value} suffix={badge.suffix} />
                </dt>
                <dd className="mt-1 text-xs uppercase tracking-wide text-muted md:text-sm">{badge.label}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 1.4, duration: 0.8, ease: EASE_SIGNATURE } }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-muted-2">Scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-muted-2 to-transparent" />
      </motion.div>
    </section>
  );
}
