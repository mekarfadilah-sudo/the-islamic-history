import { ArrowRight } from "lucide-react";
import type { ReferenceItem } from "../../data/references";

interface ReferenceCardProps {
  item: ReferenceItem;
  onSelect: (target: ReferenceItem["target"]) => void;
}

export function ReferenceCard({ item, onSelect }: ReferenceCardProps) {
  return (
    <article className="bg-[#FFFFFF] border border-[#DDD3BE] p-6 museum-card-shadow flex flex-col">
      <div className="text-xs text-[#647080] mb-3 flex items-center justify-between gap-3">
        <span>{item.category}</span>
        <span className="font-mono tabular-nums text-[#9C7B3C] shrink-0">
          {item.code}
        </span>
      </div>
      <h3 className="font-serif text-2xl font-medium text-[#101C2B] mb-2">
        {item.title}
      </h3>
      <p className="text-sm text-[#4A5563] leading-[1.68] flex-1 mb-5">
        {item.note}
      </p>
      <div className="pt-3.5 border-t border-[#ECE5D6]">
        <button
          type="button"
          onClick={() => onSelect(item.target)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#063D35] hover:text-[#9C7B3C] transition-colors cursor-pointer"
        >
          {item.actionLabel}
          <ArrowRight className="w-3.5 h-3.5 stroke-[1.75]" />
        </button>
      </div>
    </article>
  );
}
