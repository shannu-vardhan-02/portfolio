const STACK_RIBBON = [
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Socket.io",
  "Tailwind CSS",
  "MySQL",
  "Redis",
  "C++",
  "JWT Auth",
  "Zustand",
  "Cloudinary",
];

/**
 * Smooth infinite horizontal stack ribbon that pauses on hover
 * and uses edge masks so items dissolve cleanly into the warm paper canvas.
 */
export function TechMarquee() {
  const repeated = [...STACK_RIBBON, ...STACK_RIBBON];

  return (
    <div
      className="group/marquee relative mt-8 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/55 py-3.5"
      aria-label="Core technology stack ribbon"
    >
      {/* Left/Right soft edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[var(--bg)] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[var(--bg)] to-transparent"
      />

      <div className="animate-marquee flex w-max items-center gap-3">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-1.5 font-mono text-xs text-[var(--ink)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brass)]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
