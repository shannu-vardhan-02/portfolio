import { useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Check, Copy, Fish, Moon, Sun } from "lucide-react";
import { RollingText } from "@/components/RollingText";
import { PROFILE } from "@/data/portfolio";
import { PREMIUM_EASE } from "@/lib/motion";

export type NavSectionId =
  | "hero"
  | "craft"
  | "projects"
  | "skills"
  | "background"
  | "life"
  | "contact";

interface NavbarProps {
  activeSection: NavSectionId;
  isDark: boolean;
  pondEnabled: boolean;
  ready: boolean;
  onToggleTheme: () => void;
  onTogglePond: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: "hero", label: "Overview" },
  { id: "craft", label: "Craft" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "background", label: "Journey" },
  { id: "life", label: "Life" },
  { id: "contact", label: "Contact" },
];

export function Navbar({
  activeSection,
  isDark,
  pondEnabled,
  ready,
  onToggleTheme,
  onTogglePond,
}: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const [copiedEmail, setCopiedEmail] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
        {/* Scroll-linked reading progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] w-full origin-left bg-[var(--accent)]"
        />

        {/* Centered compact glassy pill navbar (no name) */}
        <div className="mx-auto flex justify-center px-3 pt-4 sm:px-6">
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
            transition={{
              duration: 0.5,
              delay: ready ? 3.45 : 0,
              ease: PREMIUM_EASE,
            }}
            aria-label="Primary navigation"
            className="pointer-events-auto flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2.5 py-1.5 shadow-[var(--glass-shadow)] backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-1 sm:px-3"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative shrink-0 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-200 sm:px-3.5 sm:text-[11px] ${
                    isActive
                      ? "text-[var(--ink)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ duration: 0.25, ease: PREMIUM_EASE }}
                      className="absolute inset-0 rounded-full border border-[var(--glass-border)] bg-[var(--glass-pill-active)]"
                    />
                  )}
                  <span className="relative z-10">
                    <RollingText text={item.label} />
                  </span>
                </a>
              );
            })}
          </motion.nav>
        </div>
      </header>

      {/* Right-side floating glassy utility dock (Theme, Koi Pond, Quick Copy Email) */}
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 }}
        transition={{
          duration: 0.5,
          delay: ready ? 3.5 : 0,
          ease: PREMIUM_EASE,
        }}
        className="fixed bottom-5 right-4 z-40 flex flex-row items-center gap-1 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] p-1.5 shadow-[var(--glass-shadow)] backdrop-blur-xl md:bottom-auto md:right-5 md:top-1/2 md:-translate-y-1/2 md:flex-col"
      >
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={
            isDark ? "Switch to warm paper theme" : "Switch to warm charcoal theme"
          }
          title={isDark ? "Warm Paper mode" : "Warm Charcoal mode"}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors hover:bg-[var(--glass-pill-active)] hover:text-[var(--ink)]"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.span
                key="sun"
                initial={{ opacity: 0, rotate: -30, scale: 0.85 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 30, scale: 0.85 }}
                transition={{ duration: 0.2, ease: PREMIUM_EASE }}
              >
                <Sun className="h-3.5 w-3.5 text-[var(--brass)]" />
              </motion.span>
            ) : (
              <motion.span
                key="moon"
                initial={{ opacity: 0, rotate: 30, scale: 0.85 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: -30, scale: 0.85 }}
                transition={{ duration: 0.2, ease: PREMIUM_EASE }}
              >
                <Moon className="h-3.5 w-3.5 text-[var(--accent)]" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <div className="h-4 w-px bg-[var(--glass-border)] md:h-px md:w-4" />

        <button
          type="button"
          onClick={onTogglePond}
          aria-label={pondEnabled ? "Pause koi pond" : "Resume koi pond"}
          title={
            pondEnabled
              ? "Koi pond active (click to pause)"
              : "Koi pond paused (click to resume)"
          }
          className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors ${
            pondEnabled
              ? "bg-[var(--accent-soft)] text-[var(--accent)]"
              : "text-[var(--ink-subtle)] hover:bg-[var(--glass-pill-active)] hover:text-[var(--ink)]"
          }`}
        >
          <Fish className="h-3.5 w-3.5" />
        </button>

        <div className="h-4 w-px bg-[var(--glass-border)] md:h-px md:w-4" />

        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label="Copy email address"
          title={copiedEmail ? "Copied!" : `Copy ${PROFILE.email}`}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors hover:bg-[var(--glass-pill-active)] hover:text-[var(--ink)]"
        >
          <AnimatePresence mode="wait" initial={false}>
            {copiedEmail ? (
              <motion.span
                key="copied"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.16, ease: PREMIUM_EASE }}
              >
                <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.16, ease: PREMIUM_EASE }}
              >
                <Copy className="h-3.5 w-3.5" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </motion.div>
    </>
  );
}
