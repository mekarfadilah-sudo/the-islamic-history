interface IslamicEmblemProps {
  className?: string;
}

/**
 * Minimalist 8-pointed Islamic geometric rosette mark (Rub el Hizb inspired)
 * used strictly as the museum brand emblem and restrained editorial dividers.
 */
export function IslamicEmblem({ className = "w-7 h-7" }: IslamicEmblemProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="7"
        y="7"
        width="22"
        height="22"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <rect
        x="7"
        y="7"
        width="22"
        height="22"
        transform="rotate(45 18 18)"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle
        cx="18"
        cy="18"
        r="3.2"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

interface ArchDividerProps {
  tone?: "light" | "dark";
  className?: string;
}

export function ArchDivider({ tone = "light", className = "" }: ArchDividerProps) {
  const lineClass = tone === "dark" ? "bg-[#C5A15A]/35" : "bg-[#C5A15A]/55";
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className={`h-px flex-1 max-w-[120px] ${lineClass}`} />
      <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-[#C5A15A]" fill="none">
        <path
          d="M8 1 L15 8 L8 15 L1 8 Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="8" cy="8" r="1.5" fill="currentColor" />
      </svg>
      <span className={`h-px flex-1 max-w-[120px] ${lineClass}`} />
    </div>
  );
}
