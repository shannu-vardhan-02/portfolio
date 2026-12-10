import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useScroll, useSpring } from "framer-motion";
import { Award, Code2, GraduationCap } from "lucide-react";
import { ACHIEVEMENTS, PROFILE } from "@/data/portfolio";
import {
  DURATION,
  PREMIUM_EASE,
  VIEWPORT_ONCE,
  directEntranceVariants,
  sectionContainerVariants,
} from "@/lib/motion";

function AnimatedCounter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.1,
      ease: PREMIUM_EASE,
      onUpdate: (latest) => setValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return <span ref={ref}>{value}</span>;
}

const MILESTONES = [
  {
    year: "2023",
    title: "IIIT Bhubaneswar · B.Tech CSE",
    place: "Bhubaneswar, India",
    detail:
      "Started undergraduate studies in Computer Science & Engineering, building core foundations in DSA, OOP, OS, and DBMS (CGPA 8.01/10).",
  },
  {
    year: "2025",
    title: "muCHATlu · Real-Time Chat Platform",
    place: "Socket.io · Custom JWT · Cloudinary",
    detail:
      "Engineered a full-stack real-time chat system with live presence, HTTP-only cookie auth from scratch, Resend emails, and Arcjet rate limiting.",
  },
  {
    year: "2026",
    title: "Grama Seva & 300+ LeetCode",
    place: "MERN · 2dsphere Geospatial · RBAC",
    detail:
      "Built and deployed Grama Seva with Google OAuth, geospatial worker matching, and Call & Talk Quotes alongside 300+ algorithmic problems solved.",
  },
];

export function BackgroundSection() {
  const leetcode = ACHIEVEMENTS[0];
  const workshop = ACHIEVEMENTS[1];
  const cgpaPercent = (Number(PROFILE.education.cgpa) / 10) * 100;

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
  });

  return (
    <section
      id="background"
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
            04 · Journey &amp; Milestones
          </span>
          <h2 className="mt-2 font-serif text-3xl text-[var(--ink)] sm:text-4xl">
            Education, timeline &amp; problem solving
          </h2>
        </motion.div>

        {/* Scroll-driven vertical timeline spine */}
        <div ref={timelineRef} className="relative mt-10 pl-8 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-px bg-[var(--border)] sm:left-4"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY }}
            className="absolute bottom-2 left-3 top-2 w-px origin-top bg-[var(--accent)] sm:left-4"
          />

          <div className="space-y-6">
            {MILESTONES.map((step) => (
              <motion.div
                key={step.year}
                variants={directEntranceVariants}
                className="relative rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5 backdrop-blur-md"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-6 h-2.5 w-2.5 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] sm:-left-[29px]"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-2xl text-[var(--brass)]">
                      {step.year}
                    </span>
                    <h3 className="text-base font-semibold text-[var(--ink)]">
                      {step.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
                    {step.place}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {step.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {/* Education Card */}
          <motion.div
            variants={directEntranceVariants}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 backdrop-blur-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                  <GraduationCap className="h-4 w-4" />
                  Education
                </span>
                <span className="font-mono text-xs text-[var(--ink-subtle)]">
                  {PROFILE.education.period}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl leading-snug text-[var(--ink)]">
                {PROFILE.education.degree}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                {PROFILE.education.institution}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                {PROFILE.summary}
              </p>
            </div>

            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--ink-subtle)]">
                  Cumulative GPA
                </span>
                <span className="font-serif text-2xl text-[var(--ink)]">
                  {PROFILE.education.cgpa}
                  <span className="text-sm text-[var(--ink-subtle)]">
                    /{PROFILE.education.cgpaScale}
                  </span>
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface)]">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: DURATION.slow, ease: PREMIUM_EASE }}
                  style={{ width: `${cgpaPercent}%` }}
                  className="h-full origin-left rounded-full bg-[var(--accent)]"
                />
              </div>
            </div>
          </motion.div>

          {/* Achievements Column */}
          <div className="flex flex-col gap-6">
            {/* LeetCode Card */}
            <motion.div
              variants={directEntranceVariants}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                  <Code2 className="h-4 w-4" />
                  Algorithmic Practice
                </span>
                <span className="font-serif text-3xl text-[var(--ink)]">
                  <AnimatedCounter target={leetcode.metric ?? 300} />
                  {leetcode.suffix}
                </span>
              </div>

              <h3 className="mt-2 text-base font-semibold text-[var(--ink)]">
                {leetcode.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                {leetcode.detail}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {leetcode.topics?.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)]/70 px-2.5 py-1 font-mono text-[11px] text-[var(--ink-muted)]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* AI Workshop Card */}
            <motion.div
              variants={directEntranceVariants}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--brass)]">
                  <Award className="h-4 w-4" />
                  Certification &amp; Workshop
                </span>
              </div>
              <h3 className="mt-3 text-base font-semibold text-[var(--ink)]">
                {workshop.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                {workshop.detail}
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
