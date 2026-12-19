import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  ChevronDown,
  ChevronUp,
  List,
  MapPin,
  Search,
} from "lucide-react";
import { PROPHETS_DATA } from "../data/prophets";
import { PROPHETS_ENRICHMENT } from "../data/prophetsEnrichment";
import type { HistoryReference, ProphetEntry, QuranCitation } from "../data/types";
import { MuseumImage } from "./MuseumImage";
import { ArchDivider } from "./GeometricMark";

interface ProphetsViewProps {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  savedIds: string[];
  onToggleSave: (key: string) => void;
  onJumpToMap: (locationId: string) => void;
  onAskAbout: (contextTitle: string) => void;
  onOpenSirah: (chapterId: string) => void;
}

const ERA_FILTERS = [
  "Semua",
  "Ulul Azmi",
  "Awal Kemanusiaan",
  "Bapak Para Nabi",
  "Bani Israil",
  "Jazirah Arab & Penutup",
] as const;

const TOC_ITEMS = [
  { id: "ringkasan", label: "01. Ringkasan Kisah" },
  { id: "kronologi", label: "02. Kronologi Peristiwa" },
  { id: "quran", label: "03. Sumber Al-Qur'an" },
  { id: "hadis", label: "04. Sumber Hadis" },
  { id: "literatur", label: "05. Literatur Sejarah" },
  { id: "perbedaan", label: "06. Perbedaan Riwayat" },
  { id: "hikmah", label: "07. Hikmah & Keteladanan" },
  { id: "referensi", label: "08. Tokoh, Lokasi & Glosarium" },
] as const;

interface ExpandableRefProps {
  code: string;
  title: string;
  badge?: string;
  detail: string;
  isOpen: boolean;
  onToggle: () => void;
  accent?: "emerald" | "gold" | "navy";
}

function ExpandableRef({
  code,
  title,
  badge,
  detail,
  isOpen,
  onToggle,
  accent = "emerald",
}: ExpandableRefProps) {
  const codeColor =
    accent === "gold"
      ? "text-[#9C7B3C]"
      : accent === "navy"
        ? "text-[#101C2B]"
        : "text-[#063D35]";

  return (
    <div className="border-b border-[#ECE5D6] last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full py-3.5 px-5 text-left flex items-start justify-between gap-4 hover:bg-[#F5F0E6]/60 transition-colors cursor-pointer"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs mb-0.5">
            <span className={`font-mono tabular-nums font-medium ${codeColor}`}>
              {code}
            </span>
            {badge && (
              <>
                <span aria-hidden="true" className="text-[#B8B0A0]">·</span>
                <span className="text-[#647080]">{badge}</span>
              </>
            )}
          </div>
          <p className="text-sm font-medium text-[#101C2B]">{title}</p>
        </div>
        <span className="text-[#647080] mt-1 shrink-0">
          {isOpen ? (
            <ChevronUp className="w-4 h-4 stroke-[1.75]" />
          ) : (
            <ChevronDown className="w-4 h-4 stroke-[1.75]" />
          )}
        </span>
      </button>
      {isOpen && (
        <div className="px-5 pb-4 pt-0.5 text-sm text-[#4A5563] leading-[1.7] max-w-[65ch]">
          {detail}
        </div>
      )}
    </div>
  );
}

