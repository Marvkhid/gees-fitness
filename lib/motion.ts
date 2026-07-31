import type { Variants, Transition } from "framer-motion";

export const EASE_SIGNATURE: Transition["ease"] = [0.22, 1, 0.36, 1];

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_SIGNATURE } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: EASE_SIGNATURE } },
};

export const staggerContainer = (stagger = 0.12, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_SIGNATURE } },
};

export const wordReveal: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_SIGNATURE } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: EASE_SIGNATURE } },
};

export const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: { y: -8, scale: 1.015, transition: { duration: 0.35, ease: EASE_SIGNATURE } },
};

export const revealViewport = { once: true, margin: "-80px 0px -80px 0px" };
