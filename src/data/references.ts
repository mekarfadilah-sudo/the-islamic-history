export interface ReferenceItem {
  code: string;
  category: string;
  title: string;
  note: string;
  target: "prophets" | "sirah" | "audit";
  actionLabel: string;
}

export const REFERENCE_LIBRARY: ReferenceItem[] = [
  {
    code: "REF. 01",
    category: "Sumber Primer · Wahyu",
    title: "Al-Qur'anul Karim",
    note: "Rujukan utama dan tertinggi dalam memverifikasi seluruh inti kisah 25 Rasul serta prinsip moral Sirah Nabawiyyah.",
    target: "prophets",
    actionLabel: "Lihat rujukan di 25 Rasul",
  },
  {
    code: "REF. 02",
    category: "Sumber Primer · Hadis Sahih",
    title: "Shahih al-Bukhari & Shahih Muslim",
    note: "Himpunan hadis paling otoritatif untuk peristiwa wahyu pertama, Isra Mikraj, Hijrah, dan Haji Wada.",
    target: "sirah",
    actionLabel: "Lihat rujukan di Sirah",
  },
  {
    code: "REF. 03",
    category: "Literatur Sirah Klasik",
    title: "Sirah Nabawiyyah — Ibnu Hisyam",
    note: "Karya klasik utama yang merangkum suntingan catatan Ibnu Ishaq mengenai kronologi kehidupan Rasulullah ﷺ.",
    target: "sirah",
    actionLabel: "Jelajahi bab Sirah",
  },
  {
    code: "REF. 04",
    category: "Tafsir & Sejarah Lintas Era",
    title: "Al-Bidayah wan-Nihayah — Ibnu Katsir",
    note: "Rujukan penting untuk menelusuri riwayat para nabi terdahulu sambil menyaring kisah dengan teliti.",
    target: "prophets",
    actionLabel: "Jelajahi 25 Rasul",
  },
  {
    code: "REF. 05",
    category: "Tarikh Klasik",
    title: "Tarikh ar-Rusul wal-Muluk — Ath-Thabari",
    note: "Dokumentasi sejarah awal yang kaya konteks geografis dan catatan beragam versi riwayat sejarawan.",
    target: "audit",
    actionLabel: "Lihat standar verifikasi",
  },
  {
    code: "REF. 06",
    category: "Karya Rangkuman Modern",
    title: "Ar-Rahiq al-Makhtum — Al-Mubarakfuri",
    note: "Sintesis kronologis modern yang memudahkan pembaca memahami urutan periode Makkah dan Madinah.",
    target: "sirah",
    actionLabel: "Buka urutan kronologi",
  },
];
