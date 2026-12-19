import React, { useMemo, useRef, useState } from "react";
import { geoGraticule, geoMercator, geoPath } from "d3-geo";
import { feature, mesh } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldDataRaw from "world-atlas/countries-50m.json";
import {
  ArrowRight,
  Compass,
  Crosshair,
  Layers,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { MAP_LOCATIONS, MAP_PERIODS } from "../data/locations";
import { HISTORICAL_TIMELINE_EVENTS } from "../data/timeline";
import { PROPHETS_DATA } from "../data/prophets";
import { SIRAH_CHAPTERS } from "../data/sirah";
import type { MapLocation, MapPeriod } from "../data/types";

interface MapViewProps {
  selectedLocationId: string;
  onSelectLocation: (id: string) => void;
  onOpenProphet: (id: string) => void;
  onOpenSirah: (id: string) => void;
  onOpenTimelineEvent: (eventId: string) => void;
}

const SVG_WIDTH = 960;
const SVG_HEIGHT = 600;
const MIN_ZOOM = 1;
const MAX_ZOOM = 6;

const DEFAULT_VIEW = {
  scale: 1,
  tx: 0,
  ty: 0,
};

function formatCoord(value: number, posLabel: string, negLabel: string): string {
  const abs = Math.abs(value).toFixed(4);
  return `${abs}° ${value >= 0 ? posLabel : negLabel}`;
}

const LOCATION_KEYWORDS: Record<string, string[]> = {
  makkah: ["makkah", "hira", "shafa", "syi'b", "aqabah", "arafah", "mina"],
  madinah: ["madinah", "uhud", "nabawi", "tsur"],
  badar: ["badar"],
  hudaibiyah: ["hudaibiyah"],
  thaif: ["thaif"],
  habasyah: ["habasyah", "aksum"],
  "al-quds": ["al-quds", "baitul maqdis", "masjidil aqsa"],
  sinai: ["sinai"],
  mesir: ["mesir"],
  mesopotamia: ["mesopotamia", "babilonia"],
  niniveh: ["niniveh", "ninawa"],
  syam: ["syam"],
  madyan: ["madyan"],
  "al-hijr": ["al-hijr"],
  "arab-selatan": ["al-ahqaf"],
};

function getRelatedEvents(loc: MapLocation) {
  const keywords = LOCATION_KEYWORDS[loc.id] || [];
  return HISTORICAL_TIMELINE_EVENTS.filter((ev) => {
    if (ev.locationId === loc.id) return true;
    const locLower = ev.location.toLowerCase();
    return keywords.some((kw) => locLower.includes(kw));
  });
}

function clampTransform(scale: number, tx: number, ty: number) {
  const s = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, scale));
  const minTx = SVG_WIDTH - SVG_WIDTH * s;
  const minTy = SVG_HEIGHT - SVG_HEIGHT * s;
  return {
    scale: s,
    tx: Math.min(0, Math.max(minTx, tx)),
    ty: Math.min(0, Math.max(minTy, ty)),
  };
}

