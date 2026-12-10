import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Layers, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { DURATION, EXIT_EASE, PREMIUM_EASE } from "@/lib/motion";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop dim */}
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: PREMIUM_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-[#14110f]/45 backdrop-blur-xs"
          />

          {/* Heavy-weight drawer: 350-400ms entrance, 0% overshoot, 250ms ease-in exit */}
          <motion.aside
            key="drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} details`}
            initial={{ x: "100%", opacity: 0.8 }}
            animate={{
              x: 0,
              opacity: 1,
              transition: { duration: 0.38, ease: PREMIUM_EASE },
            }}
            exit={{
              x: "100%",
              opacity: 0.8,
              transition: { duration: DURATION.exit, ease: EXIT_EASE },
            }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[var(--border)] bg-[var(--bg)] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                  {project.year} · {project.subtitle}
                </span>
                <h3 className="mt-1 font-serif text-3xl text-[var(--ink)] sm:text-4xl">
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.12, ease: PREMIUM_EASE }}
              className="mt-6 space-y-7"
            >
              <p className="text-base leading-relaxed text-[var(--ink-muted)]">
                {project.tagline}
              </p>

              {/* Architecture pillars */}
              <div>
                <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                  <Layers className="h-3.5 w-3.5 text-[var(--accent)]" />
                  System Architecture
                </div>
                <div className="grid gap-3">
                  {project.architecture.map((arch, idx) => (
                    <motion.div
                      key={arch.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.16 + idx * 0.06,
                        ease: PREMIUM_EASE,
                      }}
                      className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/70 p-4"
                    >
                      <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                        {arch.label}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                        {arch.detail}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Engineering highlights */}
              <div>
                <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                  Key Engineering Details
                </h4>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brass)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div>
                <h4 className="mb-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
                <span className="font-mono text-xs text-[var(--ink-subtle)]">
                  {project.deployment}
                </span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  View GitHub Profile
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
