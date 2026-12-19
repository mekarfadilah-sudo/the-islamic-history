import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";
import {
  HISTORICAL_TIMELINE_EVENTS,
  TIMELINE_CATEGORIES,
  TIMELINE_PERIODS,
  type TimelineCategory,
  type TimelineEventItem,
  type TimelinePeriod,
} from "../data/timeline";
import { PROPHETS_DATA } from "../data/prophets";
import { SIRAH_CHAPTERS } from "../data/sirah";

interface TimelineViewProps {
  initialEventId?: string | null;
  onConsumeInitialEvent?: () => void;
  onOpenProphet: (id: string) => void;
  onOpenSirah: (id: string) => void;
  onJumpToMap: (locationId: string) => void;
}

export function TimelineView({
  initialEventId,
  onConsumeInitialEvent,
  onOpenProphet,
  onOpenSirah,
  onJumpToMap,
}: TimelineViewProps) {
  const [periodFilter, setPeriodFilter] = useState<"Semua" | TimelinePeriod>("Semua");
  const [categoryFilter, setCategoryFilter] = useState<"Semua" | TimelineCategory>("Semua");
  const [selectedId, setSelectedId] = useState<string>(
    initialEventId && HISTORICAL_TIMELINE_EVENTS.some((e) => e.id === initialEventId)
      ? initialEventId
      : HISTORICAL_TIMELINE_EVENTS[12].id
  ); // Default to Wahyu Pertama (610 M)

  useEffect(() => {
    if (initialEventId && HISTORICAL_TIMELINE_EVENTS.some((e) => e.id === initialEventId)) {
      setPeriodFilter("Semua");
      setCategoryFilter("Semua");
      setSelectedId(initialEventId);
      onConsumeInitialEvent?.();
    }
  }, [initialEventId, onConsumeInitialEvent]);

  const railRef = useRef<HTMLDivElement | null>(null);

  const filteredEvents = useMemo(() => {
    return HISTORICAL_TIMELINE_EVENTS.filter((event) => {
      const matchPeriod =
        periodFilter === "Semua" ? true : event.period === periodFilter;
      const matchCategory =
        categoryFilter === "Semua" ? true : event.category === categoryFilter;
      return matchPeriod && matchCategory;
    });
  }, [periodFilter, categoryFilter]);

  const activeEvent: TimelineEventItem | undefined = useMemo(() => {
    const found = filteredEvents.find((e) => e.id === selectedId);
    return found ?? filteredEvents[0];
  }, [filteredEvents, selectedId]);

  const activeIndex = activeEvent
    ? filteredEvents.findIndex((e) => e.id === activeEvent.id)
    : -1;

  const scrollRail = (direction: "left" | "right") => {
    if (!railRef.current) return;
    const offset = direction === "left" ? -380 : 380;
    railRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  const handleSelectEvent = (id: string) => {
    const target = HISTORICAL_TIMELINE_EVENTS.find((e) => e.id === id);
    if (!target) return;

    // Ensure the clicked related event is visible even if a filter currently hides it
    if (!filteredEvents.some((e) => e.id === id)) {
      setPeriodFilter("Semua");
      setCategoryFilter("Semua");
    }
    setSelectedId(id);
  };

  const stepActive = (delta: -1 | 1) => {
    if (activeIndex < 0) return;
    const nextIdx = activeIndex + delta;
    if (nextIdx >= 0 && nextIdx < filteredEvents.length) {
      setSelectedId(filteredEvents[nextIdx].id);
    }
  };

  const relatedProphets = activeEvent
    ? PROPHETS_DATA.filter((p) => activeEvent.relatedProphetIds.includes(p.id))
    : [];

  const relatedChapters = activeEvent
    ? SIRAH_CHAPTERS.filter((c) => activeEvent.relatedSirahIds.includes(c.id))
    : [];

  const relatedTimelineItems = activeEvent
    ? activeEvent.relatedEventIds
        .map((id) => HISTORICAL_TIMELINE_EVENTS.find((e) => e.id === id))
        .filter((e): e is TimelineEventItem => Boolean(e))
    : [];

  return (
    <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 sm:py-14 gallery-reveal">
      {/* Header */}
      <div className="max-w-3xl mb-10">
        <p className="text-xs tracking-[0.14em] uppercase text-[#9C7B3C] font-semibold mb-3">
          Historical Timeline · Interaktif Dua Pilar
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#101C2B] mb-4">
          Linimasa Sejarah Kenabian & Sirah
        </h1>
        <p className="text-[15.5px] leading-[1.72] text-[#4A5563]">
          Kronologi interaktif dari awal kisah para nabi hingga warisan ajaran
          Rasulullah ﷺ. Setiap peristiwa menampilkan keterangan tingkat kepastian
          kronologis secara jujur tanpa mengarang tanggal yang tidak memiliki
          dasar sejarah.
        </p>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-[#FFFFFF] border border-[#DDD3BE] p-5 mb-10 museum-card-shadow space-y-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.1em] text-[#647080] font-medium mb-2">
            Filter Periode
          </p>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {TIMELINE_PERIODS.map((period) => {
              const active = periodFilter === period;
              return (
                <button
                  key={period}
                  type="button"
                  onClick={() => setPeriodFilter(period)}
                  className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? "bg-[#063D35] text-[#F5F0E6]"
                      : "bg-[#F5F0E6] text-[#4A5563] hover:text-[#101C2B]"
                  }`}
                >
                  {period}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-3 border-t border-[#ECE5D6] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.1em] text-[#647080] font-medium mb-2">
              Filter Kategori Peristiwa
            </p>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {TIMELINE_CATEGORIES.map((category) => {
                const active = categoryFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setCategoryFilter(category)}
                    className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? "bg-[#101C2B] text-[#F5F0E6]"
                        : "text-[#4A5563] border border-[#DDD3BE] hover:border-[#063D35]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs font-mono tabular-nums text-[#647080] shrink-0">
            {filteredEvents.length} peristiwa
          </p>
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="py-16 text-center bg-[#FFFFFF] border border-[#DDD3BE]">
          <p className="font-serif text-2xl text-[#101C2B] mb-2">
            Tidak ada peristiwa pada kombinasi filter ini
          </p>
          <button
            type="button"
            onClick={() => {
              setPeriodFilter("Semua");
              setCategoryFilter("Semua");
            }}
            className="text-xs font-semibold text-[#063D35] underline mt-2 cursor-pointer"
          >
            Tampilkan seluruh linimasa
          </button>
        </div>
      ) : (
        <>
          {/* DESKTOP HORIZONTAL TIMELINE */}
          <div className="hidden lg:block mb-10">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-[#647080]">
                Geser atau pilih titik peristiwa pada jalur horizontal untuk membuka detail.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollRail("left")}
                  aria-label="Geser linimasa ke kiri"
                  className="inline-flex items-center justify-center w-9 h-9 border border-[#DDD3BE] bg-[#FFFFFF] text-[#101C2B] hover:border-[#063D35] hover:text-[#063D35] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail("right")}
                  aria-label="Geser linimasa ke kanan"
                  className="inline-flex items-center justify-center w-9 h-9 border border-[#DDD3BE] bg-[#FFFFFF] text-[#101C2B] hover:border-[#063D35] hover:text-[#063D35] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={railRef}
              className="relative overflow-x-auto pb-6 pt-4 bg-[#FFFFFF] border border-[#DDD3BE] museum-card-shadow px-6"
            >
              <div className="relative flex items-start gap-5 min-w-max py-4">
                {/* Continuous horizontal Antique Gold axis line */}
                <div
                  aria-hidden="true"
                  className="absolute left-4 right-4 top-[54px] h-[1.5px] bg-[#C5A15A]/55"
                />

                {filteredEvents.map((ev) => {
                  const isActive = activeEvent?.id === ev.id;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => setSelectedId(ev.id)}
                      className="relative w-[210px] shrink-0 text-left group cursor-pointer flex flex-col"
                    >
                      <span className="font-mono tabular-nums text-[11px] text-[#9C7B3C] truncate mb-4 h-4">
                        {ev.dateLabel}
                      </span>

                      <span className="relative z-10 flex items-center mb-4">
                        <span
                          className={`w-4 h-4 rounded-full border-2 transition-transform ${
                            isActive
                              ? "bg-[#063D35] border-[#C5A15A] scale-125"
                              : "bg-[#FFFFFF] border-[#9C7B3C] group-hover:bg-[#C5A15A]"
                          }`}
                        />
                      </span>

                      <div
                        className={`p-3.5 border transition-colors min-h-[108px] ${
                          isActive
                            ? "bg-[#063D35] border-[#063D35] text-[#F5F0E6]"
                            : "bg-[#F5F0E6]/60 border-[#DDD3BE] text-[#101C2B] group-hover:border-[#063D35]"
                        }`}
                      >
                        <p
                          className={`text-[10px] uppercase tracking-[0.06em] mb-1 ${
                            isActive ? "text-[#C5A15A]" : "text-[#647080]"
                          }`}
                        >
                          {ev.period}
                        </p>
                        <h3 className="font-serif text-[16px] leading-snug font-medium line-clamp-2">
                          {ev.title}
                        </h3>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* SELECTED EVENT DETAIL PANEL (Desktop & Tablet Focus Card) */}
          {activeEvent && (
            <article className="hidden lg:block bg-[#FFFFFF] border border-[#DDD3BE] museum-card-shadow p-8 mb-10 gallery-reveal">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#ECE5D6] mb-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  <span className="font-mono tabular-nums text-[#9C7B3C] font-semibold">
                    Peristiwa {String(activeEvent.order).padStart(2, "0")}
                  </span>
                  <span aria-hidden="true" className="text-[#B8B0A0]">·</span>
                  <span className="text-[#063D35] font-medium">{activeEvent.period}</span>
                  <span aria-hidden="true" className="text-[#B8B0A0]">·</span>
                  <span className="text-[#647080]">{activeEvent.category}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activeIndex <= 0}
                    onClick={() => stepActive(-1)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs border border-[#DDD3BE] text-[#101C2B] hover:border-[#063D35] disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    disabled={activeIndex >= filteredEvents.length - 1}
                    onClick={() => stepActive(1)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs border border-[#DDD3BE] text-[#101C2B] hover:border-[#063D35] disabled:opacity-40 cursor-pointer"
                  >
                    Berikutnya
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-10">
                <div className="col-span-7 space-y-5">
                  <div>
                    <p className="font-mono tabular-nums text-xs text-[#9C7B3C] mb-1.5">
                      {activeEvent.dateLabel}
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#101C2B]">
                      {activeEvent.title}
                    </h2>
                  </div>

                  <p className="text-[15.5px] leading-[1.8] text-[#1E2A3A] max-w-[64ch]">
                    {activeEvent.summary}
                  </p>

                  <div className="bg-[#ECE5D6]/65 border border-[#DDD3BE] p-4 space-y-1">
                    <p className="text-xs font-semibold text-[#9C7B3C]">
                      Tingkat Kepastian Kronologi: {activeEvent.certainty}
                    </p>
                    <p className="text-xs text-[#4A5563] leading-relaxed">
                      {activeEvent.certaintyNote}
                    </p>
                  </div>

                  <div className="pt-2 text-xs text-[#4A5563]">
                    <span className="font-semibold text-[#101C2B]">Referensi: </span>
                    <span>{activeEvent.reference}</span>
                  </div>
                </div>

                <div className="col-span-5 space-y-6 border-l border-[#ECE5D6] pl-8">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.08em] text-[#9C7B3C] font-semibold mb-1.5">
                      Lokasi Bersejarah
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm text-[#101C2B]">{activeEvent.location}</p>
                      {activeEvent.locationId && (
                        <button
                          type="button"
                          onClick={() => onJumpToMap(activeEvent.locationId!)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#063D35] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <MapPin className="w-3.5 h-3.5" />
                          Peta
                        </button>
                      )}
                    </div>
                  </div>

                  {relatedChapters.length > 0 && (
                    <div className="pt-4 border-t border-[#ECE5D6]">
                      <p className="text-[11px] uppercase tracking-[0.08em] text-[#063D35] font-semibold mb-2">
                        Bab Sirah Nabawiyyah Terkait
                      </p>
                      <div className="space-y-1.5">
                        {relatedChapters.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => onOpenSirah(c.id)}
                            className="w-full flex items-center justify-between gap-2 text-left text-xs font-medium text-[#101C2B] hover:text-[#063D35] py-1 cursor-pointer"
                          >
                            <span className="truncate">
                              Bab {String(c.chapterNumber).padStart(2, "0")}. {c.title}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#647080]" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {relatedProphets.length > 0 && (
                    <div className="pt-4 border-t border-[#ECE5D6]">
                      <p className="text-[11px] uppercase tracking-[0.08em] text-[#9C7B3C] font-semibold mb-2">
                        Materi 25 Rasul Terkait
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                        {relatedProphets.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => onOpenProphet(p.id)}
                            className="text-xs font-semibold text-[#063D35] hover:underline cursor-pointer"
                          >
                            {p.order}. {p.name.replace("Nabi ", "")}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {relatedTimelineItems.length > 0 && (
                    <div className="pt-4 border-t border-[#ECE5D6]">
                      <p className="text-[11px] uppercase tracking-[0.08em] text-[#647080] font-semibold mb-2">
                        Peristiwa Terkait di Linimasa
                      </p>
                      <div className="space-y-1.5">
                        {relatedTimelineItems.map((rel) => (
                          <button
                            key={rel.id}
                            type="button"
                            onClick={() => handleSelectEvent(rel.id)}
                            className="block text-left text-xs text-[#4A5563] hover:text-[#063D35] cursor-pointer"
                          >
                            <span className="font-mono text-[#9C7B3C] mr-1.5">
                              {rel.dateLabel}
                            </span>
                            {rel.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          )}

          {/* MOBILE & TABLET VERTICAL TIMELINE */}
          <div className="lg:hidden relative pl-6 space-y-6">
            {/* Vertical Antique Gold timeline spine */}
            <div
              aria-hidden="true"
              className="absolute left-[7px] top-2 bottom-2 w-[1.5px] bg-[#C5A15A]/55"
            />

            {filteredEvents.map((ev) => {
              const isOpen = activeEvent?.id === ev.id;
              const propsList = PROPHETS_DATA.filter((p) =>
                ev.relatedProphetIds.includes(p.id)
              );
              const sirahList = SIRAH_CHAPTERS.filter((c) =>
                ev.relatedSirahIds.includes(c.id)
              );
              const relList = ev.relatedEventIds
                .map((id) => HISTORICAL_TIMELINE_EVENTS.find((x) => x.id === id))
                .filter((x): x is TimelineEventItem => Boolean(x));

              return (
                <div key={ev.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-5 w-3.5 h-3.5 rounded-full border-2 ${
                      isOpen
                        ? "bg-[#063D35] border-[#C5A15A]"
                        : "bg-[#FFFFFF] border-[#9C7B3C]"
                    }`}
                  />

                  <div className="bg-[#FFFFFF] border border-[#DDD3BE] museum-card-shadow">
                    <button
                      type="button"
                      onClick={() => setSelectedId(ev.id)}
                      aria-expanded={isOpen}
                      className="w-full p-5 text-left cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-x-2 text-[11px] mb-1">
                        <span className="font-mono tabular-nums text-[#9C7B3C] font-medium">
                          {ev.dateLabel}
                        </span>
                        <span aria-hidden="true" className="text-[#B8B0A0]">·</span>
                        <span className="text-[#647080]">{ev.period}</span>
                      </div>
                      <h3 className="font-serif text-xl font-medium text-[#101C2B] mb-1">
                        {ev.title}
                      </h3>
                      <p className="text-xs text-[#647080]">
                        {ev.category} · {ev.certainty}
                      </p>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-3 border-t border-[#ECE5D6] space-y-4 text-sm">
                        <p className="text-[#1E2A3A] leading-relaxed">
                          {ev.summary}
                        </p>

                        <div className="bg-[#ECE5D6]/65 p-3 text-xs text-[#4A5563]">
                          <strong className="text-[#9C7B3C] block mb-0.5">
                            Kepastian Kronologi: {ev.certainty}
                          </strong>
                          {ev.certaintyNote}
                        </div>

                        <div className="text-xs text-[#4A5563]">
                          <strong className="text-[#101C2B]">Lokasi:</strong>{" "}
                          {ev.location}
                          {ev.locationId && (
                            <button
                              type="button"
                              onClick={() => onJumpToMap(ev.locationId!)}
                              className="ml-2 text-[#063D35] font-semibold underline cursor-pointer"
                            >
                              Buka di peta
                            </button>
                          )}
                        </div>

                        <div className="text-xs text-[#4A5563]">
                          <strong className="text-[#101C2B]">Referensi:</strong>{" "}
                          {ev.reference}
                        </div>

                        {sirahList.length > 0 && (
                          <div className="pt-2 border-t border-[#ECE5D6]">
                            <p className="text-[11px] font-semibold text-[#063D35] mb-1">
                              Bab Sirah Terkait
                            </p>
                            <div className="flex flex-col gap-1">
                              {sirahList.map((c) => (
                                <button
                                  key={c.id}
                                  type="button"
                                  onClick={() => onOpenSirah(c.id)}
                                  className="text-left text-xs text-[#063D35] underline cursor-pointer"
                                >
                                  Bab {String(c.chapterNumber).padStart(2, "0")}. {c.title}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {propsList.length > 0 && (
                          <div className="pt-2 border-t border-[#ECE5D6]">
                            <p className="text-[11px] font-semibold text-[#9C7B3C] mb-1">
                              25 Rasul Terkait
                            </p>
                            <div className="flex flex-wrap gap-3">
                              {propsList.map((p) => (
                                <button
                                  key={p.id}
                                  type="button"
                                  onClick={() => onOpenProphet(p.id)}
                                  className="text-xs text-[#063D35] underline cursor-pointer"
                                >
                                  {p.name.replace("Nabi ", "")}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {relList.length > 0 && (
                          <div className="pt-2 border-t border-[#ECE5D6]">
                            <p className="text-[11px] font-semibold text-[#647080] mb-1">
                              Peristiwa Terkait
                            </p>
                            <div className="flex flex-col gap-1">
                              {relList.map((r) => (
                                <button
                                  key={r.id}
                                  type="button"
                                  onClick={() => handleSelectEvent(r.id)}
                                  className="text-left text-xs text-[#4A5563] hover:text-[#063D35] cursor-pointer"
                                >
                                  {r.dateLabel} — {r.title}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
