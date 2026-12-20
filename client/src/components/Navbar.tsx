import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import {
  Check,
  Copy,
  ExternalLink,
  Fish,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from "lucide-react";
import { RollingText } from "@/components/RollingText";
import { PROFILE } from "@/data/portfolio";
import { DURATION, EXIT_EASE, PREMIUM_EASE } from "@/lib/motion";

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

const NAV_ITEMS: { id: NavSectionId; num: string; label: string }[] = [
  { id: "hero", num: "00", label: "Overview" },
  { id: "craft", num: "01", label: "Craft" },
  { id: "projects", num: "02", label: "Work" },
  { id: "skills", num: "03", label: "Skills" },
  { id: "background", num: "04", label: "Journey" },
  { id: "life", num: "05", label: "Life" },
  { id: "contact", num: "06", label: "Contact" },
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeItem =
    NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mobileMenuOpen]);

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

        {/* Desktop: Centered compact glassy pill navbar (no name) */}
        <div className="mx-auto hidden justify-center px-6 pt-4 md:flex">
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
            transition={{
              duration: 0.5,
              delay: ready ? 3.2 : 0,
              ease: PREMIUM_EASE,
            }}
            aria-label="Primary navigation"
            className="pointer-events-auto flex items-center gap-1 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 py-1.5 shadow-[var(--glass-shadow)] backdrop-blur-xl"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ${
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

        {/* Mobile: Purpose-built compact glass bar + expandable navigation sheet */}
        <div className="mx-auto px-4 pt-3 md:hidden">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
            transition={{
              duration: 0.5,
              delay: ready ? 3.2 : 0,
              ease: PREMIUM_EASE,
            }}
            className="pointer-events-auto mx-auto flex max-w-md items-center justify-between gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3.5 py-1.5 shadow-[var(--glass-shadow)] backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex cursor-pointer items-center gap-2 py-1 pl-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink)]"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span className="text-[var(--ink-subtle)]">{activeItem.num}</span>
              <span>{activeItem.label}</span>
            </button>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={
                  isDark
                    ? "Switch to warm paper theme"
                    : "Switch to warm charcoal theme"
                }
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors hover:bg-[var(--glass-pill-active)]"
              >
                {isDark ? (
                  <Sun className="h-4 w-4 text-[var(--brass)]" />
                ) : (
                  <Moon className="h-4 w-4 text-[var(--accent)]" />
                )}
              </button>

              <button
                type="button"
                onClick={onTogglePond}
                aria-label={pondEnabled ? "Pause koi pond" : "Resume koi pond"}
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors ${
                  pondEnabled
                    ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "text-[var(--ink-subtle)]"
                }`}
              >
                <Fish className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-pill-active)] text-[var(--ink)]"
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </motion.div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                key="mobile-sheet"
                aria-label="Mobile navigation"
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: DURATION.quick, ease: PREMIUM_EASE },
                }}
                exit={{
                  opacity: 0,
                  y: -8,
                  scale: 0.98,
                  transition: { duration: DURATION.exit, ease: EXIT_EASE },
                }}
                className="pointer-events-auto mx-auto mt-2.5 max-w-md rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-3.5 shadow-[var(--glass-shadow)] backdrop-blur-xl"
              >
                <div className="grid grid-cols-2 gap-2">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex min-h-[44px] items-center justify-between rounded-xl border px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                          isActive
                            ? "border-[var(--accent)]/50 bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "border-[var(--glass-border)] bg-[var(--glass-pill-active)]/40 text-[var(--ink)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-[10px] text-[var(--ink-subtle)]">
                          {item.num}
                        </span>
                      </a>
                    );
                  })}
                </div>

                {/* Mobile quick social & contact bar */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--glass-border)] pt-3">
                  <div className="flex items-center gap-2">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[var(--glass-border)] px-2.5 font-mono text-[11px] text-[var(--ink-muted)]"
                    >
                      GitHub
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[var(--glass-border)] px-2.5 font-mono text-[11px] text-[var(--ink-muted)]"
                    >
                      LinkedIn
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--glass-border)] px-2.5 font-mono text-[11px] text-[var(--ink)]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[var(--accent)]" />
                          Email
                        </>
                      )}
                    </button>
                    <a
                      href={`tel:${PROFILE.phone}`}
                      aria-label="Call Shanmukh"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--glass-border)] text-[var(--ink-muted)]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Desktop: Right-side floating glassy utility dock */}
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 }}
        transition={{
          duration: 0.5,
          delay: ready ? 3.25 : 0,
          ease: PREMIUM_EASE,
        }}
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-1 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] p-1.5 shadow-[var(--glass-shadow)] backdrop-blur-xl md:flex"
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

        <div className="h-px w-4 bg-[var(--glass-border)]" />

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

        <div className="h-px w-4 bg-[var(--glass-border)]" />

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
