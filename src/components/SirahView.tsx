import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronDown,
  ChevronUp,
  List,
  MapPin,
  Search,
} from "lucide-react";
import { SIRAH_CHAPTERS } from "../data/sirah";
import { SIRAH_ENRICHMENT } from "../data/sirahEnrichment";
import type { SirahChapter, SirahPhase } from "../data/types";
import { MuseumImage } from "./MuseumImage";
import { ArchDivider } from "./GeometricMark";

interface SirahViewProps {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  savedIds: string[];
  readSirahIds: string[];
  onToggleSave: (key: string) => void;
  onToggleRead: (chapterId: string) => void;
  onJumpToMap: (locationId: string) => void;
  onAskAbout: (contextTitle: string) => void;
}

const PHASES: Array<"Semua" | SirahPhase> = [
  "Semua",
  "Pra-Kenabian",
  "Periode Makkah",
  "Periode Madinah",
  "Akhir Hayat & Warisan",
];

const ORDERED_PHASES: SirahPhase[] = [
  "Pra-Kenabian",
  "Periode Makkah",
  "Periode Madinah",
  "Akhir Hayat & Warisan",
];

export function SirahView({
  selectedId,
  onSelect,
  savedIds,
  readSirahIds,
  onToggleSave,
  onToggleRead,
  onJumpToMap,
  onAskAbout,
}: SirahViewProps) {
  const [activePhase, setActivePhase] = useState<"Semua" | SirahPhase>("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [refTab, setRefTab] = useState<"quran" | "hadith" | "literature">("quran");
  const [mobileChaptersOpen, setMobileChaptersOpen] = useState(false);

  const selectedChapter: SirahChapter | undefined = useMemo(
    () => (selectedId ? SIRAH_CHAPTERS.find((c) => c.id === selectedId) : undefined),
    [selectedId]
  );

  useEffect(() => {
    setRefTab("quran");
    setMobileChaptersOpen(false);
  }, [selectedId]);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SIRAH_CHAPTERS.filter((chapter) => {
      const matchesPhase =
        activePhase === "Semua" ? true : chapter.phase === activePhase;
      const matchesQuery =
        !q ||
        chapter.title.toLowerCase().includes(q) ||
        chapter.summary.toLowerCase().includes(q) ||
        chapter.keyFigures.some((f) => f.toLowerCase().includes(q)) ||
        chapter.locations.some((l) => l.toLowerCase().includes(q));
      return matchesPhase && matchesQuery;
    });
  }, [activePhase, searchQuery]);

  const progressPct = Math.round((readSirahIds.length / SIRAH_CHAPTERS.length) * 100);

  if (selectedChapter) {
    const enrichment = SIRAH_ENRICHMENT[selectedChapter.id];
    const currentIndex = SIRAH_CHAPTERS.findIndex((c) => c.id === selectedChapter.id);
    const prevChapter = currentIndex > 0 ? SIRAH_CHAPTERS[currentIndex - 1] : null;
    const nextChapter =
      currentIndex < SIRAH_CHAPTERS.length - 1
        ? SIRAH_CHAPTERS[currentIndex + 1]
        : null;
    const saveKey = `sirah:${selectedChapter.id}`;
    const isSaved = savedIds.includes(saveKey);
    const isRead = readSirahIds.includes(selectedChapter.id);

    const relatedChapters = (enrichment?.relatedChapterIds ?? [])
      .map((id) => SIRAH_CHAPTERS.find((c) => c.id === id))
      .filter((c): c is SirahChapter => Boolean(c));

    return (
      <article className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 sm:py-12 gallery-reveal">
        {/* Top Action Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DDD3BE]">
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="inline-flex items-center gap-2 text-sm text-[#4A5563] hover:text-[#063D35] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
            Kembali ke Daftar 21 Bab
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onToggleRead(selectedChapter.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isRead
                  ? "bg-[#ECE5D6] text-[#101C2B] border-[#9C7B3C]"
                  : "bg-[#FFFFFF] text-[#4A5563] border-[#DDD3BE] hover:border-[#063D35]"
              }`}
            >
              <Check className={`w-3.5 h-3.5 ${isRead ? "text-[#9C7B3C]" : ""}`} />
              {isRead ? "Selesai Dibaca" : "Tandai Selesai"}
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(saveKey)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isSaved
                  ? "bg-[#063D35] text-[#F5F0E6] border-[#063D35]"
                  : "bg-[#FFFFFF] text-[#101C2B] border-[#DDD3BE] hover:border-[#063D35]"
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="w-3.5 h-3.5" />
                  Tersimpan
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5 stroke-[1.5]" />
                  Simpan Bab
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                onAskAbout(
                  `Bab ${selectedChapter.chapterNumber} Sirah Nabawiyyah: ${selectedChapter.title}`
                )
              }
              className="px-3.5 py-2 text-xs font-semibold bg-[#C5A15A] text-[#101C2B] hover:bg-[#D5B572] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Tanya Sejarah
            </button>
          </div>
        </div>

        {/* Chapter Position & Personal Progress Bar */}
        <div className="pt-4 pb-6">
          <div className="flex items-center justify-between text-xs text-[#647080] mb-2">
            <span className="font-mono tabular-nums">
              Bab {String(selectedChapter.chapterNumber).padStart(2, "0")} dari 21 · {selectedChapter.phase}
            </span>
            <span className="font-mono tabular-nums text-[#063D35]">
              Progres baca Anda: {readSirahIds.length}/21 ({progressPct}%)
            </span>
          </div>
          <div className="w-full h-[3px] bg-[#ECE5D6]">
            <div
              className="h-full bg-[#063D35] transition-transform duration-300 origin-left"
              style={{
                transform: `scaleX(${(selectedChapter.chapterNumber / SIRAH_CHAPTERS.length).toFixed(3)})`,
              }}
            />
          </div>
        </div>

        {/* Mobile Chapter Switcher */}
        <div className="lg:hidden mb-8 bg-[#FFFFFF] border border-[#DDD3BE]">
          <button
            type="button"
            onClick={() => setMobileChaptersOpen((p) => !p)}
            aria-expanded={mobileChaptersOpen}
            className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-[#063D35] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <List className="w-4 h-4 stroke-[1.5]" />
              Navigasi 21 Bab Sirah
            </span>
            {mobileChaptersOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
          {mobileChaptersOpen && (
            <div className="border-t border-[#ECE5D6] max-h-80 overflow-y-auto px-4 py-3 space-y-1">
              {SIRAH_CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelect(ch.id)}
                  className={`w-full text-left py-1.5 text-xs flex items-center justify-between gap-2 cursor-pointer ${
                    ch.id === selectedChapter.id
                      ? "text-[#063D35] font-semibold"
                      : "text-[#4A5563] hover:text-[#101C2B]"
                  }`}
                >
                  <span className="truncate">
                    {String(ch.chapterNumber).padStart(2, "0")}. {ch.title}
                  </span>
                  {readSirahIds.includes(ch.id) && (
                    <Check className="w-3 h-3 text-[#9C7B3C] shrink-0" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Asymmetric Museum Reader Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Chapter Navigation Rail (Desktop) */}
          <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24">
            <nav
              aria-label="Navigasi bab Sirah Nabawiyyah"
              className="bg-[#FFFFFF] border border-[#DDD3BE] p-5 museum-card-shadow max-h-[calc(100vh-8rem)] overflow-y-auto"
            >
              <p className="text-xs tracking-[0.12em] uppercase text-[#063D35] font-semibold mb-4">
                Daftar 21 Bab
              </p>
              <div className="space-y-5">
                {ORDERED_PHASES.map((phase) => {
                  const chapters = SIRAH_CHAPTERS.filter((c) => c.phase === phase);
                  return (
                    <div key={phase}>
                      <p className="text-[11px] font-medium text-[#9C7B3C] mb-2">
                        {phase}
                      </p>
                      <ul className="space-y-1">
                        {chapters.map((ch) => {
                          const active = ch.id === selectedChapter.id;
                          const done = readSirahIds.includes(ch.id);
                          return (
                            <li key={ch.id}>
                              <button
                                type="button"
                                onClick={() => onSelect(ch.id)}
                                className={`w-full text-left py-1.5 px-2 text-xs leading-snug flex items-start justify-between gap-2 transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[#063D35] text-[#F5F0E6] font-medium"
                                    : "text-[#4A5563] hover:bg-[#F5F0E6] hover:text-[#101C2B]"
                                }`}
                              >
                                <span className="flex items-start gap-1.5">
                                  <span className="font-mono tabular-nums opacity-75 shrink-0">
                                    {String(ch.chapterNumber).padStart(2, "0")}
                                  </span>
                                  <span>{ch.title}</span>
                                </span>
                                {done && !active && (
                                  <Check className="w-3 h-3 text-[#9C7B3C] shrink-0 mt-0.5" />
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </nav>
          </aside>

          {/* Main Reading Column (All 12 Required Academic Fields) */}
          <div className="lg:col-span-9 space-y-11">
            {/* 1. Title & 2. Short Summary & 10. Verification Status */}
            <header className="pb-8 border-b border-[#DDD3BE]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#9C7B3C] mb-3">
                <span className="font-mono tabular-nums">
                  {selectedChapter.chronology}
                </span>
                {enrichment?.isApproximateDate && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#9C7B3C] font-semibold">
                      Tanggal Perkiraan
                    </span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span className="text-[#063D35] font-medium">
                  Verifikasi: {selectedChapter.verificationStatus}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#101C2B] mb-4">
                {selectedChapter.title}
              </h1>
              <p className="text-[16.5px] leading-[1.72] text-[#4A5563] max-w-[68ch]">
                {selectedChapter.summary}
              </p>
              {selectedChapter.chronologyNote && (
                <p className="mt-3 text-xs text-[#647080] italic">
                  Catatan kronologi: {selectedChapter.chronologyNote}
                </p>
              )}
            </header>

            <MuseumImage
              imageKey={selectedChapter.imageKey}
              alt={`Visual arsitektur dan lanskap untuk ${selectedChapter.title}`}
              aspectClass="aspect-[16/9]"
              figureLabel={`Bab ${String(selectedChapter.chapterNumber).padStart(2, "0")}`}
              showCaption
            />

            {/* 3. Complete Explanation */}
            <section className="space-y-5 max-w-[68ch]">
              <p className="text-xs tracking-[0.12em] uppercase text-[#063D35] font-semibold">
                Penjelasan Lengkap
              </p>
              {selectedChapter.explanation.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`text-[15.5px] leading-[1.84] text-[#1E2A3A] ${
                    idx === 0 ? "editorial-dropcap" : ""
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </section>

            {/* 4. Historical Chronology / Event Timeline */}
            {enrichment && enrichment.eventTimeline.length > 0 && (
              <section className="pt-8 border-t border-[#DDD3BE]">
                <p className="text-xs tracking-[0.12em] uppercase text-[#9C7B3C] font-semibold mb-2">
                  Timeline Peristiwa
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#101C2B] mb-5">
                  Urutan Kejadian dalam Bab Ini
                </h2>
                <div className="bg-[#FFFFFF] border border-[#DDD3BE] divide-y divide-[#ECE5D6] museum-card-shadow">
                  {enrichment.eventTimeline.map((step, i) => (
                    <div
                      key={`${step.marker}-${i}`}
                      className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                    >
                      <div className="sm:col-span-4">
                        <p className="font-mono tabular-nums text-xs font-medium text-[#063D35]">
                          {step.marker}
                        </p>
                        <p className="text-[11px] text-[#9C7B3C] mt-0.5">
                          Basis: {step.basis}
                        </p>
                      </div>
                      <p className="sm:col-span-8 text-sm sm:text-[15px] text-[#1E2A3A] leading-[1.7]">
                        {step.event}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 5. Related Figures & 6. Related Locations */}
            <section className="pt-8 border-t border-[#DDD3BE] grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#FFFFFF] border border-[#DDD3BE] p-6 museum-card-shadow">
                <p className="text-xs tracking-[0.1em] uppercase text-[#9C7B3C] font-semibold mb-3">
                  Tokoh Terkait
                </p>
                <ul className="space-y-2 text-sm text-[#1E2A3A]">
                  {selectedChapter.keyFigures.map((fig) => (
                    <li
                      key={fig}
                      className="pb-2 border-b border-[#ECE5D6] last:border-b-0 last:pb-0"
                    >
                      {fig}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FFFFFF] border border-[#DDD3BE] p-6 museum-card-shadow flex flex-col">
                <p className="text-xs tracking-[0.1em] uppercase text-[#063D35] font-semibold mb-3">
                  Lokasi Bersejarah
                </p>
                <ul className="space-y-2 text-sm text-[#1E2A3A] mb-4 flex-1">
                  {selectedChapter.locations.map((loc) => (
                    <li
                      key={loc}
                      className="pb-2 border-b border-[#ECE5D6] last:border-b-0 last:pb-0"
                    >
                      {loc}
                    </li>
                  ))}
                </ul>
                {selectedChapter.locationIds.length > 0 && (
                  <div className="pt-3 border-t border-[#ECE5D6] flex flex-wrap gap-3">
                    {selectedChapter.locationIds.map((locId) => (
                      <button
                        key={locId}
                        type="button"
                        onClick={() => onJumpToMap(locId)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#063D35] hover:text-[#9C7B3C] capitalize cursor-pointer"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        Buka {locId.replace("-", " ")} di peta
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* 7. Quran, 8. Hadith, 9. Historical Literature — Tabbed Reference Panel */}
            <section className="pt-8 border-t border-[#DDD3BE]">
              <p className="text-xs tracking-[0.12em] uppercase text-[#063D35] font-semibold mb-2">
                Panel Referensi Terpisah
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#101C2B] mb-5">
                Al-Qur'an, Hadis & Literatur Sejarah
              </h2>

              <div className="bg-[#FFFFFF] border border-[#DDD3BE] museum-card-shadow">
                <div
                  role="tablist"
                  aria-label="Pilih kategori referensi"
                  className="flex flex-wrap border-b border-[#DDD3BE] bg-[#F5F0E6]"
                >
                  <button
                    type="button"
                    onClick={() => setRefTab("quran")}
                    className={`px-5 py-3 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      refTab === "quran"
                        ? "bg-[#FFFFFF] text-[#063D35] border-b-2 border-[#063D35]"
                        : "text-[#647080] hover:text-[#101C2B]"
                    }`}
                  >
                    Al-Qur'an ({selectedChapter.quranBasis.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setRefTab("hadith")}
                    className={`px-5 py-3 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      refTab === "hadith"
                        ? "bg-[#FFFFFF] text-[#9C7B3C] border-b-2 border-[#C5A15A]"
                        : "text-[#647080] hover:text-[#101C2B]"
                    }`}
                  >
                    Hadis ({enrichment?.hadithReferences.length ?? 0})
                  </button>
                  <button
                    type="button"
                    onClick={() => setRefTab("literature")}
                    className={`px-5 py-3 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      refTab === "literature"
                        ? "bg-[#FFFFFF] text-[#101C2B] border-b-2 border-[#101C2B]"
                        : "text-[#647080] hover:text-[#101C2B]"
                    }`}
                  >
                    Literatur Sejarah ({enrichment?.literatureReferences.length ?? selectedChapter.historyReferences.length})
                  </button>
                </div>

                <div className="p-6">
                  {refTab === "quran" && (
                    <div className="divide-y divide-[#ECE5D6]">
                      {selectedChapter.quranBasis.map((q) => (
                        <div
                          key={q.surah}
                          className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5"
                        >
                          <span className="font-mono tabular-nums text-xs text-[#063D35] font-semibold shrink-0 sm:w-44">
                            QS. {q.surah}
                          </span>
                          <span className="text-sm text-[#4A5563] leading-relaxed">
                            {q.note}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {refTab === "hadith" && (
                    <div className="divide-y divide-[#ECE5D6]">
                      {enrichment && enrichment.hadithReferences.length > 0 ? (
                        enrichment.hadithReferences.map((h, i) => (
                          <div key={i} className="py-3.5 first:pt-0 last:pb-0">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mb-1">
                              <span className="font-semibold text-[#101C2B]">
                                {h.source}
                              </span>
                              <span aria-hidden="true" className="text-[#B8B0A0]">·</span>
                              <span className="text-[#9C7B3C] font-medium">
                                Penilaian: {h.grading}
                              </span>
                            </div>
                            <p className="text-sm text-[#4A5563] leading-relaxed">
                              {h.note}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-[#647080] italic">
                          Tidak ada rujukan hadis khusus yang diverifikasi terpisah untuk bab ini.
                        </p>
                      )}
                    </div>
                  )}

                  {refTab === "literature" && (
                    <div className="divide-y divide-[#ECE5D6]">
                      {(enrichment?.literatureReferences ?? []).map((lit, i) => (
                        <div key={i} className="py-3.5 first:pt-0 last:pb-0">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mb-1">
                            <span className="font-semibold text-[#101C2B]">
                              {lit.source}
                            </span>
                            <span aria-hidden="true" className="text-[#B8B0A0]">·</span>
                            <span className="text-[#4A5563]">{lit.author}</span>
                            <span aria-hidden="true" className="text-[#B8B0A0]">·</span>
                            <span className="text-[#063D35] font-medium">
                              {lit.verification}
                            </span>
                          </div>
                          <p className="text-sm text-[#4A5563] leading-relaxed">
                            {lit.note}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Disputed Historical Views / Transparency Box */}
            {enrichment && enrichment.disputedReports.length > 0 && (
              <section className="bg-[#ECE5D6]/70 border border-[#DDD3BE] p-6 space-y-2.5">
                <p className="text-xs tracking-[0.1em] uppercase text-[#9C7B3C] font-semibold">
                  Catatan Perbedaan Pendapat & Transparansi
                </p>
                {enrichment.disputedReports.map((note, idx) => (
                  <p key={idx} className="text-sm text-[#1E2A3A] leading-[1.7]">
                    {note}
                  </p>
                ))}
              </section>
            )}

            {/* 12. Lessons and Values */}
            {enrichment && enrichment.lessons.length > 0 && (
              <section className="pt-8 border-t border-[#DDD3BE]">
                <p className="text-xs tracking-[0.12em] uppercase text-[#063D35] font-semibold mb-2">
                  Hikmah & Nilai
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#101C2B] mb-4">
                  Pelajaran Utama dari Bab Ini
                </h2>
                <ul className="space-y-3">
                  {enrichment.lessons.map((lesson, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3.5 text-[15px] leading-[1.75] text-[#1E2A3A]"
                    >
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#C5A15A] bg-[#063D35] px-2 py-0.5 mt-1 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{lesson}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 11. Related Events & Glossary */}
            <section className="pt-8 border-t border-[#DDD3BE] grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-xs tracking-[0.1em] uppercase text-[#9C7B3C] font-semibold mb-3">
                  Peristiwa Terkait
                </p>
                <ul className="space-y-2 text-sm text-[#4A5563] mb-4">
                  {selectedChapter.connections.map((conn, i) => (
                    <li key={i}>{conn}</li>
                  ))}
                </ul>
                {relatedChapters.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-[#ECE5D6]">
                    {relatedChapters.map((rc) => (
                      <button
                        key={rc.id}
                        type="button"
                        onClick={() => onSelect(rc.id)}
                        className="flex items-center justify-between w-full text-left py-1 text-xs font-semibold text-[#063D35] hover:text-[#9C7B3C] cursor-pointer"
                      >
                        <span>
                          Bab {String(rc.chapterNumber).padStart(2, "0")}. {rc.title}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {selectedChapter.glossary.length > 0 && (
                <div>
                  <p className="text-xs tracking-[0.1em] uppercase text-[#9C7B3C] font-semibold mb-3">
                    Glosarium Istilah Khusus
                  </p>
                  <div className="space-y-3">
                    {selectedChapter.glossary.map((item) => (
                      <div key={item.term}>
                        <p className="text-sm font-semibold text-[#101C2B]">
                          {item.term}
                        </p>
                        <p className="text-xs text-[#4A5563] leading-relaxed">
                          {item.definition}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            <ArchDivider className="pt-4" />

            {/* Previous & Next Chapter Navigation */}
            <nav
              aria-label="Navigasi bab sebelumnya dan berikutnya"
              className="flex flex-col sm:flex-row justify-between gap-6"
            >
              {prevChapter ? (
                <button
                  type="button"
                  onClick={() => onSelect(prevChapter.id)}
                  className="text-left group cursor-pointer"
                >
                  <p className="text-xs text-[#647080] mb-1 flex items-center gap-1.5">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Bab Sebelumnya
                  </p>
                  <p className="font-serif text-xl sm:text-2xl text-[#101C2B] group-hover:text-[#063D35] transition-colors">
                    {String(prevChapter.chapterNumber).padStart(2, "0")}. {prevChapter.title}
                  </p>
                </button>
              ) : (
                <div />
              )}

              {nextChapter && (
                <button
                  type="button"
                  onClick={() => onSelect(nextChapter.id)}
                  className="text-left sm:text-right group cursor-pointer"
                >
                  <p className="text-xs text-[#647080] mb-1 inline-flex items-center gap-1.5">
                    Bab Berikutnya
                    <ArrowRight className="w-3.5 h-3.5" />
                  </p>
                  <p className="font-serif text-xl sm:text-2xl text-[#101C2B] group-hover:text-[#063D35] transition-colors">
                    {String(nextChapter.chapterNumber).padStart(2, "0")}. {nextChapter.title}
                  </p>
                </button>
              )}
            </nav>
          </div>
        </div>
      </article>
    );
  }

  return (
    <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 sm:py-14 gallery-reveal">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-3xl">
          <p className="text-xs tracking-[0.14em] uppercase text-[#9C7B3C] font-semibold mb-3">
            Pilar Kedua · Modul Kronologis Mandiri
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#101C2B] mb-4">
            Sirah Nabawiyyah
          </h1>
          <p className="text-[15.5px] leading-[1.72] text-[#4A5563]">
            Dua puluh satu bab sejarah kehidupan Nabi Muhammad ﷺ dari kondisi
            masyarakat Arab sebelum Islam hingga warisan ajaran beliau. Setiap
            bab memisahkan dalil Al-Qur'an, hadis beserta penilaiannya, literatur
            sejarah, dan catatan perbedaan pendapat secara transparan.
          </p>
        </div>

        {/* Reading Progress Indicator */}
        <div className="w-full lg:w-64 shrink-0 bg-[#FFFFFF] border border-[#DDD3BE] p-4">
          <div className="flex items-center justify-between text-xs text-[#4A5563] mb-2">
            <span>Progres Baca</span>
            <span className="font-mono tabular-nums font-medium text-[#063D35]">
              {readSirahIds.length}/21 ({progressPct}%)
            </span>
          </div>
          <div className="w-full h-1.5 bg-[#ECE5D6]">
            <div
              className="h-full bg-[#063D35] transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${(progressPct / 100).toFixed(3)})` }}
            />
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="pb-6 mb-8 border-b border-[#DDD3BE] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter fase Sirah Nabawiyyah"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
        >
          {PHASES.map((phase) => {
            const active = activePhase === phase;
            return (
              <button
                key={phase}
                type="button"
                onClick={() => setActivePhase(phase)}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? "bg-[#063D35] text-[#F5F0E6]"
                    : "text-[#4A5563] hover:text-[#101C2B] hover:bg-[#ECE5D6]"
                }`}
              >
                {phase}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-[#647080] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari bab, tokoh, atau lokasi..."
            aria-label="Cari bab Sirah Nabawiyyah"
            className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-[#DDD3BE] text-[#101C2B] placeholder:text-[#647080] focus:border-[#063D35] focus:outline-none"
          />
        </div>
      </div>

      {/* Historical Reading Cards Grid */}
      {filteredChapters.length === 0 ? (
        <div className="py-16 text-center border border-[#DDD3BE] bg-[#FFFFFF]">
          <p className="font-serif text-2xl text-[#101C2B] mb-2">
            Tidak ditemukan bab yang sesuai
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setActivePhase("Semua");
            }}
            className="text-xs font-medium text-[#063D35] underline cursor-pointer mt-2"
          >
            Reset filter bab
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChapters.map((chapter) => {
            const enrichment = SIRAH_ENRICHMENT[chapter.id];
            const isRead = readSirahIds.includes(chapter.id);
            const isSaved = savedIds.includes(`sirah:${chapter.id}`);

            return (
              <article
                key={chapter.id}
                className="bg-[#FFFFFF] border border-[#DDD3BE] p-6 museum-card-shadow flex flex-col group transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="text-xs text-[#647080]">
                    <span className="font-mono tabular-nums font-medium text-[#9C7B3C]">
                      Bab {String(chapter.chapterNumber).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{chapter.phase}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSave(`sirah:${chapter.id}`)}
                    aria-label={isSaved ? "Hapus simpanan" : "Simpan bab"}
                    className="text-[#647080] hover:text-[#063D35] transition-colors cursor-pointer shrink-0"
                  >
                    {isSaved ? (
                      <BookmarkCheck className="w-4 h-4 text-[#063D35]" />
                    ) : (
                      <Bookmark className="w-4 h-4 stroke-[1.5]" />
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onSelect(chapter.id)}
                  className="text-left flex-1 flex flex-col cursor-pointer"
                >
                  <div className="text-[11px] font-mono tabular-nums text-[#647080] mb-1.5">
                    {chapter.chronology}
                    {enrichment?.isApproximateDate ? " · Perkiraan" : ""}
                  </div>
                  <h2 className="font-serif text-2xl font-medium text-[#101C2B] group-hover:text-[#063D35] transition-colors mb-2.5">
                    {chapter.title}
                  </h2>
                  <p className="text-sm text-[#4A5563] leading-[1.68] flex-1 mb-5">
                    {chapter.summary}
                  </p>

                  <div className="pt-3.5 border-t border-[#ECE5D6] flex items-center justify-between gap-2 text-xs">
                    <span className={isRead ? "text-[#063D35] font-medium" : "text-[#647080]"}>
                      {isRead ? "Selesai dibaca" : chapter.verificationStatus}
                    </span>
                    <span className="text-[#063D35] font-semibold whitespace-nowrap shrink-0">
                      Baca Bab →
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
