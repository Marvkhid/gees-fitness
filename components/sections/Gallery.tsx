"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { gallery } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { EASE_SIGNATURE } from "@/lib/motion";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? i : (i + 1) % gallery.length));
      if (e.key === "ArrowLeft") setActiveIndex((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length));
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  return (
    <section className="relative bg-surface py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Gallery" heading="Inside Gee's Fitness" description="Our equipment, our facility, and real sessions in progress." />

        <div className="mt-14 columns-2 gap-4 sm:columns-3 [&>*]:mb-4">
          {gallery.map((image, i) => (
            <Reveal key={image.src} delay={(i % 3) * 0.06} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                className="group relative block w-full overflow-hidden rounded-xl border border-line"
                aria-label={`Open image: ${image.alt}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={500}
                  height={i % 3 === 0 ? 620 : 420}
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="p-4 font-heading text-xs font-medium uppercase tracking-wide text-foreground">{image.category}</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-background/95 p-4 backdrop-blur-md md:p-10"
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close preview"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-line text-foreground hover:border-accent-green hover:text-accent-green"
            >
              <X size={20} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length));
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line text-foreground hover:border-accent-green hover:text-accent-green md:left-8"
            >
              <ChevronLeft size={20} />
            </button>
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: EASE_SIGNATURE }}
              className="relative aspect-[4/5] w-full max-w-lg overflow-hidden rounded-2xl md:aspect-[16/10] md:max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={gallery[activeIndex].src} alt={gallery[activeIndex].alt} fill sizes="90vw" className="object-cover" />
            </motion.div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((i) => (i === null ? i : (i + 1) % gallery.length));
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line text-foreground hover:border-accent-green hover:text-accent-green md:right-8"
            >
              <ChevronRight size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