export function ProphetsView({
  selectedId,
  onSelect,
  savedIds,
  onToggleSave,
  onJumpToMap,
  onAskAbout,
  onOpenSirah,
}: ProphetsViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<(typeof ERA_FILTERS)[number]>("Semua");
  const [openRefs, setOpenRefs] = useState<Record<string, boolean>>({});
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const selectedProphet: ProphetEntry | undefined = useMemo(
    () => (selectedId ? PROPHETS_DATA.find((p) => p.id === selectedId) : undefined),
    [selectedId]
  );

  // Reset expandable references cleanly whenever switching to another prophet
  useEffect(() => {
    setOpenRefs({});
    setMobileTocOpen(false);
  }, [selectedId]);

  const filteredProphets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROPHETS_DATA.filter((p) => {
      const matchesFilter =
        activeFilter === "Semua"
          ? true
          : activeFilter === "Ulul Azmi"
            ? p.ululAzmi
            : p.eraGroup === activeFilter;

      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.epithet.toLowerCase().includes(q) ||
        p.people.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q);

      return matchesFilter && matchesQuery;
    });
  }, [searchQuery, activeFilter]);

  const toggleRef = (key: string) => {
    setOpenRefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const jumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileTocOpen(false);
    }
  };

  if (selectedProphet) {
    const enrichment = PROPHETS_ENRICHMENT[selectedProphet.id];
    const currentIndex = PROPHETS_DATA.findIndex((p) => p.id === selectedProphet.id);
    const prevProphet = currentIndex > 0 ? PROPHETS_DATA[currentIndex - 1] : null;
    const nextProphet =
      currentIndex < PROPHETS_DATA.length - 1 ? PROPHETS_DATA[currentIndex + 1] : null;
    const saveKey = `prophet:${selectedProphet.id}`;
    const isSaved = savedIds.includes(saveKey);

    const quranRefs: QuranCitation[] = selectedProphet.quranReferences;
    const hadithRefs: HistoryReference[] = enrichment?.hadithReferences ?? [];
    const literatureRefs: HistoryReference[] =
      enrichment?.literatureReferences ?? selectedProphet.historyReferences;

    const allRefKeys = [
      ...quranRefs.map((_, i) => `q-${i}`),
      ...hadithRefs.map((_, i) => `h-${i}`),
      ...literatureRefs.map((_, i) => `l-${i}`),
    ];
    const allExpanded =
      allRefKeys.length > 0 && allRefKeys.every((k) => Boolean(openRefs[k]));

    const toggleAllRefs = () => {
      if (allExpanded) {
        setOpenRefs({});
      } else {
        const next: Record<string, boolean> = {};
        allRefKeys.forEach((k) => {
          next[k] = true;
        });
        setOpenRefs(next);
      }
    };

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
            Kembali ke Daftar 25 Rasul
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={toggleAllRefs}
              className="px-3.5 py-2 text-xs font-medium text-[#4A5563] border border-[#DDD3BE] bg-[#FFFFFF] hover:border-[#063D35] hover:text-[#063D35] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {allExpanded ? "Tutup Semua Referensi" : "Buka Semua Referensi"}
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(saveKey)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isSaved
                  ? "bg-[#063D35] text-[#F5F0E6] border-[#063D35]"
                  : "bg-[#FFFFFF] text-[#101C2B] border-[#DDD3BE] hover:border-[#063D35]"
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="w-3.5 h-3.5 stroke-[1.75]" />
                  Tersimpan
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5 stroke-[1.5]" />
                  Simpan Arsip
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onAskAbout(selectedProphet.name)}
              className="px-3.5 py-2 text-xs font-semibold bg-[#C5A15A] text-[#101C2B] hover:bg-[#D5B572] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Tanya Sejarah
            </button>
          </div>
        </div>

        {/* Monograph Header */}
        <header className="pt-8 pb-10 border-b border-[#DDD3BE]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#9C7B3C] mb-3">
            <span className="font-mono tabular-nums">
              Rasul {String(selectedProphet.order).padStart(2, "0")} / 25
            </span>
            <span aria-hidden="true">·</span>
            <span>{selectedProphet.eraGroup}</span>
            {selectedProphet.ululAzmi && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#063D35] font-semibold">Ulul Azmi</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>Status Verifikasi: {selectedProphet.verificationStatus}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#101C2B]">
              {selectedProphet.name}
            </h1>
            <span
              dir="rtl"
              lang="ar"
              className="font-arabic text-3xl sm:text-4xl text-[#9C7B3C]"
            >
              {selectedProphet.arabicName}
            </span>
          </div>
          <p className="mt-2 font-serif italic text-xl text-[#4A5563]">
            {selectedProphet.epithet}
          </p>

          {/* Compact Mobile Table of Contents */}
          <div className="lg:hidden mt-6 bg-[#FFFFFF] border border-[#DDD3BE]">
            <button
              type="button"
              onClick={() => setMobileTocOpen((p) => !p)}
              aria-expanded={mobileTocOpen}
              className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-[#063D35] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <List className="w-4 h-4 stroke-[1.5]" />
                Daftar Isi Materi
              </span>
              {mobileTocOpen ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
            {mobileTocOpen && (
              <nav
                aria-label="Daftar isi mobile"
                className="border-t border-[#ECE5D6] px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-2"
              >
                {TOC_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToSection(item.id)}
                    className="text-left text-xs text-[#4A5563] hover:text-[#063D35] py-1 cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            )}
          </div>
        </header>

        {/* Asymmetric Reading Canvas (70% Main Monograph / 30% Sticky TOC + Accession Rail) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-12">
            {/* Hero Visual */}
            <MuseumImage
              imageKey={selectedProphet.imageKey}
              alt={`Ilustrasi atmosfer arsitektur dan lanskap untuk kisah ${selectedProphet.name}`}
              aspectClass="aspect-[16/9]"
              figureLabel={`Katalog ${String(selectedProphet.order).padStart(2, "0")}`}
              showCaption
            />

            {/* 01. Ringkasan Kisah */}
            <section id="ringkasan" className="scroll-mt-24">
              <p className="text-xs tracking-[0.12em] uppercase text-[#9C7B3C] font-semibold mb-2">
                01. Ringkasan Kisah
              </p>
              <p className="editorial-dropcap text-[16.5px] leading-[1.85] text-[#101C2B] max-w-[68ch]">
                {selectedProphet.summary}
              </p>
            </section>

            {/* 02. Kronologi Peristiwa */}
            {enrichment && enrichment.chronology.length > 0 && (
              <section id="kronologi" className="pt-8 border-t border-[#DDD3BE] scroll-mt-24">
                <p className="text-xs tracking-[0.12em] uppercase text-[#063D35] font-semibold mb-2">
                  02. Kronologi Peristiwa
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#101C2B] mb-5">
                  Alur Utama Riwayat Kenabian
                </h2>
                <div className="bg-[#FFFFFF] border border-[#DDD3BE] divide-y divide-[#ECE5D6] museum-card-shadow">
                  {enrichment.chronology.map((step, i) => (
                    <div
                      key={`${step.stage}-${i}`}
                      className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                    >
                      <div className="sm:col-span-3 flex sm:flex-col items-baseline gap-2 sm:gap-0.5">
                        <span className="font-mono tabular-nums text-xs font-medium text-[#063D35]">
                          {step.stage}
                        </span>
                        <span className="text-[11px] text-[#9C7B3C]">
                          Basis: {step.basis}
                        </span>
                      </div>
                      <p className="sm:col-span-9 text-sm sm:text-[15px] text-[#1E2A3A] leading-[1.7]">
                        {step.event}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-2.5 text-xs text-[#647080] italic">
                  Perkiraan era: {selectedProphet.era}. Penanggalan Masehi tidak
                  dikarang untuk peristiwa yang tidak memiliki catatan tahun pasti.
                </p>
              </section>
            )}

            {/* 03. Informasi Langsung dari Al-Qur'an */}
            <section id="quran" className="pt-8 border-t border-[#DDD3BE] scroll-mt-24">
              <p className="text-xs tracking-[0.12em] uppercase text-[#063D35] font-semibold mb-2">
                03. Sumber Pertama · Langsung dari Al-Qur'an
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#101C2B] mb-4">
                Penjelasan Utama Berdasarkan Wahyu Al-Qur'an
              </h2>
              <p className="text-[15.5px] leading-[1.82] text-[#1E2A3A] max-w-[68ch] mb-6">
                {selectedProphet.quranNarrative}
              </p>

              <div className="bg-[#FFFFFF] border border-[#DDD3BE] museum-card-shadow">
                <div className="px-5 py-3 bg-[#F5F0E6] border-b border-[#DDD3BE] text-xs font-medium text-[#063D35]">
                  Ayat Al-Qur'an Relevan ({quranRefs.length}) — klik untuk membuka keterangan
                </div>
                {quranRefs.map((ref, i) => (
                  <ExpandableRef
                    key={ref.surah}
                    code={`QS. ${ref.surah}`}
                    title={ref.surah}
                    badge="Sumber Al-Qur'an"
                    detail={ref.note}
                    isOpen={Boolean(openRefs[`q-${i}`])}
                    onToggle={() => toggleRef(`q-${i}`)}
                    accent="emerald"
                  />
                ))}
              </div>
            </section>

            {/* 04. Informasi dari Hadis */}
            <section id="hadis" className="pt-8 border-t border-[#DDD3BE] scroll-mt-24">
              <p className="text-xs tracking-[0.12em] uppercase text-[#9C7B3C] font-semibold mb-2">
                04. Sumber Kedua · Hadis Nabi ﷺ
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#101C2B] mb-4">
                Keterangan yang Tersedia dalam Hadis
              </h2>
              <p className="text-[15.5px] leading-[1.82] text-[#1E2A3A] max-w-[68ch] mb-6">
                {enrichment?.hadithSummary ??
                  "Rujukan hadis yang relevan dicantumkan bersama catatan literatur sejarah di bawah ini."}
              </p>

              {hadithRefs.length > 0 && (
                <div className="bg-[#FFFFFF] border border-[#DDD3BE] museum-card-shadow">
                  <div className="px-5 py-3 bg-[#F5F0E6] border-b border-[#DDD3BE] text-xs font-medium text-[#9C7B3C]">
                    Referensi Hadis ({hadithRefs.length}) — klik untuk membuka detail
                  </div>
                  {hadithRefs.map((ref, i) => (
                    <ExpandableRef
                      key={`${ref.source}-${i}`}
                      code={`HDS. ${String(i + 1).padStart(2, "0")}`}
                      title={ref.source}
                      badge={ref.verification}
                      detail={ref.note}
                      isOpen={Boolean(openRefs[`h-${i}`])}
                      onToggle={() => toggleRef(`h-${i}`)}
                      accent="gold"
                    />
                  ))}
                </div>
              )}
            </section>

            {/* 05. Penjelasan dari Literatur Sejarah */}
            <section id="literatur" className="pt-8 border-t border-[#DDD3BE] scroll-mt-24">
              <p className="text-xs tracking-[0.12em] uppercase text-[#4A5563] font-semibold mb-2">
                05. Sumber Ketiga · Literatur Sejarah & Tafsir Klasik
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#101C2B] mb-4">
                Konteks Historis & Catatan Sejarawan
              </h2>
              <p className="text-[15.5px] leading-[1.82] text-[#1E2A3A] max-w-[68ch] mb-6">
                {selectedProphet.historyNarrative}
              </p>

              <div className="bg-[#FFFFFF] border border-[#DDD3BE] museum-card-shadow">
                <div className="px-5 py-3 bg-[#F5F0E6] border-b border-[#DDD3BE] text-xs font-medium text-[#101C2B]">
                  Referensi Literatur ({literatureRefs.length}) — klik untuk membuka catatan
                </div>
                {literatureRefs.map((ref, i) => (
                  <ExpandableRef
                    key={`${ref.source}-${i}`}
                    code={`LIT. ${String(i + 1).padStart(2, "0")}`}
                    title={ref.source}
                    badge={ref.verification}
                    detail={ref.note}
                    isOpen={Boolean(openRefs[`l-${i}`])}
                    onToggle={() => toggleRef(`l-${i}`)}
                    accent="navy"
                  />
                ))}
              </div>
            </section>

            {/* 06. Riwayat yang Memiliki Perbedaan Pendapat */}
            <section id="perbedaan" className="pt-8 border-t border-[#DDD3BE] scroll-mt-24">
              <p className="text-xs tracking-[0.12em] uppercase text-[#9C7B3C] font-semibold mb-2">
                06. Catatan Transparansi · Perbedaan Pendapat
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#101C2B] mb-4">
                Riwayat dengan Variasi atau Perbedaan Penafsiran
              </h2>
              <div className="bg-[#ECE5D6]/65 border border-[#DDD3BE] p-6 space-y-3">
                {enrichment && enrichment.disputedReports.length > 0 ? (
                  enrichment.disputedReports.map((note, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-sm text-[#1E2A3A] leading-[1.72]">
                      <span className="font-mono tabular-nums text-xs text-[#9C7B3C] mt-1 shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p>{note}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-[#4A5563]">
                    Tidak terdapat catatan perbedaan pendapat utama yang terhimpun
                    pada ringkasan ini.
                  </p>
                )}
              </div>
            </section>

            {/* 07. Hikmah dan Keteladanan */}
            <section id="hikmah" className="pt-8 border-t border-[#DDD3BE] scroll-mt-24">
              <p className="text-xs tracking-[0.12em] uppercase text-[#063D35] font-semibold mb-2">
                07. Hikmah & Keteladanan
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#101C2B] mb-5">
                Pelajaran yang Relevan bagi Pembaca Masa Kini
              </h2>
              <ul className="space-y-4">
                {selectedProphet.lessons.map((lesson, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 pb-4 border-b border-[#ECE5D6] last:border-b-0 text-[15.5px] leading-[1.75] text-[#1E2A3A]"
                  >
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#C5A15A] bg-[#063D35] px-2 py-0.5 mt-1 shrink-0">
                      0{i + 1}
                    </span>
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Direct Link to Sirah for Prophet Muhammad ﷺ */}
            {selectedProphet.id === "muhammad" && (
              <section className="bg-[#101C2B] text-[#F5F0E6] p-7 border border-[#C5A15A]/40">
                <p className="text-xs tracking-[0.12em] uppercase text-[#C5A15A] font-medium mb-1">
                  Lanjutan Pilar Kedua
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF] mb-2">
                  Telusuri 21 Bab Lengkap Sirah Nabawiyyah
                </h3>
                <p className="text-sm text-[#F5F0E6]/80 mb-5 leading-relaxed max-w-xl">
                  Seluruh kronologi kehidupan Nabi Muhammad ﷺ sejak kondisi
                  masyarakat Arab pra-Islam hingga warisan ajaran beliau dibahas
                  mendalam pada modul Sirah Nabawiyyah.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenSirah("sirah-01")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#C5A15A] text-[#101C2B] hover:bg-[#D5B572] transition-colors cursor-pointer"
                >
                  Mulai dari Bab 01
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </section>
            )}

            {/* Mobile/End-of-Article Reference Metadata Mirror */}
            <section
              id="referensi"
              className="pt-8 border-t border-[#DDD3BE] scroll-mt-24 space-y-6"
            >
              <p className="text-xs tracking-[0.12em] uppercase text-[#9C7B3C] font-semibold">
                08. Tokoh, Lokasi & Glosarium
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#FFFFFF] border border-[#DDD3BE] p-6">
                <div>
                  <h3 className="font-serif text-xl text-[#101C2B] mb-2">
                    Tokoh Terkait
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#4A5563]">
                    {(enrichment?.keyFigures ?? [selectedProphet.people]).map(
                      (fig, i) => (
                        <li key={i}>{fig}</li>
                      )
                    )}
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#101C2B] mb-2">
                    Lokasi Terkait
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#4A5563] mb-4">
                    {(enrichment?.locations ?? [selectedProphet.region]).map(
                      (loc, i) => (
                        <li key={i}>{loc}</li>
                      )
                    )}
                  </ul>
                  {selectedProphet.locationIds.length > 0 && (
                    <div className="flex flex-wrap gap-3 pt-2 border-t border-[#ECE5D6]">
                      {selectedProphet.locationIds.map((locId) => (
                        <button
                          key={locId}
                          type="button"
                          onClick={() => onJumpToMap(locId)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#063D35] hover:underline capitalize cursor-pointer"
                        >
                          <MapPin className="w-3 h-3" />
                          {locId.replace("-", " ")}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {selectedProphet.glossary.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {selectedProphet.glossary.map((g) => (
                    <div
                      key={g.term}
                      className="pb-4 border-b border-[#DDD3BE]"
                    >
                      <p className="text-sm font-semibold text-[#101C2B] mb-1">
                        {g.term}
                      </p>
                      <p className="text-xs text-[#4A5563] leading-relaxed">
                        {g.definition}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Right Sticky Margin Rail: Daftar Isi + Accession Data */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <nav
              aria-label="Daftar isi materi"
              className="bg-[#FFFFFF] border border-[#DDD3BE] p-6 museum-card-shadow"
            >
              <p className="text-xs tracking-[0.12em] uppercase text-[#063D35] font-semibold mb-4">
                Daftar Isi
              </p>
              <ul className="space-y-2">
                {TOC_ITEMS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => jumpToSection(item.id)}
                      className="text-left text-xs text-[#4A5563] hover:text-[#063D35] transition-colors py-1 w-full cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="bg-[#FFFFFF] border border-[#DDD3BE] p-6 museum-card-shadow">
              <p className="text-xs tracking-[0.12em] uppercase text-[#9C7B3C] font-semibold mb-4">
                Ringkasan Katalog
              </p>
              <dl className="divide-y divide-[#ECE5D6] text-xs">
                <div className="py-2.5">
                  <dt className="text-[#647080] mb-0.5">ID Arsip</dt>
                  <dd className="font-mono text-[#101C2B]">{selectedProphet.id}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-[#647080] mb-0.5">Perkiraan Era</dt>
                  <dd className="text-[#101C2B]">{selectedProphet.era}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-[#647080] mb-0.5">Kaum Sasaran</dt>
                  <dd className="text-[#101C2B]">{selectedProphet.people}</dd>
                </div>
                {selectedProphet.scripture && (
                  <div className="py-2.5">
                    <dt className="text-[#647080] mb-0.5">Kitab / Suhuf</dt>
                    <dd className="text-[#063D35] font-semibold">
                      {selectedProphet.scripture}
                    </dd>
                  </div>
                )}
                <div className="py-2.5">
                  <dt className="text-[#647080] mb-0.5">Status Verifikasi</dt>
                  <dd className="text-[#063D35] font-medium">
                    {selectedProphet.verificationStatus}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 pt-3.5 border-t border-[#ECE5D6]">
                <p className="text-[11px] uppercase tracking-[0.08em] text-[#9C7B3C] font-medium mb-2">
                  Hubungan Antarperistiwa
                </p>
                <ul className="space-y-1.5 text-xs text-[#4A5563] leading-relaxed">
                  {selectedProphet.relations.map((rel, i) => (
                    <li key={i}>{rel}</li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>

        <ArchDivider className="mt-14 mb-8" />

        {/* Sequential Prev/Next Prophet Navigation */}
        <nav
          aria-label="Navigasi antar rasul"
          className="flex flex-col sm:flex-row justify-between gap-6"
        >
          {prevProphet ? (
            <button
              type="button"
              onClick={() => onSelect(prevProphet.id)}
              className="text-left group cursor-pointer"
            >
              <p className="text-xs text-[#647080] mb-1 flex items-center gap-1.5">
                <ArrowLeft className="w-3.5 h-3.5" />
                Materi Sebelumnya
              </p>
              <p className="font-serif text-xl sm:text-2xl text-[#101C2B] group-hover:text-[#063D35] transition-colors">
                {prevProphet.order}. {prevProphet.name}
              </p>
            </button>
          ) : (
            <div />
          )}

          {nextProphet && (
            <button
              type="button"
              onClick={() => onSelect(nextProphet.id)}
              className="text-left sm:text-right group cursor-pointer"
            >
              <p className="text-xs text-[#647080] mb-1 inline-flex items-center gap-1.5">
                Materi Berikutnya
                <ArrowRight className="w-3.5 h-3.5" />
              </p>
              <p className="font-serif text-xl sm:text-2xl text-[#101C2B] group-hover:text-[#063D35] transition-colors">
                {nextProphet.order}. {nextProphet.name}
              </p>
            </button>
          )}
        </nav>
      </article>
    );
  }

  return (
    <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 sm:py-14 gallery-reveal">
      <div className="max-w-3xl mb-10">
        <p className="text-xs tracking-[0.14em] uppercase text-[#9C7B3C] font-semibold mb-3">
          Pilar Pertama · Seluruh 25 Rasul Dipertahankan
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#101C2B] mb-4">
          25 Prophets Stories
        </h1>
        <p className="text-[15.5px] leading-[1.72] text-[#4A5563]">
          Seluruh dua puluh lima nabi dan rasul dengan struktur kuratorial baru:
          ringkasan, kronologi, tokoh dan lokasi terkait, pemisahan tegas antara
          Al-Qur'an, hadis, literatur sejarah, dan riwayat dengan perbedaan
          pendapat—serta referensi yang dapat dibuka.
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="pb-6 mb-8 border-b border-[#DDD3BE] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter era kenabian"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
        >
          {ERA_FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? "bg-[#063D35] text-[#F5F0E6]"
                    : "text-[#4A5563] hover:text-[#101C2B] hover:bg-[#ECE5D6]"
                }`}
              >
                {filter}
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
            placeholder="Cari nabi, kaum, atau wilayah..."
            aria-label="Cari kisah rasul"
            className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-[#DDD3BE] text-[#101C2B] placeholder:text-[#647080] focus:border-[#063D35] focus:outline-none"
          />
        </div>
      </div>

      {filteredProphets.length === 0 ? (
        <div className="py-16 text-center border border-[#DDD3BE] bg-[#FFFFFF]">
          <p className="font-serif text-2xl text-[#101C2B] mb-2">
            Tidak ada kisah yang cocok
          </p>
          <p className="text-sm text-[#4A5563] mb-4">
            Coba ubah kata kunci pencarian atau pilih filter era lainnya.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setActiveFilter("Semua");
            }}
            className="text-xs font-medium text-[#063D35] underline cursor-pointer"
          >
            Tampilkan semua 25 Rasul
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {filteredProphets.map((prophet) => {
            const isSaved = savedIds.includes(`prophet:${prophet.id}`);
            const enrichment = PROPHETS_ENRICHMENT[prophet.id];
            const totalRefs =
              prophet.quranReferences.length +
              (enrichment?.hadithReferences.length ?? 0) +
              (enrichment?.literatureReferences.length ?? prophet.historyReferences.length);

            return (
              <article
                key={prophet.id}
                className="flex flex-col border-b border-[#DDD3BE] pb-6 group"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="text-xs text-[#647080]">
                    <span className="font-mono tabular-nums text-[#9C7B3C]">
                      {String(prophet.order).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{prophet.eraGroup}</span>
                    {prophet.ululAzmi && (
                      <>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="text-[#063D35] font-medium">Ulul Azmi</span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSave(`prophet:${prophet.id}`)}
                    aria-label={
                      isSaved
                        ? `Hapus ${prophet.name} dari arsip`
                        : `Simpan ${prophet.name}`
                    }
                    className="text-[#647080] hover:text-[#063D35] transition-colors shrink-0 cursor-pointer"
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
                  onClick={() => onSelect(prophet.id)}
                  className="text-left flex-1 flex flex-col cursor-pointer"
                >
                  <div className="flex items-baseline justify-between gap-3 mb-1">
                    <h2 className="font-serif text-2xl font-medium text-[#101C2B] group-hover:text-[#063D35] transition-colors">
                      {prophet.name}
                    </h2>
                    <span
                      dir="rtl"
                      lang="ar"
                      className="font-arabic text-xl text-[#9C7B3C] shrink-0"
                    >
                      {prophet.arabicName}
                    </span>
                  </div>
                  <p className="text-xs text-[#647080] italic font-serif mb-3">
                    {prophet.epithet}
                  </p>
                  <p className="text-sm leading-[1.68] text-[#4A5563] mb-4 flex-1">
                    {prophet.summary}
                  </p>
                  <div className="flex items-center justify-between text-xs text-[#647080] pt-2 gap-3">
                    <span className="truncate">{totalRefs} rujukan terpisah</span>
                    <span className="text-[#063D35] font-semibold whitespace-nowrap shrink-0">
                      Baca Monograph →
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
