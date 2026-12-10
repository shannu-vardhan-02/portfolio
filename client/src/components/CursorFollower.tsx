import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * Subtle desktop pointer aura following Motion Design Skill ambient limits:
 * soft, non-intrusive, disabled on touch devices and reduced-motion preferences.
 */
export function CursorFollower() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 280, damping: 28, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 280, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    setEnabled(true);

    const handleMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [prefersReduced, rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-30 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
    >
      <div className="h-7 w-7 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/[0.04] backdrop-blur-[1px]" />
    </motion.div>
  );
}
