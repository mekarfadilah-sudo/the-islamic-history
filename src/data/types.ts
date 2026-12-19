export type NavSection =
  | "home"
  | "prophets"
  | "sirah"
  | "timeline"
  | "map"
  | "explore"
  | "audit"
  | "saved";

export type VerificationStatus =
  | "Disepakati"
  | "Mayoritas Ulama"
  | "Riwayat dengan Catatan";

export interface GlossaryItem {
  term: string;
  definition: string;
}

export interface QuranCitation {
  surah: string;
  note: string;
}

export interface HistoryReference {
  source: string;
  note: string;
  verification: VerificationStatus;
}

export interface ProphetEntry {
  id: string;
  order: number;
  name: string;
  arabicName: string;
  epithet: string;
  ululAzmi: boolean;
  era: string;
  eraGroup: "Awal Kemanusiaan" | "Bapak Para Nabi" | "Bani Israil" | "Jazirah Arab & Penutup";
  region: string;
  locationIds: string[];
  people: string;
  scripture?: string;
  summary: string;
  quranNarrative: string;
  quranReferences: QuranCitation[];
  historyNarrative: string;
  historyReferences: HistoryReference[];
  verificationStatus: VerificationStatus;
  lessons: string[];
  relations: string[];
  glossary: GlossaryItem[];
  imageKey: "manuscript" | "sinai" | "makkah" | "madinah" | "astrolabe" | "courtyard";
}

export interface ProphetChronologyEvent {
  stage: string;
  event: string;
  basis: "Al-Qur'an" | "Hadis" | "Literatur Sejarah";
}

export interface ProphetEnrichment {
  chronology: ProphetChronologyEvent[];
  keyFigures: string[];
  locations: string[];
  hadithSummary: string;
  hadithReferences: HistoryReference[];
  literatureReferences: HistoryReference[];
  disputedReports: string[];
}

export type SirahPhase =
  | "Pra-Kenabian"
  | "Periode Makkah"
  | "Periode Madinah"
  | "Akhir Hayat & Warisan";

export interface SirahChapter {
  id: string;
  chapterNumber: number;
  phase: SirahPhase;
  title: string;
  chronology: string;
  chronologyNote?: string;
  summary: string;
  explanation: string[];
  quranBasis: QuranCitation[];
  historyReferences: HistoryReference[];
  keyFigures: string[];
  locations: string[];
  locationIds: string[];
  verificationStatus: VerificationStatus;
  connections: string[];
  glossary: GlossaryItem[];
  imageKey: "manuscript" | "sinai" | "makkah" | "madinah" | "astrolabe" | "courtyard";
}

export interface SirahEventStep {
  marker: string;
  event: string;
  basis: "Al-Qur'an" | "Hadis" | "Literatur Sirah";
}

export interface SirahHadithRef {
  source: string;
  grading: string;
  note: string;
}

export interface SirahLiteratureRef {
  source: string;
  author: string;
  verification: VerificationStatus;
  note: string;
}

export interface SirahEnrichment {
  isApproximateDate: boolean;
  eventTimeline: SirahEventStep[];
  hadithReferences: SirahHadithRef[];
  literatureReferences: SirahLiteratureRef[];
  disputedReports: string[];
  relatedChapterIds: string[];
  lessons: string[];
}

export type CoordinatePrecision =
  | "Situs terverifikasi"
  | "Kota/lembah terverifikasi"
  | "Titik rujukan kawasan luas"
  | "Titik pasti masih diperdebatkan";

export interface LocationReference {
  source: string;
  type: "Al-Qur'an" | "Hadis" | "Literatur Sejarah" | "Geografi";
  note: string;
}

export type MapPeriod =
  | "Era Para Rasul"
  | "Pra-Kenabian"
  | "Periode Makkah"
  | "Periode Madinah"
  | "Akhir Hayat & Warisan";

export interface MapLocation {
  id: string;
  name: string;
  ancientName?: string;
  regionLabel: string;
  x: number; // Legacy SVG coordinate 0-1000 (kept for Homepage preview)
  y: number; // Legacy SVG coordinate 0-620 (kept for Homepage preview)
  lat: number; // Verified WGS84 latitude (North positive)
  lng: number; // Verified WGS84 longitude (East positive)
  coordinatePrecision: CoordinatePrecision;
  coordinateNote: string;
  historicalRegion: string;
  modernAdmin: string;
  geographyNote: string;
  periods: MapPeriod[];
  description: string;
  references: LocationReference[];
  relatedProphetIds: string[];
  relatedSirahIds: string[];
}

export interface ExploreResult {
  title: string;
  overview: string;
  connections: Array<{
    figureOrChapter: string;
    pillar: string;
    insight: string;
  }>;
  quranBasis: string;
  historyBasis: string;
  takeaway: string;
}

export interface AskResponse {
  answer: string;
  quranReferences: Array<{ surah: string; excerpt: string }>;
  hadithAndHistory: Array<{
    source: string;
    verificationLevel: string;
    note: string;
  }>;
  glossary: GlossaryItem[];
  relatedTopics: string[];
  historicalNote: string;
}