export function MapView({
  selectedLocationId,
  onSelectLocation,
  onOpenProphet,
  onOpenSirah,
  onOpenTimelineEvent,
}: MapViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [periodFilter, setPeriodFilter] = useState<"Semua" | MapPeriod>("Semua");
  const [showModernBorders, setShowModernBorders] = useState(true);
  const [showClassicLabels, setShowClassicLabels] = useState(true);
  const [showSchematicPaths, setShowSchematicPaths] = useState(false);

  const [view, setView] = useState(DEFAULT_VIEW);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    origTx: number;
    origTy: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    origTx: 0,
    origTy: 0,
    moved: false,
  });

  const svgRef = useRef<SVGSVGElement | null>(null);
  const detailPanelRef = useRef<HTMLElement | null>(null);

  // Build real-world Mercator projection fitted cleanly to historic region
  const { landPath, bordersPath, graticulePath, projection } = useMemo(() => {
    const topology = worldDataRaw as unknown as Topology<{
      countries: GeometryCollection;
      land: GeometryCollection;
    }>;

    // Fit tightly around NE Africa, Levant, Mesopotamia, Arabian Peninsula, Aksum
    const fitFeature = {
      type: "Feature" as const,
      properties: {},
      geometry: {
        type: "MultiPoint" as const,
        coordinates: [
          [24.0, 9.5], // Southwest (Sudan/Ethiopia)
          [58.5, 39.5], // Northeast (Eastern Iraq / Western Iran / Anatolia)
        ],
      },
    };

    const proj = geoMercator().fitExtent(
      [
        [18, 18],
        [SVG_WIDTH - 18, SVG_HEIGHT - 18],
      ],
      fitFeature
    );

    const pathGen = geoPath(proj);
    const landGeo = feature(topology, topology.objects.land);
    const borderGeo = mesh(
      topology,
      topology.objects.countries,
      (a, b) => a !== b
    );
    const grat = geoGraticule().step([5, 5]).extent([
      [15, 0],
      [70, 48],
    ]);

    return {
      landPath: pathGen(landGeo) || "",
      bordersPath: pathGen(borderGeo) || "",
      graticulePath: pathGen(grat()) || "",
      projection: proj,
    };
  }, []);

  // Pre-project verified WGS84 coordinates for every location
  const projectedLocations = useMemo(() => {
    return MAP_LOCATIONS.map((loc) => {
      const coords = projection([loc.lng, loc.lat]) ?? [SVG_WIDTH / 2, SVG_HEIGHT / 2];
      return {
        ...loc,
        px: coords[0],
        py: coords[1],
      };
    });
  }, [projection]);

  // Filter locations by search query and historical period
  const filteredLocations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projectedLocations.filter((loc) => {
      const matchesPeriod =
        periodFilter === "Semua" ? true : loc.periods.includes(periodFilter);
      if (!matchesPeriod) return false;
      if (!q) return true;
      const haystack = [
        loc.name,
        loc.ancientName || "",
        loc.regionLabel,
        loc.historicalRegion,
        loc.modernAdmin,
        loc.description,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projectedLocations, periodFilter, searchQuery]);

  const activeLocation = useMemo(() => {
    const direct = projectedLocations.find((l) => l.id === selectedLocationId);
    if (direct) return direct;
    return filteredLocations[0] || projectedLocations[0];
  }, [projectedLocations, filteredLocations, selectedLocationId]);

  const isActiveFilteredOut =
    filteredLocations.length > 0 &&
    !filteredLocations.some((l) => l.id === activeLocation.id);

  const relatedEvents = useMemo(
    () => getRelatedEvents(activeLocation),
    [activeLocation]
  );

  const relatedProphets = useMemo(
    () =>
      PROPHETS_DATA.filter((p) =>
        activeLocation.relatedProphetIds.includes(p.id)
      ),
    [activeLocation]
  );

  const relatedSirah = useMemo(
    () =>
      SIRAH_CHAPTERS.filter((c) =>
        activeLocation.relatedSirahIds.includes(c.id)
      ),
    [activeLocation]
  );

  // Classic regional labels projected to real coordinates
  const classicLabels = useMemo(
    () =>
      [
        { text: "LAUT MEDITERANIA", lng: 28.8, lat: 34.4, size: 10.5, isSea: true },
        { text: "LAUT MERAH", lng: 38.6, lat: 20.1, size: 10, isSea: true, rotate: 62 },
        { text: "TELUK PERSIA", lng: 51.3, lat: 26.8, size: 9, isSea: true },
        { text: "LAUT ARAB", lng: 55.2, lat: 14.5, size: 10, isSea: true },
        { text: "Jazirah Arab", lng: 45.2, lat: 23.0, size: 17, isSea: false },
        { text: "Lembah Nil", lng: 29.8, lat: 25.0, size: 14, isSea: false },
        { text: "Mesopotamia", lng: 45.3, lat: 34.5, size: 13.5, isSea: false },
        { text: "Bilad asy-Syam", lng: 38.0, lat: 34.3, size: 12.5, isSea: false },
        { text: "Habasyah", lng: 38.5, lat: 11.4, size: 13, isSea: false },
      ].map((lbl) => {
        const pt = projection([lbl.lng, lbl.lat]) ?? [0, 0];
        return { ...lbl, x: pt[0], y: pt[1] };
      }),
    [projection]
  );

  // Optional strictly attested general directional arcs (OFF by default)
  const schematicArcs = useMemo(() => {
    const byId = new Map(projectedLocations.map((l) => [l.id, l]));
    const makkah = byId.get("makkah");
    const madinah = byId.get("madinah");
    const habasyah = byId.get("habasyah");
    const arcs: Array<{ id: string; d: string; label: string }> = [];

    if (makkah && madinah) {
      const mx = (makkah.px + madinah.px) / 2 - 14;
      const my = (makkah.py + madinah.py) / 2;
      arcs.push({
        id: "hijrah",
        d: `M ${makkah.px} ${makkah.py} Q ${mx} ${my} ${madinah.px} ${madinah.py}`,
        label: "Arah umum Hijrah (622 M)",
      });
    }
    if (makkah && habasyah) {
      const mx = (makkah.px + habasyah.px) / 2 - 22;
      const my = (makkah.py + habasyah.py) / 2 - 10;
      arcs.push({
        id: "habasyah",
        d: `M ${makkah.px} ${makkah.py} Q ${mx} ${my} ${habasyah.px} ${habasyah.py}`,
        label: "Arah umum suaka ke Habasyah (±615 M)",
      });
    }
    return arcs;
  }, [projectedLocations]);

  const zoomAtCenter = (factor: number) => {
    setView((prev) => {
      const nextScale = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, prev.scale * factor));
      const ratio = nextScale / prev.scale;
      const cx = SVG_WIDTH / 2;
      const cy = SVG_HEIGHT / 2;
      const nextTx = cx - (cx - prev.tx) * ratio;
      const nextTy = cy - (cy - prev.ty) * ratio;
      return clampTransform(nextScale, nextTx, nextTy);
    });
  };

  const focusLocationOnMap = (loc: { px: number; py: number }, targetScale = 2.8) => {
    const s = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, targetScale));
    const tx = SVG_WIDTH / 2 - loc.px * s;
    const ty = SVG_HEIGHT / 2 - loc.py * s;
    setView(clampTransform(s, tx, ty));
  };

  const handleResetView = () => {
    setView(DEFAULT_VIEW);
  };

  const handleSelectPin = (loc: (typeof projectedLocations)[number], scrollMobile = false) => {
    onSelectLocation(loc.id);
    if (scrollMobile && typeof window !== "undefined" && window.innerWidth < 1024) {
      setTimeout(() => {
        detailPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (view.scale <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origTx: view.tx,
      origTy: view.ty,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dxSvg = ((e.clientX - drag.startX) / rect.width) * SVG_WIDTH;
    const dySvg = ((e.clientY - drag.startY) / rect.height) * SVG_HEIGHT;
    if (Math.abs(dxSvg) > 3 || Math.abs(dySvg) > 3) {
      drag.moved = true;
    }

    setView((prev) => clampTransform(prev.scale, drag.origTx + dxSvg, drag.origTy + dySvg));
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    const drag = dragStateRef.current;
    if (drag.pointerId === e.pointerId) {
      drag.active = false;
      drag.pointerId = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setPeriodFilter("Semua");
  };

  const isRegionMarker = (precision: MapLocation["coordinatePrecision"]) =>
    precision === "Titik rujukan kawasan luas" ||
    precision === "Titik pasti masih diperdebatkan";

  const markerScale = Math.max(0.45, 1 / Math.sqrt(view.scale));

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-8 sm:py-14 gallery-reveal">
      {/* Editorial Header */}
      <div className="max-w-3xl mb-8 sm:mb-10">
        <p className="text-xs tracking-[0.14em] uppercase text-[#9C7B3C] font-semibold mb-3">
          Historical Map · Proyeksi Geografis Terverifikasi (WGS84)
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#101C2B] mb-4">
          Peta Geografi Kenabian & Sirah
        </h1>
        <p className="text-[15px] sm:text-[15.5px] leading-[1.72] text-[#4A5563]">
          Atlas interaktif berproyeksi Mercator menggunakan garis pantai dunia
          nyata dan koordinat WGS84 yang dapat diverifikasi. Penanda lokasi
          sejarah dipisahkan secara visual dari garis batas administratif modern
          agar pengunjung dapat memahami konteks geografi masa lalu secara
          proporsional.
        </p>
      </div>

      {/* Search & Period Filter Bar */}
      <div className="bg-[#FFFFFF] border border-[#DDD3BE] p-4 sm:p-5 mb-6 museum-card-shadow space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-[#647080] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari lokasi, nama klasik, kawasan, atau negara modern..."
              aria-label="Cari lokasi bersejarah"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#F5F0E6]/60 border border-[#DDD3BE] text-[#101C2B] placeholder:text-[#647080] focus:outline-none focus:border-[#063D35] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#647080] hover:text-[#101C2B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-6 flex flex-wrap items-center md:justify-end gap-2 text-xs text-[#4A5563]">
            <span className="font-mono tabular-nums text-[#063D35] font-medium">
              {filteredLocations.length} / {MAP_LOCATIONS.length} lokasi
            </span>
            {(searchQuery || periodFilter !== "Semua") && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-2.5 py-1 border border-[#DDD3BE] text-[#101C2B] hover:border-[#063D35] hover:text-[#063D35] transition-colors cursor-pointer"
              >
                Reset filter
              </button>
            )}
          </div>
        </div>

        {/* Period Filter */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#ECE5D6]">
          <span className="text-[11px] uppercase tracking-[0.12em] text-[#647080] font-semibold mr-1">
            Periode:
          </span>
          {MAP_PERIODS.map((period) => {
            const active = periodFilter === period;
            return (
              <button
                key={period}
                type="button"
                onClick={() => setPeriodFilter(period)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                  active
                    ? "bg-[#063D35] border-[#063D35] text-[#F5F0E6]"
                    : "bg-[#F5F0E6]/70 border-[#DDD3BE] text-[#4A5563] hover:text-[#101C2B] hover:border-[#063D35]"
                }`}
              >
                {period}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Interactive Cartography + Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Interactive Map Card */}
        <div className="lg:col-span-8 bg-[#ECE5D6] border border-[#DDD3BE] p-3 sm:p-4 museum-card-shadow">
          {/* Layer Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-[#D6CEBE]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-[#4A5563] font-semibold mr-1">
                <Layers className="w-3.5 h-3.5 text-[#063D35]" />
                Lapisan:
              </span>
              <button
                type="button"
                onClick={() => setShowModernBorders((v) => !v)}
                aria-pressed={showModernBorders}
                className={`px-2.5 py-1.5 text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                  showModernBorders
                    ? "bg-[#101C2B] border-[#101C2B] text-[#F5F0E6]"
                    : "bg-[#FFFFFF] border-[#DDD3BE] text-[#4A5563] hover:text-[#101C2B]"
                }`}
              >
                Batas Modern
              </button>
              <button
                type="button"
                onClick={() => setShowClassicLabels((v) => !v)}
                aria-pressed={showClassicLabels}
                className={`px-2.5 py-1.5 text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                  showClassicLabels
                    ? "bg-[#063D35] border-[#063D35] text-[#F5F0E6]"
                    : "bg-[#FFFFFF] border-[#DDD3BE] text-[#4A5563] hover:text-[#101C2B]"
                }`}
              >
                Nama Kawasan Klasik
              </button>
              <button
                type="button"
                onClick={() => setShowSchematicPaths((v) => !v)}
                aria-pressed={showSchematicPaths}
                className={`px-2.5 py-1.5 text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                  showSchematicPaths
                    ? "bg-[#9C7B3C] border-[#9C7B3C] text-[#FFFFFF]"
                    : "bg-[#FFFFFF] border-[#DDD3BE] text-[#4A5563] hover:text-[#101C2B]"
                }`}
              >
                Arah Umum (Skematis)
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => zoomAtCenter(1.4)}
                disabled={view.scale >= MAX_ZOOM}
                aria-label="Perbesar peta"
                className="w-9 h-9 inline-flex items-center justify-center bg-[#FFFFFF] border border-[#DDD3BE] text-[#101C2B] hover:border-[#063D35] disabled:opacity-40 cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => zoomAtCenter(1 / 1.4)}
                disabled={view.scale <= MIN_ZOOM}
                aria-label="Perkecil peta"
                className="w-9 h-9 inline-flex items-center justify-center bg-[#FFFFFF] border border-[#DDD3BE] text-[#101C2B] hover:border-[#063D35] disabled:opacity-40 cursor-pointer transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => focusLocationOnMap(activeLocation, Math.max(view.scale, 2.8))}
                title="Pusatkan ke lokasi aktif"
                aria-label="Pusatkan ke lokasi aktif"
                className="w-9 h-9 inline-flex items-center justify-center bg-[#FFFFFF] border border-[#DDD3BE] text-[#063D35] hover:border-[#063D35] cursor-pointer transition-colors"
              >
                <Crosshair className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleResetView}
                title="Reset tampilan peta"
                aria-label="Reset tampilan peta"
                className="w-9 h-9 inline-flex items-center justify-center bg-[#FFFFFF] border border-[#DDD3BE] text-[#4A5563] hover:border-[#063D35] hover:text-[#101C2B] cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* SVG Cartographic Viewport */}
          <div className="relative bg-[#DCE4E6] border border-[#C8C0AE] overflow-hidden select-none">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
              role="img"
              aria-label="Peta interaktif bersejarah dengan proyeksi geografis dunia nyata Jazirah Arab, Syam, Mesir, Mesopotamia, dan Habasyah"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`w-full h-auto block touch-pan-y ${
                view.scale > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-default"
              }`}
            >
              <g transform={`translate(${view.tx} ${view.ty}) scale(${view.scale})`}>
                {/* Real-world geographic graticule (every 5°) */}
                <path
                  d={graticulePath}
                  fill="none"
                  stroke="#BCC8CC"
                  strokeWidth={0.6 * markerScale}
                  strokeDasharray={`${3 * markerScale} ${4 * markerScale}`}
                />

                {/* Real-world landmasses (Natural Earth 50m) */}
                <path
                  d={landPath}
                  fill="#F5F0E6"
                  stroke="#A89F8D"
                  strokeWidth={0.9 * markerScale}
                />

                {/* Optional Modern Administrative Borders (distinct dashed slate line) */}
                {showModernBorders && (
                  <path
                    d={bordersPath}
                    fill="none"
                    stroke="#647080"
                    strokeWidth={0.75 * markerScale}
                    strokeDasharray={`${4 * markerScale} ${3 * markerScale}`}
                    strokeOpacity={0.65}
                  />
                )}

                {/* Optional Classic Region & Sea Labels */}
                {showClassicLabels &&
                  classicLabels.map((lbl) => (
                    <text
                      key={lbl.text}
                      x={lbl.x}
                      y={lbl.y}
                      transform={
                        lbl.rotate
                          ? `rotate(${lbl.rotate} ${lbl.x} ${lbl.y})`
                          : undefined
                      }
                      textAnchor="middle"
                      fill={lbl.isSea ? "#5B707B" : "#8F846E"}
                      fontSize={(lbl.size || 11) * markerScale}
                      fontFamily={
                        lbl.isSea
                          ? "Inter, sans-serif"
                          : "Playfair Display, serif"
                      }
                      fontStyle={lbl.isSea ? "normal" : "italic"}
                      letterSpacing={lbl.isSea ? 1.5 * markerScale : 0.3 * markerScale}
                      opacity={lbl.isSea ? 0.8 : 0.72}
                      pointerEvents="none"
                    >
                      {lbl.text}
                    </text>
                  ))}

                {/* Optional Strictly Attested General Directional Arcs (OFF by default) */}
                {showSchematicPaths &&
                  schematicArcs.map((arc) => (
                    <path
                      key={arc.id}
                      d={arc.d}
                      fill="none"
                      stroke="#9C7B3C"
                      strokeWidth={1.6 * markerScale}
                      strokeDasharray={`${5 * markerScale} ${4 * markerScale}`}
                      strokeOpacity={0.85}
                      pointerEvents="none"
                    >
                      <title>{arc.label}</title>
                    </path>
                  ))}

                {/* Filtered & All Historical Location Markers */}
                {projectedLocations.map((loc) => {
                  const isMatched = filteredLocations.some((f) => f.id === loc.id);
                  const isSelected = loc.id === activeLocation.id;
                  const regionMarker = isRegionMarker(loc.coordinatePrecision);

                  // Adjust label side to avoid collision around Makkah/Madinah/Sinai/Madyan
                  let dx = 10 * markerScale;
                  let dy = 4 * markerScale;
                  let anchor: "start" | "end" = "start";
                  if (loc.id === "hudaibiyah" || loc.id === "badar" || loc.id === "mesir" || loc.id === "madyan") {
                    dx = -10 * markerScale;
                    anchor = "end";
                  }
                  if (loc.id === "thaif") {
                    dx = 9 * markerScale;
                    dy = 12 * markerScale;
                  }
                  if (loc.id === "sinai") {
                    dx = -9 * markerScale;
                    dy = 14 * markerScale;
                    anchor = "end";
                  }
                  if (loc.id === "al-quds") {
                    dx = -10 * markerScale;
                    dy = 3 * markerScale;
                    anchor = "end";
                  }

                  const shortLabel = loc.name
                    .split(" (")[0]
                    .replace(" al-Mukarramah", "")
                    .replace(" al-Munawwarah", "");

                  return (
                    <g
                      key={loc.id}
                      opacity={isMatched || isSelected ? 1 : 0.22}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!dragStateRef.current.moved) {
                          handleSelectPin(loc, true);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleSelectPin(loc, true);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Pilih lokasi bersejarah ${loc.name}`}
                      className="cursor-pointer outline-none"
                    >
                      {/* Accessible larger hit area for mobile/touch */}
                      <circle
                        cx={loc.px}
                        cy={loc.py}
                        r={16 * markerScale}
                        fill="transparent"
                      />

                      {/* Active selection halo */}
                      {isSelected && (
                        <circle
                          cx={loc.px}
                          cy={loc.py}
                          r={14 * markerScale}
                          fill="#063D35"
                          fillOpacity={0.18}
                        />
                      )}

                      {/* Broad region ring distinction */}
                      {regionMarker && (
                        <circle
                          cx={loc.px}
                          cy={loc.py}
                          r={(isSelected ? 10 : 8.5) * markerScale}
                          fill="none"
                          stroke={isSelected ? "#063D35" : "#9C7B3C"}
                          strokeWidth={1.3 * markerScale}
                          strokeDasharray={`${2.5 * markerScale} ${2 * markerScale}`}
                        />
                      )}

                      {/* Core marker */}
                      <circle
                        cx={loc.px}
                        cy={loc.py}
                        r={(isSelected ? 6.5 : 4.8) * markerScale}
                        fill={isSelected ? "#063D35" : "#C5A15A"}
                        stroke="#FFFFFF"
                        strokeWidth={1.8 * markerScale}
                      />

                      {/* Label */}
                      <text
                        x={loc.px + dx}
                        y={loc.py + dy}
                        textAnchor={anchor}
                        fill={isSelected ? "#063D35" : "#101C2B"}
                        fontSize={(isSelected ? 11.8 : 10.2) * markerScale}
                        fontWeight={isSelected ? "700" : "500"}
                        fontFamily="Inter, sans-serif"
                        stroke="#F5F0E6"
                        strokeWidth={2.6 * markerScale}
                        paintOrder="stroke"
                        pointerEvents="none"
                      >
                        {shortLabel}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Subtle North Compass & Zoom Readout */}
            <div className="pointer-events-none absolute top-3 right-3 flex items-center gap-1.5 bg-[#FFFFFF]/90 border border-[#DDD3BE] px-2 py-1 text-[10px] font-mono tabular-nums text-[#101C2B]">
              <Compass className="w-3.5 h-3.5 text-[#063D35]" />
              <span>U</span>
              {view.scale > 1.05 && (
                <span className="border-l border-[#DDD3BE] pl-1.5 text-[#647080]">
                  {view.scale.toFixed(1)}×
                </span>
              )}
            </div>

            {view.scale > 1.05 && (
              <div className="pointer-events-none absolute bottom-2.5 left-2.5 bg-[#101C2B]/80 text-[#F5F0E6] px-2.5 py-1 text-[11px]">
                Geser peta untuk berpindah area
              </div>
            )}
          </div>

          {/* Cartographic Legend & Honesty Notice */}
          <div className="mt-3 pt-3 border-t border-[#D6CEBE] space-y-2 text-xs text-[#4A5563]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#C5A15A] border-2 border-[#FFFFFF] shadow-sm inline-block" />
                Situs / kota terverifikasi
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border border-dashed border-[#9C7B3C] inline-flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-[#C5A15A]" />
                </span>
                Titik rujukan kawasan luas / diperdebatkan
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-5 border-t border-dashed border-[#647080] inline-block" />
                Batas administratif modern (pembanding)
              </span>
              {showSchematicPaths && (
                <span className="inline-flex items-center gap-2 text-[#7B5D27]">
                  <span className="w-5 border-t-2 border-dashed border-[#9C7B3C] inline-block" />
                  Arah umum skematis (bukan rute GPS presisi)
                </span>
              )}
            </div>
            <p className="text-[11.5px] leading-relaxed text-[#5C6673]">
              Sumber garis pantai & batas negara modern: Natural Earth (50m).
              Batas negara modern ditampilkan terpisah hanya sebagai referensi
              kontemporer, bukan batas wilayah masa kenabian.
            </p>
          </div>
        </div>

        {/* Linked Location Detail Panel */}
        <aside
          ref={detailPanelRef}
          className="lg:col-span-4 bg-[#FFFFFF] border border-[#DDD3BE] p-5 sm:p-6 space-y-6 museum-card-shadow scroll-mt-24"
        >
          {isActiveFilteredOut && (
            <div className="bg-[#F5F0E6] border border-[#C5A15A]/60 p-3 text-xs text-[#4A5563]">
              Lokasi yang sedang dibuka berada di luar filter saat ini.{" "}
              <button
                type="button"
                onClick={handleResetFilters}
                className="underline font-medium text-[#063D35] cursor-pointer"
              >
                Tampilkan semua lokasi
              </button>
            </div>
          )}

          <div>
            <div className="flex items-center gap-1.5 text-xs text-[#9C7B3C] font-medium mb-2">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{activeLocation.regionLabel}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#101C2B] leading-tight">
              {activeLocation.name}
            </h2>
            {activeLocation.ancientName && (
              <p className="text-xs text-[#647080] italic mt-1">
                Nama klasik: {activeLocation.ancientName}
              </p>
            )}
            <p className="text-sm text-[#4A5563] leading-[1.72] mt-4">
              {activeLocation.description}
            </p>
            <div className="mt-4">
              <button
                type="button"
                onClick={() => focusLocationOnMap(activeLocation, 3.2)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#063D35] hover:text-[#9C7B3C] transition-colors cursor-pointer"
              >
                <Crosshair className="w-3.5 h-3.5" />
                Perbesar ke titik ini di peta
              </button>
            </div>
          </div>

          {/* Informasi Geografis: Historical vs Modern */}
          <div className="pt-5 border-t border-[#ECE5D6] space-y-3">
            <p className="text-xs tracking-[0.1em] uppercase text-[#063D35] font-semibold">
              Informasi Geografis
            </p>

            <dl className="space-y-3 text-xs leading-relaxed">
              <div className="bg-[#F5F0E6]/75 border border-[#E5DEC9] p-3">
                <dt className="text-[#9C7B3C] font-semibold mb-0.5">
                  Koordinat WGS84 ({activeLocation.coordinatePrecision})
                </dt>
                <dd className="font-mono tabular-nums text-[13px] text-[#101C2B] font-medium">
                  {formatCoord(activeLocation.lat, "LU", "LS")},{" "}
                  {formatCoord(activeLocation.lng, "BT", "BB")}
                </dd>
                <p className="text-[#4A5563] mt-1">
                  {activeLocation.coordinateNote}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="border-l-2 border-[#C5A15A] pl-3">
                  <dt className="text-[#647080] font-medium">
                    Konteks Wilayah Historis
                  </dt>
                  <dd className="text-[#101C2B]">
                    {activeLocation.historicalRegion}
                  </dd>
                </div>
                <div className="border-l-2 border-[#647080]/50 pl-3">
                  <dt className="text-[#647080] font-medium">
                    Batas Administratif Modern
                  </dt>
                  <dd className="text-[#101C2B]">
                    {activeLocation.modernAdmin}
                  </dd>
                </div>
              </div>

              <div>
                <dt className="text-[#647080] font-medium mb-0.5">
                  Bentang Alam & Letak
                </dt>
                <dd className="text-[#4A5563]">{activeLocation.geographyNote}</dd>
              </div>
            </dl>
          </div>

          {/* Related Historical Events (Linked to Timeline) */}
          <div className="pt-5 border-t border-[#ECE5D6]">
            <p className="text-xs tracking-[0.1em] uppercase text-[#9C7B3C] font-semibold mb-3">
              Peristiwa Sejarah Terkait ({relatedEvents.length})
            </p>
            {relatedEvents.length > 0 ? (
              <div className="space-y-2">
                {relatedEvents.map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => onOpenTimelineEvent(ev.id)}
                    className="w-full text-left py-2 border-b border-[#ECE5D6] last:border-b-0 group cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="block text-[11px] font-mono tabular-nums text-[#9C7B3C]">
                          {ev.dateLabel}
                        </span>
                        <span className="text-sm font-medium text-[#101C2B] group-hover:text-[#063D35] transition-colors">
                          {ev.title}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#647080] group-hover:text-[#063D35] mt-1 shrink-0" />
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#647080]">
                Belum ada penanda linimasa langsung untuk titik ini.
              </p>
            )}
          </div>

          {/* Related Sirah Chapters */}
          {relatedSirah.length > 0 && (
            <div className="pt-5 border-t border-[#ECE5D6]">
              <p className="text-xs tracking-[0.1em] uppercase text-[#063D35] font-semibold mb-3">
                Bab Sirah Nabawiyyah Terkait ({relatedSirah.length})
              </p>
              <div className="space-y-1.5">
                {relatedSirah.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onOpenSirah(c.id)}
                    className="w-full flex items-center justify-between gap-2 text-left py-1.5 text-sm text-[#101C2B] hover:text-[#063D35] border-b border-[#ECE5D6] last:border-b-0 transition-colors cursor-pointer"
                  >
                    <span className="truncate">
                      <span className="font-mono text-xs text-[#647080] mr-1.5">
                        {String(c.chapterNumber).padStart(2, "0")}.
                      </span>
                      {c.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#647080] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Related 25 Prophets */}
          {relatedProphets.length > 0 && (
            <div className="pt-5 border-t border-[#ECE5D6]">
              <p className="text-xs tracking-[0.1em] uppercase text-[#9C7B3C] font-semibold mb-3">
                Nabi & Rasul Terkait ({relatedProphets.length})
              </p>
              <div className="space-y-1.5">
                {relatedProphets.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onOpenProphet(p.id)}
                    className="w-full flex items-center justify-between text-left py-1.5 text-sm text-[#101C2B] hover:text-[#063D35] border-b border-[#ECE5D6] last:border-b-0 transition-colors cursor-pointer"
                  >
                    <span>
                      <span className="font-mono text-xs text-[#647080] mr-1.5">
                        {p.order}.
                      </span>
                      {p.name}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#647080]" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* References */}
          <div className="pt-5 border-t border-[#ECE5D6]">
            <p className="text-xs tracking-[0.1em] uppercase text-[#063D35] font-semibold mb-3">
              Referensi Lokasi
            </p>
            <ul className="space-y-3">
              {activeLocation.references.map((ref, idx) => (
                <li
                  key={`${ref.source}-${idx}`}
                  className="text-xs leading-relaxed border-l-2 border-[#DDD3BE] pl-3"
                >
                  <span className="inline-block font-semibold text-[#9C7B3C] mb-0.5">
                    {ref.type}
                  </span>
                  <p className="font-medium text-[#101C2B]">{ref.source}</p>
                  <p className="text-[#4A5563] mt-0.5">{ref.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* Filtered Location Directory (Mobile-friendly browsing index) */}
      <div className="mt-10 pt-8 border-t border-[#DDD3BE]">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#101C2B]">
            Indeks Lokasi Bersejarah
          </h2>
          <p className="text-xs text-[#647080]">
            Ketuk kartu lokasi untuk memilih dan membuka detail geografisnya
          </p>
        </div>

        {filteredLocations.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#DDD3BE] p-8 text-center">
            <p className="text-sm text-[#4A5563] mb-3">
              Tidak ada lokasi yang cocok dengan kata kunci atau filter periode
              tersebut.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-4 py-2 text-xs font-semibold bg-[#063D35] text-[#F5F0E6] cursor-pointer"
            >
              Tampilkan Semua Lokasi
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLocations.map((loc) => {
              const selected = loc.id === activeLocation.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => handleSelectPin(loc, true)}
                  className={`text-left p-4 border transition-all cursor-pointer flex flex-col ${
                    selected
                      ? "bg-[#063D35] border-[#063D35] text-[#F5F0E6]"
                      : "bg-[#FFFFFF] border-[#DDD3BE] text-[#101C2B] hover:border-[#063D35]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] mb-1.5">
                    <span
                      className={`font-mono tabular-nums ${
                        selected ? "text-[#E6CE95]" : "text-[#9C7B3C]"
                      }`}
                    >
                      {formatCoord(loc.lat, "LU", "LS")},{" "}
                      {formatCoord(loc.lng, "BT", "BB")}
                    </span>
                    <span
                      className={
                        selected ? "text-[#DCE5E2]" : "text-[#647080]"
                      }
                    >
                      {isRegionMarker(loc.coordinatePrecision)
                        ? "Kawasan"
                        : "Situs"}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-medium leading-snug">
                    {loc.name}
                  </h3>
                  <p
                    className={`text-xs mt-1 mb-3 ${
                      selected ? "text-[#DCE5E2]" : "text-[#4A5563]"
                    }`}
                  >
                    {loc.historicalRegion}
                  </p>
                  <p
                    className={`mt-auto text-[11px] pt-2 border-t ${
                      selected
                        ? "border-[#FFFFFF]/20 text-[#E6CE95]"
                        : "border-[#ECE5D6] text-[#647080]"
                    }`}
                  >
                    Modern: {loc.modernAdmin.replace(" (batas modern)", "")}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
