interface RollingTextProps {
  text: string;
  className?: string;
}

/**
 * Dual-layer rolling text hover effect using pure CSS transforms for 60fps.
 */
export function RollingText({ text, className = "" }: RollingTextProps) {
  return (
    <span
      className={`group/roll relative inline-block overflow-hidden align-bottom ${className}`}
    >
      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/roll:-translate-y-full">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full text-[var(--accent)] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/roll:translate-y-0"
      >
        {text}
      </span>
    </span>
  );
}
