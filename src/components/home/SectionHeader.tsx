import { ArrowRight } from "lucide-react";
import { ArchDivider } from "../GeometricMark";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  eyebrowColor?: "emerald" | "gold";
  showDivider?: boolean;
  actionLabel?: string;
  onAction?: () => void;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  eyebrowColor = "emerald",
  showDivider = false,
  actionLabel,
  onAction,
}: SectionHeaderProps) {
  const kickerClass =
    eyebrowColor === "gold" ? "text-[#9C7B3C]" : "text-[#063D35]";

  if (align === "center") {
    return (
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
        <p
          className={`text-xs tracking-[0.16em] uppercase font-semibold mb-3 ${kickerClass}`}
        >
          {eyebrow}
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#101C2B] mb-4">
          {title}
        </h2>
        {showDivider && <ArchDivider className="my-5" />}
        {description && (
          <p className="text-[15px] leading-[1.72] text-[#4A5563]">
            {description}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#DDD3BE]">
      <div className="max-w-2xl">
        <p
          className={`text-xs tracking-[0.14em] uppercase font-semibold mb-2 ${kickerClass}`}
        >
          {eyebrow}
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#101C2B]">
          {title}
        </h2>
        {description && (
          <p className="text-sm text-[#4A5563] leading-[1.68] mt-2">
            {description}
          </p>
        )}
      </div>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#063D35] hover:text-[#9C7B3C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {actionLabel}
          <ArrowRight className="w-4 h-4 stroke-[1.75]" />
        </button>
      )}
    </div>
  );
}
