import { useState } from "react";
import { Compass } from "lucide-react";
import { IMAGE_CAPTIONS, MUSEUM_IMAGES } from "../data/assets";

interface MuseumImageProps {
  imageKey: keyof typeof MUSEUM_IMAGES;
  alt: string;
  className?: string;
  aspectClass?: string;
  figureLabel?: string;
  showCaption?: boolean;
  priority?: boolean;
}

export function MuseumImage({
  imageKey,
  alt,
  className = "",
  aspectClass = "aspect-[4/3]",
  figureLabel,
  showCaption = false,
  priority = false,
}: MuseumImageProps) {
  const [failed, setFailed] = useState(false);
  const src = MUSEUM_IMAGES[imageKey];
  const caption = IMAGE_CAPTIONS[imageKey];

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative overflow-hidden bg-[#E6DECE] ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? "eager" : "lazy"}
            onError={() => setFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EBE6DD] to-[#D8D0C2] text-[#4A5563]">
            <Compass className="w-7 h-7 stroke-[1.25] mb-3 text-[#063D35]" />
            <p className="font-serif text-lg text-[#101C2B] max-w-xs">{alt}</p>
          </div>
        )}
      </div>
      {showCaption && (
        <figcaption className="mt-2.5 text-xs font-serif italic text-[#4A5563] leading-relaxed">
          {figureLabel ? `${figureLabel} — ` : ""}
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
