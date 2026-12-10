import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  BadgeCheck,
  MapPin,
  MessageSquare,
  PhoneCall,
  Send,
  ShieldCheck,
  Star,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import {
  PREMIUM_EASE,
  VIEWPORT_ONCE,
  directEntranceVariants,
  sectionContainerVariants,
} from "@/lib/motion";
import { ProjectDrawer } from "./ProjectDrawer";

/* -------------------------------------------------------------------------- */
/* Interactive Mini-Simulator 1: Grama Seva Geospatial Worker Match & Quotes  */
/* -------------------------------------------------------------------------- */
const TRADES = ["All", "Electrician", "Plumber", "Mason"] as const;
const RADII = [2, 5, 10] as const;

const SAMPLE_WORKERS = [
  {
    id: 1,
    name: "Ramesh K.",
    trade: "Electrician",
    distanceKm: 1.4,
    rating: "4.9",
    estimate: "₹350–₹500",
    verified: true,
  },
  {
    id: 2,
    name: "Suresh P.",
    trade: "Plumber",
    distanceKm: 3.1,
    rating: "4.8",
    estimate: "₹400–₹600",
    verified: true,
  },
  {
    id: 3,
    name: "Mahesh D.",
    trade: "Mason",
    distanceKm: 4.8,
    rating: "4.7",
    estimate: "₹700/day",
    verified: true,
  },
];

function GramaSevaPreview() {
  const [selectedTrade, setSelectedTrade] =
    useState<(typeof TRADES)[number]>("All");
  const [radiusKm, setRadiusKm] = useState<(typeof RADII)[number]>(5);
  const [activeQuoteId, setActiveQuoteId] = useState<number | null>(1);

  const matches = SAMPLE_WORKERS.filter(
    (w) =>
      (selectedTrade === "All" || w.trade === selectedTrade) &&
      w.distanceKm <= radiusKm
  );

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent)]">
          <MapPin className="h-3.5 w-3.5" />
          <span>2dsphere Geospatial Match</span>
        </div>

        <div className="flex items-center gap-1">
          {RADII.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRadiusKm(r)}
              className={`cursor-pointer rounded-md px-2 py-0.5 font-mono text-[10px] transition-colors ${
                radiusKm === r
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {r} km
            </button>
          ))}
        </div>
      </div>

      {/* Trade filter chips */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {TRADES.map((trade) => (
          <button
            key={trade}
            type="button"
            onClick={() => setSelectedTrade(trade)}
            className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              selectedTrade === trade
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : "border-[var(--border)] bg-[var(--surface)]/60 text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            {trade}
          </button>
        ))}
      </div>

      {/* Matching worker rows */}
      <div className="mt-3 space-y-2">
        <AnimatePresence mode="popLayout">
          {matches.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-3 text-center font-mono text-xs text-[var(--ink-subtle)]"
            >
              No workers within {radiusKm} km — try expanding radius.
            </motion.p>
          ) : (
            matches.map((worker) => {
              const isOpen = activeQuoteId === worker.id;
              return (
                <motion.div
                  layout
                  key={worker.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: PREMIUM_EASE }}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)]/55 p-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-[var(--ink)]">
                        {worker.name}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--ink-subtle)]">
                        {worker.trade} · {worker.distanceKm} km
                      </span>
                      {worker.verified && (
                        <BadgeCheck
                          className="h-3.5 w-3.5 text-[var(--accent)]"
                          aria-label="Verified proof of work"
                        />
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-0.5 font-mono text-[10px] text-[var(--brass)]">
                        <Star className="h-2.5 w-2.5 fill-current" />
                        {worker.rating}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveQuoteId(isOpen ? null : worker.id)
                        }
                        className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                      >
                        <PhoneCall className="h-2.5 w-2.5 text-[var(--accent)]" />
                        Quote
                      </button>
                    </div>
                  </div>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="mt-2 flex items-center justify-between border-t border-[var(--border)] pt-2 font-mono text-[10px] text-[var(--ink-muted)]">
                          <span>Call &amp; Talk Quote: {worker.estimate}</span>
                          <span className="text-[var(--accent)]">
                            Proof-of-work verified
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Interactive Mini-Simulator 2: muCHATlu Socket.io Live Messaging & Presence */
/* -------------------------------------------------------------------------- */
function MuchatluPreview() {
  const [online, setOnline] = useState(true);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, sender: "peer", text: "HTTP-only JWT cookie verified." },
    { id: 2, sender: "me", text: "Socket.io room connected cleanly." },
  ]);

  function sendSample(text: string) {
    const clean = text.trim();
    if (!clean) return;
    setMessages((prev) => [
      ...prev.slice(-2),
      { id: Date.now(), sender: "me", text: clean },
    ]);
    setDraft("");
  }

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full transition-colors duration-200 ${
              online ? "bg-[var(--accent)]" : "bg-[var(--ink-subtle)]"
            }`}
          />
          <span className="font-mono text-[11px] text-[var(--ink)]">
            Presence: {online ? "Online" : "Offline"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--ink-subtle)]">
            <ShieldCheck className="h-3 w-3 text-[var(--accent)]" />
            Custom JWT
          </span>
          <button
            type="button"
            onClick={() => setOnline((v) => !v)}
            className="cursor-pointer rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            Toggle
          </button>
        </div>
      </div>

      {/* Live messages list */}
      <div className="mt-3 space-y-2">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: PREMIUM_EASE }}
              className={`flex ${
                msg.sender === "me" ? "justify-end" : "justify-start"
              }`}
            >
              <span
                className={`max-w-[85%] rounded-xl px-3 py-1.5 text-xs ${
                  msg.sender === "me"
                    ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]"
                }`}
              >
                {msg.text}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Try sending a message */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendSample(draft);
        }}
        className="mt-3 flex items-center gap-2"
      >
        <div className="relative flex-1">
          <MessageSquare className="pointer-events-none absolute left-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-[var(--ink-subtle)]" />
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Try emitting a test message..."
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)]/60 py-1.5 pl-7 pr-2.5 text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          aria-label="Send test message"
          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
        >
          <Send className="h-3 w-3" />
        </button>
      </form>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Projects Section                                                           */
/* -------------------------------------------------------------------------- */
export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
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
              02 · Selected Work
            </span>
            <h2 className="mt-2 font-serif text-3xl text-[var(--ink)] sm:text-4xl">
              Production-minded full-stack builds
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--ink-muted)]">
            Interactive previews of the core mechanics inside each project.
            Open any card for its system architecture.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <motion.article
              key={project.id}
              variants={directEntranceVariants}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: PREMIUM_EASE }}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-xs backdrop-blur-md transition-colors hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--accent)]">
                    {project.year}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
                    {project.deployment}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-3xl text-[var(--ink)]">
                  {project.title}
                </h3>
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--brass)]">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {project.tagline}
                </p>

                {/* Embedded Interactive Concept Preview */}
                <div className="mt-5">
                  {project.id === "grama-seva" ? (
                    <GramaSevaPreview />
                  ) : (
                    <MuchatluPreview />
                  )}
                </div>

                {/* Stack pills */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface)]/70 px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 6 && (
                    <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-[var(--ink-subtle)]">
                      +{project.stack.length - 6}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
                >
                  Architecture &amp; Details
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-[var(--ink-subtle)] transition-colors hover:text-[var(--ink)]"
                >
                  GitHub ↗
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
