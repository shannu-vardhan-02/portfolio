import { useState } from "react";
import { motion } from "framer-motion";
import { Database, LayoutTemplate, ServerCog } from "lucide-react";
import {
  PREMIUM_EASE,
  VIEWPORT_ONCE,
  directEntranceVariants,
  sectionContainerVariants,
} from "@/lib/motion";

const DISCIPLINES = [
  {
    num: "01",
    title: "Frontend & UI Craft",
    subtitle: "Responsive interfaces with intentional motion",
    icon: LayoutTemplate,
    summary:
      "Designing clean component systems, responsive layouts, and interactive client states with React.js, Tailwind CSS, Zustand, and Framer Motion.",
    tags: ["React.js", "Tailwind CSS", "DaisyUI", "Zustand", "Framer Motion"],
  },
  {
    num: "02",
    title: "Backend & Real-Time",
    subtitle: "Secure APIs, auth & live sockets",
    icon: ServerCog,
    summary:
      "Building custom JWT & HTTP-only cookie authentication, Google OAuth RBAC, REST APIs, rate limiting, and low-latency Socket.io rooms.",
    tags: ["Node.js", "Express.js", "Socket.io", "JWT", "Google OAuth", "Arcjet"],
  },
  {
    num: "03",
    title: "Databases & Scale",
    subtitle: "Geospatial schemas & distributed systems",
    icon: Database,
    summary:
      "Modeling MongoDB 2dsphere geospatial queries, relational MySQL schemas, Redis caching, query optimization, sharding, and message queues.",
    tags: ["MongoDB", "MySQL", "Redis", "Caching", "Load Balancing", "Sharding"],
  },
];

export function CapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="craft"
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
          className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              01 · What I Build
            </span>
            <h2 className="mt-2 font-serif text-3xl text-[var(--ink)] sm:text-4xl">
              End-to-end engineering disciplines
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--ink-muted)]">
            Comfortable moving from database indexing and auth middleware to
            responsive UI architecture.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {DISCIPLINES.map((item, idx) => {
            const Icon = item.icon;
            const isFocused = activeIndex === idx;

            return (
              <motion.div
                key={item.num}
                variants={directEntranceVariants}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 backdrop-blur-md transition-colors duration-200 ${
                  isFocused
                    ? "border-[var(--accent)]/60 bg-[var(--surface-elevated)] shadow-sm"
                    : "border-[var(--border)] bg-[var(--surface-elevated)]/85"
                }`}
              >
                {/* Drafting corner hairlines */}
                <span className="pointer-events-none absolute left-2.5 top-2.5 h-2.5 w-2.5 border-l border-t border-[var(--border-strong)]" />
                <span className="pointer-events-none absolute right-2.5 top-2.5 h-2.5 w-2.5 border-r border-t border-[var(--border-strong)]" />
                <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-[var(--border-strong)]" />
                <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r border-[var(--border-strong)]" />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[var(--brass)]">
                      {item.num}
                    </span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                        isFocused
                          ? "border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-[var(--accent)]">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface)]/75 px-2 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
