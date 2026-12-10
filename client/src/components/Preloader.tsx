import { useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MorphingInfinity } from "@/components/morphing-infinity";
import { preloadSignatureFont } from "@/components/ui/signature";
import { PREMIUM_EASE } from "@/lib/motion";

interface PreloaderProps {
  visible: boolean;
  onReady: () => void;
}

const PERSONAL_IMAGE_URLS = [
  "/personal/volleyball-dusk.jpg",
  "/personal/roaming-lake.jpg",
  "/personal/music-nights.jpg",
  "/personal/street-roam.jpg",
  "/personal/anime-night.jpg",
];

/**
 * Full-screen minimalist preloader with MorphingInfinity (no visible text).
 * Waits for critical fonts, signature .otf, and the Three.js pond chunk
 * so the site opens smoothly with zero buffering.
 */
export function Preloader({ visible, onReady }: PreloaderProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      onReady();
    };

    // Quietly warm browser cache for Personal Space photos
    PERSONAL_IMAGE_URLS.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const minBeatMs = prefersReduced ? 150 : 1350;
    const minBeat = new Promise<void>((resolve) =>
      setTimeout(resolve, minBeatMs)
    );

    const fontsReady =
      typeof document !== "undefined" && document.fonts?.ready
        ? document.fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();

    const signatureReady = preloadSignatureFont().catch(() => undefined);
    const pondReady = import("@/components/KoiPondBackground").catch(
      () => undefined
    );

    const safetyTimeout = setTimeout(finish, 2400);

    Promise.all([minBeat, fontsReady, signatureReady, pondReady]).then(() => {
      clearTimeout(safetyTimeout);
      // Let browser settle one frame before lifting the veil
      requestAnimationFrame(finish);
    });

    return () => {
      clearTimeout(safetyTimeout);
    };
  }, [onReady, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.55, ease: PREMIUM_EASE },
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg)]"
        >
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 0.9,
              transition: { duration: 0.35, ease: PREMIUM_EASE },
            }}
            className="flex items-center justify-center text-[var(--ink)]"
          >
            <MorphingInfinity
              className="h-24 w-24 sm:h-28 sm:w-28"
              strokeWidth={1.35}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
