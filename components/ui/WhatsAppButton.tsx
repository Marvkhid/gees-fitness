"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { site } from "@/content/site";
import { EASE_SIGNATURE } from "@/lib/motion";

export function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);

  const digits = site.contact.whatsapp.replace(/[^0-9]/g, "");
  const message = encodeURIComponent(`Hi Coach WallyG, I'd like to know more about ${site.brand}.`);
  const href = `https://wa.me/${digits}?text=${message}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.5, ease: EASE_SIGNATURE }}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-3"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.2 }}
            className="hidden rounded-full border border-line bg-surface px-4 py-2 font-heading text-sm font-medium text-foreground shadow-lg sm:block"
          >
            Chat on WhatsApp
          </motion.span>
        )}
      </AnimatePresence>

      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Chat on WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-accent-green text-background shadow-[0_8px_30px_-6px_rgba(50,215,75,0.6)] transition-transform duration-300 hover:scale-110"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-accent-green/50" aria-hidden />
        <MessageCircle size={26} className="relative" />
      </a>
    </motion.div>
  );
}
