import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, RotateCcw } from "lucide-react";
import { Signature } from "@/components/ui/signature";
import { API_BASE } from "@/lib/api";
import { PROFILE } from "@/data/portfolio";
import { DURATION, PREMIUM_EASE } from "@/lib/motion";

interface HeroSectionProps {
  isDark: boolean;
  ready: boolean;
}

interface HealthStatus {
  status: string;
  database: string;
}

export function HeroSection({ isDark, ready }: HeroSectionProps) {
  const [replayKey, setReplayKey] = useState(0);
  const [apiHealth, setApiHealth] = useState<HealthStatus | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/health`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) {
          setApiHealth({ status: data.status, database: data.database });
        }
      })
      .catch(() => {
        // Express backend may not be running in static preview
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-svh flex-col justify-between overflow-hidden pt-24 pb-10"
    >
      {/* Subtle edge-only ambient wash so koi pond stays clear behind the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-[48%] h-[320px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--bg)]/45 blur-[80px]" />
      </div>

      {/* Top metadata row (appears smoothly after signature finishes) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{
          duration: DURATION.standard,
          delay: ready ? 3.45 : 0,
          ease: PREMIUM_EASE,
        }}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-6 pt-4 sm:px-10"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3.5 py-1.5 text-xs text-[var(--ink-muted)] backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          <span>IIIT Bhubaneswar · B.Tech CSE (&apos;23–Present)</span>
        </div>

        <div className="flex items-center gap-2">
          {apiHealth && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1.5 font-mono text-[11px] text-[var(--ink-muted)] backdrop-blur-md"
              title={`Express API: ${apiHealth.status} · MongoDB: ${apiHealth.database}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              MERN API Online
            </span>
          )}
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1.5 font-mono text-[11px] text-[var(--ink-muted)] backdrop-blur-md transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--ink)]"
          >
            <RotateCcw className="h-3 w-3 text-[var(--accent)] transition-transform duration-300 group-hover:-rotate-90" />
            Replay Sign
          </button>
        </div>
      </motion.div>

      {/* Primary Hero Centerpiece */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center px-6 py-8 text-center sm:px-10">
        <h1 className="sr-only">{PROFILE.fullName}</h1>

        {/* Primary Motion: Signature starts first right when preloader finishes */}
        <div className="flex min-h-[160px] w-full items-center justify-center sm:min-h-[240px]">
          {ready && (
            <Signature
              key={replayKey}
              text={PROFILE.signatureName}
              fontSize={88}
              duration={1.0}
              delay={0.05}
              color={isDark ? "#f4efe6" : "#1e1b18"}
              className="h-auto w-full max-w-3xl select-none"
            />
          )}
        </div>

        {/* Secondary Motion: Warm editorial intro + CTAs follow smoothly after signature */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{
            duration: 0.65,
            delay: ready ? 3.1 : 0,
            ease: PREMIUM_EASE,
          }}
          className="mt-2 flex max-w-2xl flex-col items-center gap-5 sm:mt-0"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--border-strong)]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              {PROFILE.role}
            </span>
            <span className="h-px w-8 bg-[var(--border-strong)]" />
          </div>

          <p className="font-serif text-2xl leading-snug text-[var(--ink)] sm:text-3xl">
            Building secure, real-time full-stack systems — from{" "}
            <span className="italic text-[var(--accent)]">RESTful APIs</span> &amp;
            geospatial schemas to crisp React interfaces.
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.12, ease: PREMIUM_EASE }}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[#faf7f2] shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
            >
              Explore Projects
              <ArrowDown className="h-4 w-4" />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.12, ease: PREMIUM_EASE }}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] backdrop-blur-md transition-colors hover:border-[var(--accent)]/60"
            >
              Get in Touch
              <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)]" />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Bottom scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{
          duration: DURATION.standard,
          delay: ready ? 3.55 : 0,
          ease: PREMIUM_EASE,
        }}
        className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between px-6 text-xs text-[var(--ink-subtle)] sm:px-10"
      >
        <span className="font-mono uppercase tracking-[0.16em]">
          Pedapatruni Shanmukh Vardhan
        </span>
        <a
          href="#craft"
          className="inline-flex items-center gap-2 font-mono uppercase tracking-[0.16em] transition-colors hover:text-[var(--ink)]"
        >
          Scroll
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-3.5 w-3.5 text-[var(--accent)]" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
