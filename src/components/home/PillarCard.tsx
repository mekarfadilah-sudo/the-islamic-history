import { ArrowRight } from "lucide-react";
import { MUSEUM_IMAGES } from "../../data/assets";
import { MuseumImage } from "../MuseumImage";

interface QuickLink {
  label: string;
  onClick: () => void;
}

interface PillarCardProps {
  eyebrow: string;
  title: string;
  description: string;
  imageKey: keyof typeof MUSEUM_IMAGES;
  imageAlt: string;
  primaryLabel: string;
  onPrimaryClick: () => void;
  quickLinks: QuickLink[];
  metaNote?: string;
}

export function PillarCard({
  eyebrow,
  title,
  description,
  imageKey,
  imageAlt,
  primaryLabel,
  onPrimaryClick,
  quickLinks,
  metaNote,
}: PillarCardProps) {
  return (
    <article className="bg-[#FFFFFF] border border-[#DDD3BE] museum-card-shadow flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-0.5">
      <div className="p-5 pb-0">
        <button
          type="button"
          onClick={onPrimaryClick}
          className="block w-full text-left overflow-hidden islamic-arch-frame bg-[#ECE5D6] border-t border-x border-[#C5A15A]/30 cursor-pointer"
          aria-label={`Buka ${title}`}
        >
          <MuseumImage
            imageKey={imageKey}
            alt={imageAlt}
            aspectClass="aspect-[16/10]"
          />
        </button>
      </div>

      <div className="p-7 sm:p-9 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
          <span className="tracking-[0.1em] text-[#9C7B3C] font-medium">
            {eyebrow}
          </span>
          {metaNote && (
            <span className="font-mono tabular-nums text-[#647080]">
              {metaNote}
            </span>
          )}
        </div>

        <h3 className="font-serif text-3xl font-medium text-[#101C2B] mb-3">
          {title}
        </h3>
        <p className="text-[15px] leading-[1.72] text-[#4A5563] mb-6">
          {description}
        </p>

        <div className="mt-auto pt-5 border-t border-[#ECE5D6] flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onPrimaryClick}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#063D35] hover:text-[#9C7B3C] transition-colors cursor-pointer"
          >
            {primaryLabel}
            <ArrowRight className="w-4 h-4 stroke-[1.75]" />
          </button>

          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#647080]">
            {quickLinks.map((link, idx) => (
              <span key={link.label} className="inline-flex items-center gap-2.5">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <button
                  type="button"
                  onClick={link.onClick}
                  className="hover:text-[#063D35] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {link.label}
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
