import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Compass, MapPin } from "lucide-react";
import type { NavSection } from "../data/types";
import { PROPHETS_DATA } from "../data/prophets";
import { SIRAH_CHAPTERS } from "../data/sirah";
import { MAP_LOCATIONS } from "../data/locations";
import { REFERENCE_LIBRARY } from "../data/references";
import { MuseumImage } from "./MuseumImage";
import { SectionHeader } from "./home/SectionHeader";
import { PillarCard } from "./home/PillarCard";
import { ReferenceCard } from "./home/ReferenceCard";

interface HomeViewProps {
  onNavigate: (section: NavSection) => void;
  onOpenProphet: (id: string) => void;
  onOpenSirah: (id: string) => void;
  onJumpToMap: (locationId: string) => void;
  onOpenAI: (tab: "ask" | "explore") => void;
  savedCount: number;
  readSirahCount: number;
}

const PREVIEW_PROPHET_IDS = ["adam", "ibrahim", "musa"];
const PREVIEW_SIRAH_IDS = ["sirah-06", "sirah-14", "sirah-18"];
const PREVIEW_MAP_IDS = [
  "makkah",
  "madinah",
  "al-quds",
  "mesir",
  "habasyah",
  "mesopotamia",
];

export function HomeView({
  onNavigate,
  onOpenProphet,
  onOpenSirah,
  onJumpToMap,
  onOpenAI,
  savedCount,
  readSirahCount,
}: HomeViewProps) {
  const [previewLocId, setPreviewLocId] = useState("makkah");

  const previewLocations = useMemo(
    () => MAP_LOCATIONS.filter((l) => PREVIEW_MAP_IDS.includes(l.id)),
    []
  );

  const activePreviewLoc =
    previewLocations.find((l) => l.id === previewLocId) || previewLocations[0];

  // Derive timeline preview directly from the canonical 25 Prophets & 21 Sirah datasets
  const timelinePreview = useMemo(() => {
    const prophets = PREVIEW_PROPHET_IDS.map((id) =>
      PROPHETS_DATA.find((p) => p.id === id)
    )
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .map((p) => ({
        id: p.id,
        era: p.eraGroup,
        label: p.name,
        desc: p.summary,
        action: "prophet" as const,
      }));

    const chapters = PREVIEW_SIRAH_IDS.map((id) =>
      SIRAH_CHAPTERS.find((c) => c.id === id)
    )
      .filter((c): c is NonNullable<typeof c> => Boolean(c))
      .map((c) => ({
        id: c.id,
        era: c.chronology,
        label: c.title,
        desc: c.summary,
        action: "sirah" as const,
      }));

    return [...prophets, ...chapters];
  }, []);

  const handleExploreScroll = () => {
    const el = document.getElementById("pilar-utama");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      onNavigate("prophets");
    }
  };

  return (
    <div className="gallery-reveal">
      {/* 2–4. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#063D35] via-[#08302C] to-[#101C2B] text-[#F5F0E6]">
        <div
          aria-hidden="true"
          className="absolute inset-0 islamic-pattern-dark pointer-events-none"
        />

        <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 lg:pt-20 pb-14 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs tracking-[0.2em] uppercase text-[#C5A15A] font-medium mb-5">
                A Digital Islamic History Museum
              </p>
              <h1 className="font-serif text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.015em] text-[#FFFFFF] mb-6">
                The Islamic History Space
              </h1>
              <p className="text-[15.5px] sm:text-[17px] leading-[1.75] text-[#F5F0E6]/85 max-w-[54ch] mb-9">
                Museum sejarah Islam digital yang menghadirkan keindahan,
                ketenangan, dan ketepatan ilmiah dalam menelusuri dua pilar
                utama: <strong>Kisah {PROPHETS_DATA.length} Rasul</strong> yang
                terjaga utuh serta{" "}
                <strong>{SIRAH_CHAPTERS.length} bab kronologis Sirah Nabawiyyah</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={handleExploreScroll}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-wide bg-[#C5A15A] text-[#101C2B] hover:bg-[#D5B572] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore History
                  <ArrowRight className="w-4 h-4 stroke-[1.75]" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("prophets")}
                  className="py-2 text-sm font-medium text-[#F5F0E6] border-b border-[#C5A15A]/60 hover:text-[#C5A15A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Jelajahi 25 Rasul
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[430px] p-3 border border-[#C5A15A]/45 islamic-arch-frame">
                <div className="overflow-hidden islamic-arch-frame bg-[#101C2B]">
                  <MuseumImage
                    imageKey="courtyard"
                    alt="Arsitektur halaman museum sejarah Islam dengan lengkungan batu kapur dan kolam pantul tenang"
                    aspectClass="aspect-[4/5]"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-[#C5A15A]/25 grid grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            <button
              type="button"
              onClick={() => onNavigate("prophets")}
              className="group cursor-pointer text-left"
            >
              <p className="font-mono tabular-nums text-2xl text-[#C5A15A] font-medium">
                {PROPHETS_DATA.length}
              </p>
              <p className="text-xs text-[#F5F0E6]/75 group-hover:text-[#FFFFFF] transition-colors mt-0.5">
                Prophets Stories Terjaga
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate("sirah")}
              className="group cursor-pointer text-left"
            >
              <p className="font-mono tabular-nums text-2xl text-[#C5A15A] font-medium">
                {readSirahCount}/{SIRAH_CHAPTERS.length}
              </p>
              <p className="text-xs text-[#F5F0E6]/75 group-hover:text-[#FFFFFF] transition-colors mt-0.5">
                Bab Sirah Nabawiyyah Dibaca
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate("map")}
              className="group cursor-pointer text-left"
            >
              <p className="font-mono tabular-nums text-2xl text-[#C5A15A] font-medium">
                {MAP_LOCATIONS.length}
              </p>
              <p className="text-xs text-[#F5F0E6]/75 group-hover:text-[#FFFFFF] transition-colors mt-0.5">
                Lokasi Peta Bersejarah
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate("saved")}
              className="group cursor-pointer text-left"
            >
              <p className="font-mono tabular-nums text-2xl text-[#C5A15A] font-medium">
                {savedCount}
              </p>
              <p className="text-xs text-[#F5F0E6]/75 group-hover:text-[#FFFFFF] transition-colors mt-0.5">
                Arsip Tersimpan Pribadi
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* 5. Dual Main Pillar Cards */}
      <section
        id="pilar-utama"
        className="relative bg-[#F5F0E6] islamic-pattern-light py-16 sm:py-24"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <SectionHeader
            eyebrow="Pilar Koleksi Utama"
            title="Dua Warisan Sejarah Utama"
            description="Kisah 25 Rasul tetap dipertahankan secara utuh dan disempurnakan, berdampingan dengan modul kronologis Sirah Nabawiyyah."
            align="center"
            showDivider
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            <PillarCard
              eyebrow="Pilar 01 · Nabi Adam AS – Nabi Muhammad ﷺ"
              metaNote={`${PROPHETS_DATA.length} Rasul`}
              title="25 Prophets Stories"
              description="Arsip lengkap dua puluh lima nabi dan rasul yang memisahkan secara tegas keterangan langsung dari Al-Qur'an dengan riwayat hadis dan literatur sejarawan klasik, lengkap dengan glosarium istilah."
              imageKey="manuscript"
              imageAlt="Manuskrip klasik berbingkai iluminasi geometris biru dan emas untuk 25 Prophets Stories"
              primaryLabel="Jelajahi 25 Rasul"
              onPrimaryClick={() => onNavigate("prophets")}
              quickLinks={[
                { label: "Ibrahim AS", onClick: () => onOpenProphet("ibrahim") },
                { label: "Musa AS", onClick: () => onOpenProphet("musa") },
                { label: "Yusuf AS", onClick: () => onOpenProphet("yusuf") },
              ]}
            />

            <PillarCard
              eyebrow={`Pilar 02 · ${SIRAH_CHAPTERS.length} Bab Kronologis Lengkap`}
              metaNote={`${readSirahCount}/${SIRAH_CHAPTERS.length} dibaca`}
              title="Sirah Nabawiyyah"
              description="Perjalanan hidup Nabi Muhammad ﷺ sejak kondisi masyarakat Arab sebelum Islam, turunnya wahyu pertama, Hijrah ke Habasyah dan Madinah, Hudaibiyah, Fathu Makkah, Haji Wada, hingga warisan ajarannya."
              imageKey="madinah"
              imageAlt="Arkade oasis kurma bersejarah untuk koleksi Sirah Nabawiyyah"
              primaryLabel="Baca 21 Bab Sirah"
              onPrimaryClick={() => onNavigate("sirah")}
              quickLinks={[
                { label: "Wahyu", onClick: () => onOpenSirah("sirah-06") },
                { label: "Hijrah", onClick: () => onOpenSirah("sirah-14") },
                { label: "Fathu Makkah", onClick: () => onOpenSirah("sirah-18") },
              ]}
            />
          </div>
        </div>
      </section>

      {/* 6. Historical Timeline Preview (driven by live datasets) */}
      <section className="bg-[#FFFFFF] border-y border-[#DDD3BE] py-16 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <SectionHeader
            eyebrow="Historical Timeline"
            eyebrowColor="gold"
            title="Alur Sejarah Kenabian hingga Madinah"
            actionLabel="Lihat Linimasa Lengkap"
            onAction={() => onNavigate("timeline")}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {timelinePreview.map((item, idx) => (
              <button
                key={`${item.action}-${item.id}`}
                type="button"
                onClick={() =>
                  item.action === "prophet"
                    ? onOpenProphet(item.id)
                    : onOpenSirah(item.id)
                }
                className="text-left pt-5 border-t border-[#C5A15A]/55 hover:border-[#063D35] transition-colors group flex flex-col cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs text-[#647080] mb-2 gap-2">
                  <span className="font-mono tabular-nums text-[#9C7B3C] truncate">
                    {item.era}
                  </span>
                  <span className="font-mono tabular-nums text-[#94A0AD] shrink-0">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#101C2B] group-hover:text-[#063D35] transition-colors mb-2">
                  {item.label}
                </h3>
                <p className="text-sm text-[#4A5563] leading-[1.68] flex-1 line-clamp-3">
                  {item.desc}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Historical Map Preview (driven by live MAP_LOCATIONS) */}
      <section className="bg-[#F5F0E6] py-16 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs tracking-[0.14em] uppercase text-[#063D35] font-semibold mb-2">
                Historical Map
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#101C2B] mb-4">
                Geografi Perjalanan Para Rasul & Sirah
              </h2>
              <p className="text-[15px] leading-[1.72] text-[#4A5563] mb-6">
                Telusuri hubungan antara wilayah bersejarah—mulai dari Makkah,
                Madinah, Al-Quds, Mesir, Mesopotamia, hingga Habasyah—melalui
                kartografi skematis interaktif museum.
              </p>

              <div className="bg-[#FFFFFF] border border-[#DDD3BE] p-5 mb-6 museum-card-shadow">
                <div className="flex items-center gap-1.5 text-xs text-[#9C7B3C] font-medium mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{activePreviewLoc.regionLabel}</span>
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#101C2B] mb-2">
                  {activePreviewLoc.name}
                </h3>
                <p className="text-sm text-[#4A5563] leading-relaxed mb-4">
                  {activePreviewLoc.description}
                </p>
                <button
                  type="button"
                  onClick={() => onJumpToMap(activePreviewLoc.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#063D35] hover:text-[#9C7B3C] transition-colors cursor-pointer"
                >
                  Buka lokasi ini di peta penuh
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {previewLocations.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setPreviewLocId(loc.id)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      loc.id === activePreviewLoc.id
                        ? "bg-[#063D35] text-[#F5F0E6]"
                        : "bg-[#FFFFFF] text-[#4A5563] border border-[#DDD3BE] hover:border-[#063D35]"
                    }`}
                  >
                    {loc.name
                      .split(" (")[0]
                      .replace(" al-Mukarramah", "")
                      .replace(" al-Munawwarah", "")}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DDD3BE] p-3 sm:p-5 museum-card-shadow">
              <svg
                viewBox="0 0 1000 620"
                role="img"
                aria-label="Pratinjau peta bersejarah Jazirah Arab dan sekitarnya"
                className="w-full h-auto block bg-[#E5EAEC]"
              >
                <g stroke="#CFD8DC" strokeWidth="1" strokeDasharray="3 5">
                  <line x1="0" y1="155" x2="1000" y2="155" />
                  <line x1="0" y1="310" x2="1000" y2="310" />
                  <line x1="0" y1="465" x2="1000" y2="465" />
                  <line x1="250" y1="0" x2="250" y2="620" />
                  <line x1="500" y1="0" x2="500" y2="620" />
                  <line x1="750" y1="0" x2="750" y2="620" />
                </g>

                <g fill="#F5F0E6" stroke="#C8BDA6" strokeWidth="1.5">
                  <path d="M 40 215 L 295 225 L 332 235 L 348 278 L 368 338 L 392 396 L 420 452 L 452 505 L 485 520 L 520 526 L 460 585 L 415 620 L 40 620 Z" />
                  <path d="M 358 265 L 365 215 L 375 162 L 415 110 L 465 88 L 560 72 L 730 78 L 890 120 L 940 240 L 820 285 L 700 248 L 620 232 L 580 265 L 615 305 L 675 340 L 732 395 L 712 438 L 642 478 L 575 508 L 512 518 L 468 502 L 435 446 L 402 385 L 378 325 Z" />
                </g>

                <path
                  d="M 595 258 C 625 275, 650 315, 700 326 C 722 330, 745 316, 755 305 L 700 248 L 620 232 Z"
                  fill="#E5EAEC"
                  stroke="#C8BDA6"
                  strokeWidth="1.2"
                />

                <g fill="none" stroke="#C5A15A" strokeWidth="1.6" strokeDasharray="5 5">
                  <path d="M 472 418 Q 446 378 455 336" />
                  <path d="M 472 418 Q 418 466 405 530" />
                  <path d="M 472 418 Q 422 308 378 215" />
                </g>

                {previewLocations.map((loc) => {
                  const selected = loc.id === activePreviewLoc.id;
                  return (
                    <g
                      key={loc.id}
                      onClick={() => setPreviewLocId(loc.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setPreviewLocId(loc.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Pilih ${loc.name}`}
                      className="cursor-pointer outline-none"
                    >
                      {selected && (
                        <circle
                          cx={loc.x}
                          cy={loc.y}
                          r={16}
                          fill="#063D35"
                          fillOpacity="0.16"
                        />
                      )}
                      <circle
                        cx={loc.x}
                        cy={loc.y}
                        r={selected ? 7.5 : 5.5}
                        fill={selected ? "#063D35" : "#C5A15A"}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={loc.x + 12}
                        y={loc.y + 4}
                        fill={selected ? "#063D35" : "#101C2B"}
                        fontSize={selected ? "13" : "11"}
                        fontWeight={selected ? "700" : "500"}
                        fontFamily="Inter, sans-serif"
                      >
                        {loc.name.split(" ")[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Islamic AI Section with Distinct Real Navigation to Both Modes */}
      <section className="relative overflow-hidden bg-[#101C2B] text-[#F5F0E6] py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="absolute inset-0 islamic-pattern-dark pointer-events-none"
        />
        <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="p-2.5 border border-[#C5A15A]/40">
                <MuseumImage
                  imageKey="astrolabe"
                  alt="Instrumen astrolab kuningan astronomi klasik Islam berdampingan dengan ukiran geometris"
                  aspectClass="aspect-square"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs tracking-[0.16em] uppercase text-[#C5A15A] font-medium mb-3">
                Islamic AI · Panduan Riset Kuratorial
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#FFFFFF] mb-5">
                Explore Sirah & Prophets serta Tanya Sejarah
              </h2>
              <p className="text-[15.5px] leading-[1.78] text-[#F5F0E6]/80 mb-8 max-w-[58ch]">
                Transformasi dari fitur lama <em>Kisah Nabi AI</em> dan{" "}
                <em>Tanya Nabi AI</em> menjadi ruang riset sejarah yang tertib.
                Setiap jawaban memisahkan rujukan langsung Al-Qur'an, literatur
                hadis/sejarah, glosarium istilah, dan catatan perbedaan pendapat
                ulama secara jujur.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#C5A15A]/30">
                <button
                  type="button"
                  onClick={() => onOpenAI("explore")}
                  className="text-left group cursor-pointer flex flex-col"
                >
                  <div className="inline-flex items-center gap-2 text-[#C5A15A] text-xs font-medium mb-2">
                    <Compass className="w-4 h-4 stroke-[1.5]" />
                    <span>Evolusi Kisah Nabi AI</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#FFFFFF] group-hover:text-[#C5A15A] transition-colors mb-1.5">
                    Explore Sirah & Prophets
                  </h3>
                  <p className="text-sm text-[#F5F0E6]/75 leading-relaxed mb-3 flex-1">
                    Menghubungkan benang merah tematik lintas nabi dan bab Sirah
                    Nabawiyyah dalam satu sintesis kuratorial.
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5A15A]">
                    Buka Eksplorasi Tematik
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenAI("ask")}
                  className="text-left group cursor-pointer flex flex-col"
                >
                  <div className="inline-flex items-center gap-2 text-[#C5A15A] text-xs font-medium mb-2">
                    <BookOpen className="w-4 h-4 stroke-[1.5]" />
                    <span>Evolusi Tanya Nabi AI</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#FFFFFF] group-hover:text-[#C5A15A] transition-colors mb-1.5">
                    Tanya Sejarah
                  </h3>
                  <p className="text-sm text-[#F5F0E6]/75 leading-relaxed mb-3 flex-1">
                    Dialog edukatif sebagai pemandu sejarah—bukan nabi dan tanpa
                    fatwa hukum pribadi—dengan sitasi sumber jelas.
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5A15A]">
                    Mulai Tanya Sejarah
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Reference Library (reusable ReferenceCard + live targets) */}
      <section className="bg-[#F5F0E6] py-16 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <SectionHeader
            eyebrow="Reference Library"
            title="Perpustakaan Rujukan & Standar Kurasi"
            actionLabel="Baca Audit & Metodologi"
            onAction={() => onNavigate("audit")}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REFERENCE_LIBRARY.map((ref) => (
              <ReferenceCard
                key={ref.code}
                item={ref}
                onSelect={(target) => onNavigate(target)}
              />
            ))}
          </div>

          <div className="mt-16 pt-12 border-t border-[#DDD3BE] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <MuseumImage
                imageKey="sinai"
                alt="Bentang alam pegunungan gurun Hijaz pada waktu fajar"
                aspectClass="aspect-[16/10]"
              />
            </div>
            <div className="lg:col-span-7">
              <p className="font-serif italic text-2xl sm:text-3xl leading-[1.38] text-[#101C2B] mb-4">
                “Seluruh karya visual pada museum ini menjunjung adab Islam:
                menghadirkan keagungan arsitektur, lanskap, dan manuskrip tanpa
                penggambaran wajah para nabi.”
              </p>
              <p className="text-sm text-[#4A5563] leading-relaxed">
                Dirancang dengan ruang baca yang lapang agar pengunjung dapat
                mempelajari sejarah Islam dengan tenang di desktop, tablet,
                maupun ponsel.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
