export interface AuditMappingItem {
  area: string;
  legacyState: string;
  newState: string;
  rationale: string;
}

export const FEATURE_RENAME_AUDIT: AuditMappingItem[] = [
  {
    area: "Modul Eksplorasi Utama",
    legacyState: "KISAH NABI AI",
    newState: "EXPLORE SIRAH & PROPHETS",
    rationale:
      "Nama baru memosisikan platform sebagai museum digital terpadu yang menggabungkan dua pilar setara—Kisah 25 Rasul dan Sirah Nabawiyyah—tanpa menghilangkan seluruh materi 25 Rasul yang sudah ada.",
  },
  {
    area: "Asisten Dialog & Tanya Jawab",
    legacyState: "TANYA NABI AI",
    newState: "Tanya Sejarah",
    rationale:
      "Menghindari kesan ambigu seolah sistem berbicara sebagai nabi. Nama 'Tanya Sejarah' menegaskan peran fitur sebagai pemandu riset sejarah yang merujuk Al-Qur'an, hadis, dan literatur klasik.",
  },
  {
    area: "Struktur Pilar Materi",
    legacyState: "Fokus tunggal pada kisah para nabi",
    newState: "Dua pilar berdampingan: 25 Rasul & 21 Bab Sirah",
    rationale:
      "Seluruh 25 Rasul dipertahankan penuh (tidak diganti atau dihapus) sambil memperluas kedalaman kronologis Sirah Nabawiyyah dari pra-Islam hingga warisan ajaran Rasulullah ﷺ.",
  },
  {
    area: "Standar Sumber & Bahasa",
    legacyState: "Narasi campur tanpa pemisahan rujukan tegas",
    newState: "Pemisahan Al-Qur'an vs Riwayat Sejarah + Glosarium",
    rationale:
      "Pembaca dapat membedakan mana informasi yang ditetapkan langsung oleh wahyu Al-Qur'an, mana yang bersumber dari hadis atau sejarawan klasik, serta memahami istilah keislaman tanpa bahasa yang rumit.",
  },
];

export const AUDIT_CHECKLIST_ITEMS = [
  {
    domain: "Struktur Navigasi & Responsivitas",
    status: "Ditingkatkan",
    summary:
      "Navigasi disederhanakan menjadi tiga zona tenang di bilah atas (Identitas, Menu Utama, Aksi Tanya Sejarah) dengan tata letak responsif di desktop, tablet, dan ponsel.",
  },
  {
    domain: "Integritas Kisah 25 Rasul",
    status: "Dipertahankan & Diperdalam",
    summary:
      "Seluruh 25 Nabi dan Rasul (Adam hingga Muhammad ﷺ) tetap hadir berurutan lengkap dengan gelar, kaum, kitab/suhuf, rujukan Al-Qur'an, riwayat sejarah, glosarium, dan hikmah.",
  },
  {
    domain: "Ekspansi Sirah Nabawiyyah",
    status: "Baru (21 Bab)",
    summary:
      "Tersusun kronologis dari kondisi Arab pra-Islam, kelahiran, pengasuhan, wahyu pertama, dakwah Makkah, Habasyah, Isra Mikraj, Hijrah, periode Madinah, Hudaibiyah, Fathu Makkah, Haji Wada, hingga warisan ajaran.",
  },
  {
    domain: "Linimasa & Peta Bersejarah",
    status: "Terhubung Dua Pilar",
    summary:
      "Linimasa menampilkan kesinambungan era para nabi hingga periode Makkah dan Madinah. Peta vektor interaktif menautkan lokasi historis langsung ke kisah nabi dan bab Sirah terkait.",
  },
  {
    domain: "Kejujuran Tanggal & Verifikasi",
    status: "Diterapkan",
    summary:
      "Tanggal yang memiliki perbedaan pendapat di kalangan sejarawan diberi penanda estimasi atau catatan perbedaan riwayat. Tidak ada penanggalan rekaan pada peristiwa nabi terdahulu.",
  },
  {
    domain: "Adab Visual Islam",
    status: "Diterapkan",
    summary:
      "Seluruh karya visual museum menampilkan arsitektur batu, lanskap gurun, manuskrip geometris, dan instrumen astronomi klasik—tanpa penggambaran fisik maupun wajah para nabi.",
  },
  {
    domain: "Arsitektur AI & Keamanan",
    status: "Berbasis Server",
    summary:
      "Fitur Explore Sirah & Prophets serta Tanya Sejarah memanggil layanan Gemini melalui rute backend Express yang aman, menghasilkan jawaban terstruktur dengan pemisahan sumber.",
  },
];

export const VERIFICATION_LEGEND = [
  {
    label: "Disepakati",
    description:
      "Fakta inti yang ditetapkan secara tegas dalam Al-Qur'an dan/atau hadis mutawatir serta menjadi kesepakatan luas ulama sejarah.",
  },
  {
    label: "Mayoritas Ulama",
    description:
      "Rincian kronologi atau penjelasan yang didukung oleh mayoritas ahli tafsir, hadis, dan sejarawan klasik (seperti Ibnu Ishaq, Ibnu Hisyam, dan Ibnu Katsir).",
  },
  {
    label: "Riwayat dengan Catatan",
    description:
      "Keterangan tambahan dari literatur tarikh atau riwayat yang memiliki variasi redaksi/tahun di antara para ulama, sehingga dicantumkan dengan konteks kehati-hatian.",
  },
];
