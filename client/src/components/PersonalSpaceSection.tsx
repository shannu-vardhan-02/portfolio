import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass, Film, Headphones, Trophy, X } from "lucide-react";
import {
  DURATION,
  EXIT_EASE,
  PREMIUM_EASE,
  VIEWPORT_ONCE,
  directEntranceVariants,
  sectionContainerVariants,
} from "@/lib/motion";

interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  label: string;
  tag: "Volleyball" | "Roaming" | "Music" | "Anime";
  aspectClass: string;
}

// Irregular aspect ratios matching an organic horizontal photo stream
const PERSONAL_PHOTOS: GalleryPhoto[] = [
  {
    id: "volleyball",
    src: "/personal/volleyball-dusk.jpg",
    alt: "Anime illustration of an outdoor volleyball court at golden hour",
    label: "Evening sets on the court",
    tag: "Volleyball",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "lakeside",
    src: "/personal/roaming-lake.jpg",
    alt: "Anime landscape of a quiet lakeside promenade at twilight",
    label: "Wandering around at dusk",
    tag: "Roaming",
    aspectClass: "aspect-[16/9]",
  },
  {
    id: "music",
    src: "/personal/music-nights.jpg",
    alt: "Anime lo-fi headphones on a rainy evening windowsill",
    label: "Songs on repeat",
    tag: "Music",
    aspectClass: "aspect-square",
  },
  {
    id: "street-walk",
    src: "/personal/street-roam.jpg",
    alt: "Anime illustration of a quiet blue-hour hillside lane",
    label: "No fixed route",
    tag: "Roaming",
    aspectClass: "aspect-[2/3]",
  },
  {
    id: "anime-night",
    src: "/personal/anime-night.jpg",
    alt: "Anime illustration of a cozy midnight watching corner",
    label: "Late-night anime runs",
    tag: "Anime",
    aspectClass: "aspect-[3/2]",
  },
];

const HOBBY_PILLS = [
  { label: "Volleyball", icon: Trophy },
  { label: "Anime", icon: Film },
  { label: "Music", icon: Headphones },
  { label: "Roaming", icon: Compass },
] as const;

export function PersonalSpaceSection() {
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const [highlightTag, setHighlightTag] = useState<string | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePhoto(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activePhoto]);

  const loopPhotos = [...PERSONAL_PHOTOS, ...PERSONAL_PHOTOS];

  return (
    <section
      id="life"
      className="scroll-mt-24 py-20 sm:py-24"
    >
      <motion.div
        variants={sectionContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        {/* Text header constrained to main content column */}
        <div className="mx-auto max-w-5xl px-6 sm:px-10">
          <motion.div
            variants={directEntranceVariants}
            className="flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-serif text-xl italic text-[var(--brass)] backdrop-blur-md"
              >
                SV
              </span>
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                  05 · Offline Hours
                </span>
                <h2 className="mt-0.5 font-serif text-3xl text-[var(--ink)] sm:text-5xl">
                  Personal Space
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {HOBBY_PILLS.map(({ label, icon: Icon }) => {
                const isSelected = highlightTag === label;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() =>
                      setHighlightTag((prev) => (prev === label ? null : label))
                    }
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                      isSelected
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    {label}
                  </button>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            variants={directEntranceVariants}
            className="mt-6 max-w-3xl space-y-4"
          >
            <p className="font-serif text-xl italic leading-relaxed text-[var(--ink)]/90 sm:text-2xl">
              While I&apos;m not in work or study, I spend my time on the
              volleyball court, getting lost in anime, listening to songs on
              repeat, and roaming around with no fixed route.
            </p>
            <p className="text-sm text-[var(--ink-muted)]">
              Here are a few placeholders from the vibe — real snapshots coming
              soon. Hover to pause or click any frame to expand.
            </p>
          </motion.div>
        </div>

        {/* Full-bleed infinite horizontal loop of irregular aspect-ratio photos */}
        <motion.div
          variants={directEntranceVariants}
          className="group/gallery relative mt-10 overflow-hidden py-2"
        >
          {/* Left & right soft vignette fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[var(--bg)] to-transparent sm:w-24"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[var(--bg)] to-transparent sm:w-24"
          />

          <div className="animate-gallery-marquee flex w-max items-stretch gap-3.5 sm:gap-5">
            {loopPhotos.map((photo, idx) => {
              const dimmed =
                highlightTag !== null && photo.tag !== highlightTag;
              return (
                <button
                  key={`${photo.id}-${idx}`}
                  type="button"
                  onClick={() => setActivePhoto(photo)}
                  className={`group/card relative h-44 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 sm:h-64 ${
                    photo.aspectClass
                  } ${
                    dimmed
                      ? "opacity-35 grayscale-[40%]"
                      : "opacity-100 hover:border-[var(--accent)]/60"
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/card:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover/card:opacity-100"
                  />
                  <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover/card:opacity-100">
                    <span className="truncate text-xs font-medium text-[#faf7f2]">
                      {photo.label}
                    </span>
                    <span className="hidden shrink-0 rounded-full border border-white/20 bg-black/45 px-2 py-0.5 font-mono text-[10px] text-[#faf7f2] backdrop-blur-sm sm:inline-block">
                      {photo.tag}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>
      </motion.div>

      {/* Lightbox Modal (Emergent Entrance: 0% overshoot) */}
      <AnimatePresence>
        {activePhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            <motion.div
              key="lightbox-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: PREMIUM_EASE }}
              onClick={() => setActivePhoto(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              key="lightbox-card"
              role="dialog"
              aria-modal="true"
              aria-label={activePhoto.label}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{
                opacity: 1,
                scale: 1,
                transition: { duration: DURATION.quick, ease: PREMIUM_EASE },
              }}
              exit={{
                opacity: 0,
                scale: 0.96,
                transition: { duration: DURATION.exit, ease: EXIT_EASE },
              }}
              className="relative z-10 max-h-[85vh] max-w-3xl overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--bg)] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo preview"
                className="absolute right-3 top-3 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/80"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[72vh] w-auto object-contain"
              />
              <div className="flex items-center justify-between gap-4 border-t border-[var(--border)] px-5 py-3">
                <span className="text-sm font-medium text-[var(--ink)]">
                  {activePhoto.label}
                </span>
                <span className="font-mono text-xs text-[var(--accent)]">
                  {activePhoto.tag}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
