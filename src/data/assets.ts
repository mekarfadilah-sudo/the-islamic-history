export const MUSEUM_IMAGES = {
  courtyard: "/src/assets/images/hero_museum_courtyard_1797660015789.jpg",
  manuscript: "/src/assets/images/archive_ancient_manuscript_1797660015157.jpg",
  sinai: "/src/assets/images/landscape_sinai_hijaz_1797660016737.jpg",
  makkah: "/src/assets/images/gallery_makkah_horizon_1797660015254.jpg",
  madinah: "/src/assets/images/gallery_madinah_palms_1797660014305.jpg",
  astrolabe: "/src/assets/images/gallery_islamic_astrolabe_1797660016960.jpg",
} as const;

export const IMAGE_CAPTIONS: Record<keyof typeof MUSEUM_IMAGES, string> = {
  courtyard: "Ilustrasi arsitektur ruang utama museum sejarah Islam berbahan batu kapur hangat.",
  manuscript: "Studi visual folio manuskrip klasik berbingkai iluminasi geometris biru lapis dan perunggu.",
  sinai: "Bentang alam pegunungan gurun Hijaz dan jalur kafilah kuno pada waktu fajar.",
  makkah: "Lanskap perbukitan batu lembah Hijaz saat senja sebagai latar geografis Jazirah Arab.",
  madinah: "Courtyard oasis kurma dan arkade batu kapur bersejarah yang tenang.",
  astrolabe: "Instrumen astrolab kuningan astronomi klasik berdampingan dengan ukiran relief geometris.",
};
