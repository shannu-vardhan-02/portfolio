import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { TechMarquee } from "@/components/TechMarquee";
import {
  PREMIUM_EASE,
  STAGGER,
  VIEWPORT_ONCE,
  directEntranceVariants,
  sectionContainerVariants,
} from "@/lib/motion";

const SKILL_CONTEXT: Record<string, string> = {
  "MongoDB": "Geospatial 2dsphere schemas in Grama Seva & chat persistence in muCHATlu.",
  "Express.js": "REST APIs, role-based middleware & custom auth guards across both builds.",
  "React.js": "Responsive interfaces with Tailwind CSS, DaisyUI, and Zustand state.",
  "Node.js": "Backend runtime powering REST services, WebSockets, and rate limiting.",
  "Socket.io": "Real-time bidirectional messaging & live online/offline presence in muCHATlu.",
  "JWT": "Used with Google OAuth in Grama Seva and HTTP-only cookies in muCHATlu.",
  "Tailwind CSS": "Consistent responsive styling across Grama Seva, muCHATlu, and this portfolio.",
  "C++": "Primary language for 300+ LeetCode DSA & complexity optimization problems.",
  "Redis": "Caching & fast lookup patterns for scalable backend architectures.",
  "API Rate Limiting": "Abuse protection & Arcjet rate-limiting integration in muCHATlu.",
};

export function SkillsExplorer() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedSkill, setSelectedSkill] = useState<string | null>("MongoDB");

  const visibleSkills =
    activeCategory === "all"
      ? SKILL_CATEGORIES.flatMap((cat) =>
          cat.items.map((item) => ({ item, category: cat.label }))
        )
      : (SKILL_CATEGORIES.find((c) => c.id === activeCategory)?.items ?? []).map(
          (item) => ({
            item,
            category:
              SKILL_CATEGORIES.find((c) => c.id === activeCategory)?.label ?? "",
          })
        );

  return (
    <section
      id="skills"
      className="mx-auto max-w-5xl scroll-mt-24 px-6 py-20 sm:px-10 sm:py-24"
    >
      <motion.div
        variants={sectionContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        <motion.div
          variants={directEntranceVariants}
          className="border-b border-[var(--border)] pb-6"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            03 · Technical Stack
          </span>
          <h2 className="mt-2 font-serif text-3xl text-[var(--ink)] sm:text-4xl">
            Tools, systems &amp; fundamentals
          </h2>
        </motion.div>

        <TechMarquee />

        {/* Tab switch with shared layoutId indicator (horizontal scroll on mobile, wrap on desktop) */}
        <motion.div
          variants={directEntranceVariants}
          className="mt-8 flex flex-nowrap gap-1.5 overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)]/70 p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap"
          role="tablist"
          aria-label="Skill categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`relative shrink-0 cursor-pointer rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:py-1.5 ${
              activeCategory === "all"
                ? "text-[var(--ink)]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            {activeCategory === "all" && (
              <motion.span
                layoutId="skill-category-tab"
                transition={{ duration: 0.25, ease: PREMIUM_EASE }}
                className="absolute inset-0 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] shadow-2xs"
              />
            )}
            <span className="relative z-10">All</span>
          </button>

          {SKILL_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative shrink-0 cursor-pointer rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:py-1.5 ${
                  isSelected
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skill-category-tab"
                    transition={{ duration: 0.25, ease: PREMIUM_EASE }}
                    className="absolute inset-0 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] shadow-2xs"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Micro-cascade skills grid (stagger <= 35ms, total < 300ms) */}
        <motion.div
          key={activeCategory}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: Math.min(STAGGER.micro, 0.35 / Math.max(visibleSkills.length, 1)),
              },
            },
          }}
          className="mt-6 flex flex-wrap gap-2.5"
        >
          {visibleSkills.map(({ item, category }) => {
            const isActive = selectedSkill === item;
            return (
              <motion.button
                key={`${category}-${item}`}
                type="button"
                onClick={() => setSelectedSkill(isActive ? null : item)}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.25, ease: PREMIUM_EASE },
                  },
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink)] hover:border-[var(--border-strong)]"
                }`}
              >
                <span>{item}</span>
                {activeCategory === "all" && (
                  <span className="ml-2 font-mono text-[10px] text-[var(--ink-subtle)]">
                    {category.split(" ")[0]}
                  </span>
                )}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Contextual note for selected skill */}
        <AnimatePresence mode="wait">
          {selectedSkill && (
            <motion.div
              key={selectedSkill}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: PREMIUM_EASE }}
              className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)]/65 px-4 py-3 text-sm"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-medium text-[var(--accent)]">
                  {selectedSkill}
                </span>
                <span className="text-[var(--ink-muted)]">
                  {SKILL_CONTEXT[selectedSkill] ??
                    "Core skill applied across coursework, system design practice, and full-stack builds."}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="cursor-pointer font-mono text-[11px] text-[var(--ink-subtle)] hover:text-[var(--ink)]"
              >
                Clear
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
