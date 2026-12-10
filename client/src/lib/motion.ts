import type { Variants } from "framer-motion";

/**
 * Brand Motion Identity — Premium Archetype (LottieFiles motion-design-skill)
 * - Signature easing: cubic-bezier(0.4, 0, 0.2, 1), 0% overshoot
 * - Duration palette: Quick 350ms / Standard 500ms / Slow 800ms
 * - Exit ratio: ~65-75% of entrance duration (250ms ease-in)
 */
export const PREMIUM_EASE = [0.4, 0, 0.2, 1] as const;
export const EXIT_EASE = [0.4, 0, 1, 1] as const;

export const DURATION = {
  quick: 0.35,
  standard: 0.5,
  slow: 0.8,
  exit: 0.25,
} as const;

export const STAGGER = {
  micro: 0.035,
  standard: 0.07,
  dramatic: 0.1,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.08,
} as const;

export const sectionContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: STAGGER.standard,
      delayChildren: 0.05,
    },
  },
};

export const directEntranceVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.standard,
      ease: PREMIUM_EASE,
    },
  },
};

export const emergentEntranceVariants: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: DURATION.quick,
      ease: PREMIUM_EASE,
    },
  },
};
