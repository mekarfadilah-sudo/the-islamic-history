import type { ProphetEnrichment } from "./types";

/**
 * Companion scholarly enrichment keyed strictly by existing ProphetEntry IDs.
 * Preserves all legacy data and IDs in prophets.ts without duplication or destructive edits.
 * Separates: (1) Al-Qur'an, (2) Hadis, (3) Literatur Sejarah, and (4) Riwayat dengan perbedaan pendapat.
 */
export const PROPHETS_ENRICHMENT: Record<string, ProphetEnrichment> = {
  adam: {
    chronology: [
      { stage: "Tahap 01", event: "Penciptaan Nabi Adam dari tanah dan pengajaran nama-nama segala sesuatu.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Perintah sujud penghormatan kepada malaikat dan penolakan Iblis karena kesombongan.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Kehidupan Adam dan Hawa di surga, ujian pohon terlarang, dan pengakuan salah serta penerimaan tobat.", basis: "Al-Qur'an" },
      { stage: "Tahap 04", event: "Penurunan ke bumi dan dimulainya generasi awal manusia termasuk kisah Qabil dan Habil.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Siti Hawa", "Malaikat (Jibril & lainnya)", "Iblis", "Qabil dan Habil"],
    locations: ["Surga", "Bumi (lokasi turunnya diperdebatkan sejarawan)"],
    hadithSummary:
      "Hadis sahih menuturkan penciptaan Adam pada hari Jumat, tingginya martabat ilmu yang diajarkan kepadanya, serta peran beliau dalam hadis syafaat di akhirat.",
    hadithReferences: [
      {
        source: "Shahih Muslim (Kitab al-Jumu'ah)",
        note: "Menyebut hari Jumat sebagai hari diciptakannya Nabi Adam AS dan diturunkannya beliau ke bumi.",
        verification: "Disepakati",
      },
      {
        source: "Shahih al-Bukhari (Hadis Syafaat)",
        note: "Menegaskan kedudukan Adam sebagai Bapak Manusia (Abul Basyar) yang pertama kali didatangi manusia di padang mahsyar.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Tarikh ar-Rusul wal-Muluk (Ath-Thabari)",
        note: "Menghimpun berbagai riwayat awal generasi manusia dan keragaman pendapat mengenai lokasi awal kehidupan Adam di bumi.",
        verification: "Riwayat dengan Catatan",
      },
      {
        source: "Al-Bidayah wan-Nihayah (Ibnu Katsir)",
        note: "Mengulas kisah Adam dan dua putranya secara hati-hati dengan menyaring riwayat yang tidak berdasar kuat.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Lokasi pasti turunnya Adam AS ke bumi (India/Srilanka, Hijaz, atau kawasan lain) tidak ditetapkan Al-Qur'an maupun hadis sahih.",
      "Tidak terdapat tanggal Masehi atau estimasi tahun pasti mengenai awal penciptaan manusia dalam sumber Islam otoritatif.",
      "Rincian jumlah suhuf Nabi Adam (10 lembaran) berasal dari riwayat yang status sanadnya dibahas berbeda oleh ulama hadis.",
    ],
  },
  idris: {
    chronology: [
      { stage: "Tahap 01", event: "Diangkat sebagai nabi dan dipuji Al-Qur'an sebagai pribadi shiddiq (sangat jujur).", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Diangkat Allah ke tempat yang tinggi (makanun 'aliyy).", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Ditemui Nabi Muhammad ﷺ di langit keempat pada malam Isra Mikraj.", basis: "Hadis" },
    ],
    keyFigures: ["Keturunan awal Nabi Adam AS", "Nabi Muhammad ﷺ (pertemuan Isra Mikraj)"],
    locations: ["Babilonia (menurut sebagian sejarawan)", "Mesir (menurut riwayat lain)"],
    hadithSummary:
      "Informasi sahih paling menonjol tentang Nabi Idris dalam hadis adalah pertemuan Nabi Muhammad ﷺ dengan beliau di langit keempat saat peristiwa Isra Mikraj.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari & Muslim (Kitab al-Isra')",
        note: "Nabi Idris menyambut Nabi Muhammad ﷺ sebagai saudara dan nabi yang saleh di langit keempat.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Tafsir Ibnu Katsir (Maryam: 56–57)",
        note: "Merangkum riwayat ulama klasik mengenai makna 'diangkat ke tempat yang tinggi' serta catatan kehati-hatian atas riwayat Israiliyat.",
        verification: "Mayoritas Ulama",
      },
      {
        source: "Tarikh ath-Thabari",
        note: "Mencatat tradisi sejarah yang mengaitkan Idris dengan awal penggunaan pena dan perhitungan bintang.",
        verification: "Riwayat dengan Catatan",
      },
    ],
    disputedReports: [
      "Makna 'tempat yang tinggi' ditafsirkan sebagian ulama sebagai kemuliaan derajat spiritual, sedangkan sebagian lain memahami pengangkatan jasad ke langit.",
      "Catatan mengenai tempat tinggal pasti Idris (Irak/Babilonia atau Mesir) dan profesinya (penjahit atau ahli astronomi) bersumber dari literatur sejarah, bukan teks Al-Qur'an.",
    ],
  },
  nuh: {
    chronology: [
      { stage: "Tahap 01", event: "Pengutusan sebagai rasul pertama kepada kaum penyembah berhala setelah penyimpangan generasi awal.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Dakwah jangka panjang (950 tahun menurut Al-Qur'an) secara terang-terangan maupun personal.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Perintah membangun bahtera besar di tengah ejekan kaum yang sombong.", basis: "Al-Qur'an" },
      { stage: "Tahap 04", event: "Terjadinya banjir besar, keselamatan kaum beriman, dan berlabuhnya bahtera di Bukit Judi.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Umat beriman pengikut Nuh", "Putra Nuh yang menolak beriman", "Istri Nuh yang ingkar", "Sam, Ham, dan Yafits (dalam literatur sejarah)"],
    locations: ["Mesopotamia / Irak kuno", "Bukit Judi (Al-Judi)"],
    hadithSummary:
      "Hadis sahih menegaskan posisi Nabi Nuh sebagai rasul pertama yang diutus kepada penduduk bumi setelah munculnya penyembahan berhala serta wasiat tauhid beliau menjelang wafat.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Hadis Syafaat)",
        note: "Nabi Nuh disebut sebagai rasul pertama yang diutus kepada penduduk bumi.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Tafsir Ibnu Katsir (Nuh: 23)",
        note: "Menjelaskan asal-usul nama lima berhala (Wadd, Suwa', Yaghuts, Ya'uq, Nasr) yang bermula dari penghormatan berlebihan terhadap orang-orang saleh.",
        verification: "Mayoritas Ulama",
      },
      {
        source: "Al-Bidayah wan-Nihayah",
        note: "Kajian ulama mengenai apakah banjir Nuh meliputi seluruh bumi atau wilayah yang didiami kaumnya.",
        verification: "Riwayat dengan Catatan",
      },
    ],
    disputedReports: [
      "Cakupan geografis banjir (global atau regional Mesopotamia) menjadi pembahasan di kalangan ahli tafsir klasik dan modern.",
      "Identifikasi pasti titik gunung Bukit Judi modern tidak ditetapkan secara tunggal oleh nash wahyu.",
    ],
  },
  hud: {
    chronology: [
      { stage: "Tahap 01", event: "Kaum 'Ad membangun peradaban kuat dan bangunan megah di Al-Ahqaf.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Nabi Hud diutus menyeru tauhid tanpa meminta imbalan materi.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Penolakan kaum 'Ad karena kesombongan atas kekuatan fisik mereka.", basis: "Al-Qur'an" },
      { stage: "Tahap 04", event: "Turunnya angin dahsyat selama tujuh malam delapan hari dan penyelamatan Hud serta kaum beriman.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Kaum 'Ad", "Pengikut beriman Nabi Hud"],
    locations: ["Al-Ahqaf (Jazirah Arab selatan)", "Iram Dzatil 'Imad"],
    hadithSummary:
      "Tidak terdapat hadis sahih panjang yang merinci kisah harian Nabi Hud secara khusus; rujukan hadis umumnya menyebut pelajaran dari angin kencang yang menimpa kaum 'Ad.",
    hadithReferences: [
      {
        source: "Shahih Muslim",
        note: "Catatan bahwa Rasulullah ﷺ sering merasa khawatir bila melihat awan gelap datang, mengingat kaum 'Ad pernah mengira awan azab sebagai hujan.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Tafsir Ath-Thabari & Ibnu Katsir (Al-Ahqaf: 21)",
        note: "Penempatan geografis Al-Ahqaf di kawasan bukit pasir selatan Jazirah Arab (Hadramaut–Yaman–Oman).",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Letak pasti situs kuno Iram Dzatil 'Imad serta makam Nabi Hud di Hadramaut termasuk tradisi sejarah lokal dengan berbagai versi.",
    ],
  },
  shalih: {
    chronology: [
      { stage: "Tahap 01", event: "Kaum Tsamud mewarisi kejayaan di kawasan Al-Hijr dan memahat hunian dari tebing batu.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Pengutusan Nabi Shalih dan hadirnya mukjizat unta betina dengan aturan giliran minum air.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Pembangkangan segelintir tokoh yang menyembelih unta Allah secara zalim.", basis: "Al-Qur'an" },
      { stage: "Tahap 04", event: "Peringatan tiga hari lalu azab suara menggelegar dan gempa; Shalih dan pengikutnya selamat.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Kaum Tsamud", "Sembilan perusak di kota (Al-Naml: 48)", "Pengikut beriman Nabi Shalih"],
    locations: ["Al-Hijr (utara Hijaz / Mada'in Salih)"],
    hadithSummary:
      "Dalam peristiwa ekspedisi Tabuk, Nabi Muhammad ﷺ melewati kawasan bekas negeri kaum Tsamud dan berpesan kepada para sahabat agar tidak memasuki wilayah itu melainkan dalam keadaan mengambil pelajaran.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari & Muslim (Kitab al-Maghazi)",
        note: "Nasihat Rasulullah ﷺ kepada para sahabat ketika melintasi Al-Hijr dalam perjalanan menuju Tabuk.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Ibnu Hisyam & Tafsir Ibnu Katsir",
        note: "Identifikasi Al-Hijr sebagai lembah di jalur perdagangan antara Madinah dan Syam.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Usia Nabi Shalih dan ke mana beliau hijrah setelah kaumnya binasa memiliki variasi catatan dalam kitab tarikh klasik.",
    ],
  },
  ibrahim: {
    chronology: [
      { stage: "Tahap 01", event: "Pencarian tauhid dengan nalar jernih, dialog lembut dengan ayahnya, serta dakwah di Mesopotamia.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Ujian penghancuran berhala dan mukjizat api yang dijadikan sejuk oleh Allah.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Hijrah ke negeri Syam dan Mesir bersama Sarah serta keponakannya, Nabi Luth.", basis: "Al-Qur'an" },
      { stage: "Tahap 04", event: "Penempatan Hajar dan Ismail di lembah Makkah serta lahirnya mata air Zamzam.", basis: "Hadis" },
      { stage: "Tahap 05", event: "Ujian pengorbanan bersama Ismail dan kabar gembira kelahiran Ishaq dan Ya'qub.", basis: "Al-Qur'an" },
      { stage: "Tahap 06", event: "Pembangunan kembali fondasi Ka'bah bersama Ismail dan doa diutusnya rasul dari keturunannya.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Siti Sarah", "Siti Hajar", "Nabi Ismail AS", "Nabi Ishaq AS", "Nabi Luth AS", "Azar (ayah/paman)", "Raja di Mesopotamia (Namrud dalam riwayat)"],
    locations: ["Mesopotamia (Ur)", "Syam / Palestina", "Mesir", "Makkah al-Mukarramah"],
    hadithSummary:
      "Shahih al-Bukhari memuat riwayat panjang yang sangat otentik mengenai perjalanan Hajar dan Ismail di lembah Makkah, munculnya Zamzam, kedatangan kabilah Jurhum, serta pertemuan Ibrahim di langit ketujuh saat Isra Mikraj.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Kitab al-Anbiya')",
        note: "Narasi terperinci Hajar, Shafa–Marwah, Zamzam, dan kunjungan berkala Ibrahim ke Makkah.",
        verification: "Disepakati",
      },
      {
        source: "Shahih al-Bukhari & Muslim (Isra Mikraj)",
        note: "Pertemuan Rasulullah ﷺ dengan Nabi Ibrahim yang bersandar di Baitul Ma'mur di langit ketujuh.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Al-Bidayah wan-Nihayah (Ibnu Katsir)",
        note: "Uraian genealogis keturunan Ibrahim yang melahirkan jalur kenabian Hijaz (Ismail) dan Bani Israil (Ishaq).",
        verification: "Mayoritas Ulama",
      },
      {
        source: "Tarikh ath-Thabari",
        note: "Pembahasan konteks sejarah migrasi keluarga Ibrahim dari Ur di Irak selatan ke kawasan Syam.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Hubungan pasti 'Azar' (ayah kandung atau paman) dibahas oleh sebagian ahli tafsir meski mayoritas memahami sebagai ayah kandung.",
      "Tanggal Masehi pasti kehidupan Ibrahim (biasanya diestimasi milenium ke-2 SM) tidak dapat dipastikan hingga hitungan dekade.",
      "Mayoritas ulama berpendapat putra yang diuji dalam perintah penyembelihan adalah Ismail AS, meski terdapat perbedaan pendapat minor di kalangan sebagian ulama klasik.",
    ],
  },
  luth: {
    chronology: [
      { stage: "Tahap 01", event: "Beriman kepada risalah Nabi Ibrahim dan ikut berhijrah bersamanya.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Diutus berdakwah meluruskan moralitas dan keadilan sosial di negeri Sodom.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Kedatangan tamu malaikat dalam wujud pemuda tampan yang melindungi amanah Luth.", basis: "Al-Qur'an" },
      { stage: "Tahap 04", event: "Perintah keluar di akhir malam; Luth dan keluarga beriman selamat sementara kota dibalikkan.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Nabi Ibrahim AS", "Malaikat tamu", "Putri-putri Luth", "Istri Luth yang memihak kaum ingkar"],
    locations: ["Kota Sodom / sekitar Laut Mati (Syam selatan)"],
    hadithSummary:
      "Dalam hadis, Nabi Muhammad ﷺ memuji sifat empati dan keinginan Nabi Luth agar memiliki sandaran keluarga yang kuat saat terdesak melindungi tamu-tamunya.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Sabda Nabi ﷺ: 'Semoga Allah merahmati Luth; sungguh ia telah berlindung kepada tiang yang paling kokoh (Allah).'",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Tafsir Ibnu Katsir & Ath-Thabari",
        note: "Keterangan mengenai kekerabatan Luth sebagai keponakan Ibrahim serta identifikasi wilayah sekitar Laut Mati.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Lokasi pasti titik situs Sodom di tepian Laut Mati masih menjadi kajian arkeologi dan sejarah yang belum memiliki konsensus tunggal.",
    ],
  },
  ismail: {
    chronology: [
      { stage: "Tahap 01", event: "Ditempatkan sejak bayi bersama Siti Hajar di lembah Makkah yang tandus.", basis: "Hadis" },
      { stage: "Tahap 02", event: "Terpancarnya mata air Zamzam dan menetapnya kabilah Jurhum dari Yaman.", basis: "Hadis" },
      { stage: "Tahap 03", event: "Menunjukkan kesabaran dan ketaatan luar biasa saat menghadapi ujian pengorbanan.", basis: "Al-Qur'an" },
      { stage: "Tahap 04", event: "Bersama Nabi Ibrahim meninggikan fondasi Ka'bah dan menyeru manusia beribadah haji.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Nabi Ibrahim AS", "Siti Hajar", "Kabilah Jurhum"],
    locations: ["Makkah al-Mukarramah", "Sumur Zamzam", "Ka'bah"],
    hadithSummary:
      "Shahih al-Bukhari menjelaskan secara lengkap awal pertumbuhan Ismail di Makkah, perkawinannya dengan kabilah Jurhum, hingga pembangunan Ka'bah bersama Ibrahim.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Kitab al-Anbiya')",
        note: "Kisah Hajar, Zamzam, dan pesan Ibrahim kepada Ismail tentang menjaga Ka'bah.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Ibnu Hisyam",
        note: "Merinci jalur nasab kabilah Arab keturunan Ismail (Adnaniyah) hingga Quraisy dan Nabi Muhammad ﷺ.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Rincian jumlah keturunan dan nama seluruh generasi antara Adnan dan Ismail tidak sepenuhnya disepakati para ahli nasab klasik.",
    ],
  },
  ishaq: {
    chronology: [
      { stage: "Tahap 01", event: "Kabar gembira kelahiran Ishaq dan cucunya Ya'qub disampaikan malaikat kepada Ibrahim dan Sarah.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Tumbuh dalam lingkungan keluarga tauhid dan diangkat sebagai nabi yang saleh.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Melanjutkan estafet dakwah di wilayah Kan'an (Syam selatan).", basis: "Literatur Sejarah" },
    ],
    keyFigures: ["Nabi Ibrahim AS", "Siti Sarah", "Nabi Ismail AS", "Nabi Ya'qub AS"],
    locations: ["Palestina / Kan'an (Hebron & Al-Quds)"],
    hadithSummary:
      "Hadis sahih memuji kemuliaan garis keturunan Nabi Ishaq dalam sabda Rasulullah ﷺ mengenai keutamaan Yusuf bin Ya'qub bin Ishaq bin Ibrahim.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari",
        note: "Menyebut Nabi Yusuf sebagai 'Al-Karim ibnul Karim ibnil Karim ibnil Karim' merujuk pada Ibrahim, Ishaq, dan Ya'qub.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Al-Bidayah wan-Nihayah (Ibnu Katsir)",
        note: "Catatan mengenai kehidupan Nabi Ishaq dan keluarganya di wilayah Hebron/Kan'an.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Sebagian kecil riwayat klasik menyebut Ishaq sebagai putra dalam kisah penyembelihan, namun jumhur ulama tafsir dan Sirah menegaskan Ismail.",
    ],
  },
  yaqub: {
    chronology: [
      { stage: "Tahap 01", event: "Lahir sebagai putra Ishaq dan cucu Ibrahim; dikenal juga dengan gelar Israil.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Menghadapi ujian berat perpisahan panjang dari Nabi Yusuf dengan kesabaran indah.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Bersatu kembali bersama keluarga besar di Mesir setelah Yusuf menjadi pejabat tinggi.", basis: "Al-Qur'an" },
      { stage: "Tahap 04", event: "Menyampaikan wasiat tauhid kepada seluruh putranya menjelang wafat.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Nabi Ishaq AS", "Nabi Yusuf AS", "Bunyamin", "Sepuluh saudara Yusuf (Al-Asbath)"],
    locations: ["Palestina (Kan'an)", "Mesir"],
    hadithSummary:
      "Hadis sahih menyebut kehormatan garis kenabian Nabi Ya'qub sebagai mata rantai langsung antara Ishaq dan Yusuf.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari",
        note: "Pujian atas silsilah empat generasi nabi: Ibrahim, Ishaq, Ya'qub, dan Yusuf.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Tafsir Ibnu Katsir (Al-Baqarah: 132–133)",
        note: "Penjelasan makna gelar Israil ('hamba Allah') dan keteguhan tauhid dalam keluarga Bani Israil.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Durasi pasti bertahun-tahun terpisahnya Ya'qub dan Yusuf tidak disebutkan secara angka pasti dalam Al-Qur'an.",
    ],
  },
  yusuf: {
    chronology: [
      { stage: "Tahap 01", event: "Mimpi sebelas bintang, matahari, dan bulan bersujud kepadanya di masa kecil.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Dibuang ke sumur oleh saudara-saudaranya karena iri hati, lalu ditemukan kafilah dan dijual ke Mesir.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Menjaga kehormatan diri dari fitnah dan memilih dipenjara daripada berbuat maksiat.", basis: "Al-Qur'an" },
      { stage: "Tahap 04", event: "Menafsirkan mimpi penguasa Mesir dan dipercaya mengelola lumbung pangan selama masa paceklik.", basis: "Al-Qur'an" },
      { stage: "Tahap 05", event: "Pertemuan kembali, pemaafan tulus kepada saudara-saudaranya, dan kepindahan keluarga Ya'qub ke Mesir.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Nabi Ya'qub AS", "Bunyamin", "Saudara-saudara Yusuf", "Al-Aziz & istrinya", "Raja Mesir"],
    locations: ["Kan'an (Palestina)", "Mesir"],
    hadithSummary:
      "Rasulullah ﷺ memuji kelapangan dada Nabi Yusuf serta bertemu dengan beliau di langit ketiga saat Isra Mikraj—digambarkan dikaruniai separuh keindahan.",
    hadithReferences: [
      {
        source: "Shahih Muslim (Isra Mikraj)",
        note: "Pertemuan Nabi Muhammad ﷺ dengan Nabi Yusuf AS di langit ketiga.",
        verification: "Disepakati",
      },
      {
        source: "Shahih al-Bukhari",
        note: "Kalimat pemaafan Nabi Yusuf kelak dikutip Rasulullah ﷺ saat Fathu Makkah.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Tafsir Ibnu Katsir (Surah Yusuf)",
        note: "Catatan perbedaan sejarah antara penggunaan istilah 'Raja' (Al-Malik) pada era Yusuf dan 'Fir'aun' pada era Musa.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Penentuan dinasti Mesir kuno yang sezaman dengan Nabi Yusuf (misalnya era Hiksos atau Kerajaan Pertengahan) masih menjadi kajian sejarawan.",
      "Nama 'Zulaikha' bagi istri Al-Aziz dikenal luas dalam literatur sastra dan tafsir klasik, namun tidak disebut secara eksplisit dalam Al-Qur'an.",
    ],
  },
  ayyub: {
    chronology: [
      { stage: "Tahap 01", event: "Dianugerahi keluasan rezeki dan keluarga yang harmonis sebelum ujian.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Menghadapi cobaan berat berupa penyakit dan kehilangan harta dengan kesabaran penuh adab.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Doa lembut kepada Allah dan mukjizat mata air sejuk untuk mandi dan minum hingga sembuh.", basis: "Al-Qur'an" },
      { stage: "Tahap 04", event: "Pemulihan keluarga serta berlipatnya rahmat Allah atas kesetiaannya.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Istri Ayyub yang setia", "Keluarga yang dipulihkan"],
    locations: ["Wilayah Hauran / Syam"],
    hadithSummary:
      "Shahih al-Bukhari mengisahkan sikap rendah hati Nabi Ayyub setelah sembuh ketika Allah mengaruniakan belalang emas kepadanya.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Kitab al-Ghusl & al-Anbiya')",
        note: "Kisah belalang emas yang dikumpulkan Ayyub sebagai bentuk rasa syukur kepada karunia Allah.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Tafsir Ibnu Katsir (Al-Anbiya: 83–84)",
        note: "Penyaringan kisah Israiliyat agar penjelasan mengenai penyakit Ayyub tetap menjaga kehormatan seorang nabi.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Beragam riwayat menyebut lama ujian penyakit Ayyub (seperti 3, 7, atau 18 tahun) tanpa satu angka tegas di dalam Al-Qur'an.",
    ],
  },
  syuaib: {
    chronology: [
      { stage: "Tahap 01", event: "Diutus kepada penduduk Madyan yang dikenal melakukan kecurangan takaran dan timbangan.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Dialog tegas namun santun mengenai kaitan tauhid, salat, dan kejujuran ekonomi.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Penolakan pemuka Madyan dan turunnya azab gempa serta hari berawan panas (Ashabul Aikah).", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Penduduk Madyan", "Ashabul Aikah", "Pengikut beriman Syu'aib"],
    locations: ["Madyan", "Al-Aikah (barat laut Jazirah Arab)"],
    hadithSummary:
      "Tidak terdapat hadis sahih panjang khusus mengenai biografi Nabi Syu'aib; gelar 'Khatibul Anbiya' dikenal luas melalui tradisi tafsir dan literatur klasik.",
    hadithReferences: [
      {
        source: "Catatan Verifikasi Hadis",
        note: "Sebagian riwayat mengenai gelar Khatibul Anbiya dinilai memiliki kelemahan sanad oleh ahli hadis, meski maknanya selaras dengan kefasihan dialog beliau di Al-Qur'an.",
        verification: "Riwayat dengan Catatan",
      },
    ],
    literatureReferences: [
      {
        source: "Tafsir Ibnu Katsir (Hud: 84–95)",
        note: "Kajian keterkaitan penduduk Madyan dan Ashabul Aikah serta catatan geografis jalur dagang Sinai–Hijaz.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Identitas 'syaikh' (orang tua saleh) di Madyan yang menikahkan putrinya kepada Nabi Musa AS: sebagian ulama mengidentifikasinya sebagai Nabi Syu'aib, sebagian lain sebagai kerabat atau orang saleh lain.",
    ],
  },
  musa: {
    chronology: [
      { stage: "Tahap 01", event: "Diselamatkan dari kebijakan pembunuhan bayi Fir'aun dan tumbuh besar di istana Mesir.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Hijrah ke Madyan, bekerja dengan jujur, dan berkeluarga selama 8–10 tahun.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Wahyu pertama di lembah suci Thuwa (Sinai) dan pengutusan bersama Harun menghadapi Fir'aun.", basis: "Al-Qur'an" },
      { stage: "Tahap 04", event: "Mukjizat tongkat, penyelamatan Bani Israil menyeberangi laut, dan tenggelamnya Fir'aun.", basis: "Al-Qur'an" },
      { stage: "Tahap 05", event: "Penerimaan kitab Taurat di Bukit Thur dan bimbingan Bani Israil menuju tanah yang diberkahi.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Nabi Harun AS", "Ibunda & saudara perempuan Musa", "Asiyah (istri Fir'aun)", "Fir'aun", "Samiri", "Khidr"],
    locations: ["Mesir", "Madyan", "Semenanjung Sinai (Bukit Thur)"],
    hadithSummary:
      "Nabi Musa sangat sering disebut dalam hadis sahih: mulai dari kisah perjalanan belajar bersama Khidr, puasa Asyura sebagai rasa syukur penyelamatan Bani Israil, hingga saran beliau kepada Rasulullah ﷺ saat penetapan kewajiban salat pada malam Isra Mikraj.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari & Muslim (Isra Mikraj)",
        note: "Pertemuan di langit keenam dan nasihat Nabi Musa mengenai keringanan jumlah salat lima waktu.",
        verification: "Disepakati",
      },
      {
        source: "Shahih al-Bukhari (Kisah Khidr)",
        note: "Riwayat panjang tentang pelajaran kerendahan hati menuntut ilmu bersama Khidr AS.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Tafsir Ibnu Katsir (Al-Qashash & Thaha)",
        note: "Penjelasan menyeluruh urutan kehidupan Musa dan makna spiritual Taurat.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Identitas historis raja Fir'aun pada masa Nabi Musa (Ramses II, Merneptah, atau firaun dinasti lain) tetap menjadi perbedaan kajian sejarah modern.",
    ],
  },
  harun: {
    chronology: [
      { stage: "Tahap 01", event: "Diangkat menjadi nabi pendamping atas doa Nabi Musa AS.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Mendampingi dakwah di istana Fir'aun dan pembebasan Bani Israil dari Mesir.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Menjaga persatuan Bani Israil saat Musa bermunajat di Bukit Thur.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Nabi Musa AS", "Samiri", "Bani Israil"],
    locations: ["Mesir", "Semenanjung Sinai"],
    hadithSummary:
      "Dalam Shahih al-Bukhari dan Muslim, Nabi Muhammad ﷺ bertemu Harun di langit kelima saat Isra Mikraj serta pernah mengibaratkan amanah menjaga Madinah pada Ali bin Abi Thalib seperti posisi Harun bagi Musa.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Hadis pertemuan Isra Mikraj di langit kelima dan perumpamaan kepemimpinan pada ekspedisi Tabuk.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Al-Bidayah wan-Nihayah (Ibnu Katsir)",
        note: "Uraian peran kelembutan dan kebijaksanaan Harun mencegah perang saudara di kalangan Bani Israil.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Tempat dan tahun pasti wafatnya Harun sebelum Musa memasuki kawasan Syam bersumber dari tradisi sejarah klasik.",
    ],
  },
  dzulkifli: {
    chronology: [
      { stage: "Tahap 01", event: "Dipuji Al-Qur'an bersama Ismail dan Idris sebagai sosok sabar yang mendapat rahmat.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Termasuk golongan al-akhyar (pilihan terbaik Allah).", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Masyarakat dan pemimpin era Bani Israil"],
    locations: ["Syam / Mesopotamia (berdasarkan riwayat sejarah)"],
    hadithSummary:
      "Tidak terdapat hadis sahih panjang yang merinci biografi harian Nabi Dzulkifli; pengenalan utamanya bertumpu pada pujian singkat namun tegas dalam Al-Qur'an.",
    hadithReferences: [
      {
        source: "Catatan Verifikasi Hadis",
        note: "Kisah populer mengenai kesanggupannya menahan marah dan menggantikan seorang raja saleh lebih banyak dinukil dalam tafsir dan tarikh daripada hadis sahih marfu'.",
        verification: "Riwayat dengan Catatan",
      },
    ],
    literatureReferences: [
      {
        source: "Tafsir Ath-Thabari & Ibnu Katsir (Al-Anbiya: 85)",
        note: "Mencatat keragaman identifikasi apakah Dzulkifli putra Ayyub atau nabi lain di kalangan Bani Israil.",
        verification: "Riwayat dengan Catatan",
      },
    ],
    disputedReports: [
      "Para ulama berbeda pendapat apakah Dzulkifli adalah nama nabi tersendiri (sering dikaitkan dengan Bisyr bin Ayyub atau Yehezkiel) atau gelar seorang hamba saleh.",
    ],
  },
  dawud: {
    chronology: [
      { stage: "Tahap 01", event: "Kemenangan pemuda Dawud atas Jalut dalam pasukan Thalut.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Pemberian kerajaan, hikmah, kitab Zabur, dan mukjizat melunakkan besi.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Pelaksanaan peradilan yang adil di antara masyarakat Bani Israil.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Thalut", "Jalut", "Nabi Sulaiman AS"],
    locations: ["Palestina / Al-Quds"],
    hadithSummary:
      "Shahih al-Bukhari dan Muslim memuji pola ibadah Nabi Dawud (puasa sehari berbuka sehari serta pembagian malamnya) dan kemandiriannya bekerja mencari nafkah dengan tangannya sendiri.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Keutamaan puasa Nabi Dawud sebagai puasa sunah terbaik serta kisah kemandiriannya.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Tafsir Ibnu Katsir (Shad: 21–25)",
        note: "Menolak kisah-kisah Israiliyat yang mencemarkan akhlak kenabian Nabi Dawud AS.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Rincian tahun pasti pemerintahan kerajaan Dawud dan beberapa kisah tambahan dari luar sumber wahyu dicatat dengan kehati-hatian ketat oleh para mufasir.",
    ],
  },
  sulaiman: {
    chronology: [
      { stage: "Tahap 01", event: "Menunjukkan kebijaksanaan memutuskan perkara sejak muda di samping ayahnya, Nabi Dawud.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Mewarisi ilmu kenabian serta anugerah kerajaan besar dan kendali atas angin.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Peristiwa lembah semut, laporan burung Hud-hud, dan surat dakwah diplomatik ke Negeri Saba'.", basis: "Al-Qur'an" },
      { stage: "Tahap 04", event: "Wafatnya Nabi Sulaiman di atas tongkatnya untuk menegaskan keterbatasan pengetahuan ghaib selain Allah.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Nabi Dawud AS", "Ratu Negeri Saba' (Balqis dalam riwayat)", "Burung Hud-hud", "Ashif bin Barkhiya (menurut tafsir)"],
    locations: ["Al-Quds (Baitul Maqdis)", "Negeri Saba' (Yaman kuno)"],
    hadithSummary:
      "Hadis sahih mengaitkan pemugaran Baitul Maqdis oleh Nabi Sulaiman dengan doa beliau agar siapa pun yang salat di sana dengan niat ikhlas diampuni dosanya.",
    hadithReferences: [
      {
        source: "Sunan an-Nasa'i & Ibnu Majah (sahih menurut al-Albani)",
        note: "Tiga permintaan Nabi Sulaiman saat merampungkan pemugaran Baitul Maqdis.",
        verification: "Mayoritas Ulama",
      },
    ],
    literatureReferences: [
      {
        source: "Tafsir Ibnu Katsir (An-Naml: 15–44)",
        note: "Penjelasan sejarah peradaban Saba' di Yaman selatan dan teladan diplomasi damai.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Nama 'Balqis' untuk Ratu Saba' serta detail pernikahan setelah ia masuk Islam berasal dari literatur tafsir dan sejarah klasik, bukan nash Al-Qur'an.",
    ],
  },
  ilyas: {
    chronology: [
      { stage: "Tahap 01", event: "Diutus di kawasan Syam untuk menentang penyembahan berhala Ba'l.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Mengalami penolakan kaumnya namun diabadikan salam kemuliaan oleh Allah.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Kaum penyembah Ba'l", "Nabi Ilyasa' AS (penerus)"],
    locations: ["Wilayah Syam / Ba'labak (Lebanon modern)"],
    hadithSummary:
      "Al-Qur'an menjadi sumber utama mengenai Nabi Ilyas; hadis sahih tidak merinci biografi panjang selain penegasan para ulama mengenai posisinya sebagai nabi yang mulia.",
    hadithReferences: [
      {
        source: "Catatan Verifikasi Hadis",
        note: "Kisah pertemuan Nabi Ilyas dengan Nabi Muhammad ﷺ di bumi setelah masa kenabian dinilai lemah oleh mayoritas ahli hadis.",
        verification: "Riwayat dengan Catatan",
      },
    ],
    literatureReferences: [
      {
        source: "Tafsir Ibnu Katsir (Ash-Shaffat: 123–132)",
        note: "Mengaitkan dakwah Ilyas dengan kota kuno Ba'labak serta meneliti pandangan tentang umur panjang beliau.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Sebagian tradisi populer menyebut Nabi Ilyas masih hidup di bumi bersama Khidr; mayoritas ulama ahli tahqiq (seperti Ibnu Katsir dan al-Bukhari) meragukan dasar hadis sahih untuk klaim tersebut.",
    ],
  },
  ilyasa: {
    chronology: [
      { stage: "Tahap 01", event: "Melanjutkan dakwah tauhid kepada Bani Israil setelah Nabi Ilyas.", basis: "Literatur Sejarah" },
      { stage: "Tahap 02", event: "Dipuji Al-Qur'an sebagai salah satu hamba pilihan terbaik (al-akhyar).", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Nabi Ilyas AS", "Bani Israil di Syam"],
    locations: ["Syam / Palestina"],
    hadithSummary:
      "Tidak terdapat riwayat hadis sahih khusus yang merinci kisah harian Nabi Ilyasa'.",
    hadithReferences: [
      {
        source: "Catatan Verifikasi",
        note: "Seluruh informasi pasti tentang beliau berpusat pada penyebutan mulia di dua ayat Al-Qur'an.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Al-Bidayah wan-Nihayah (Ibnu Katsir)",
        note: "Catatan ringkas mengenai penerusan amanah dakwah dari Ilyas ke Ilyasa' AS.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Rincian tahun pelayanan dakwah dan identitas raja-raja yang sezaman dengan beliau tidak ditetapkan secara pasti dalam sumber Islam.",
    ],
  },
  yunus: {
    chronology: [
      { stage: "Tahap 01", event: "Berdakwah kepada penduduk kota besar Niniveh yang awalnya menolak.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Meninggalkan kota sebelum perintah Allah, naik kapal, kalah undian, dan ditelan ikan besar.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Memanjatkan tasbih pengakuan salah di dalam kegelapan perut ikan dan diselamatkan ke daratan.", basis: "Al-Qur'an" },
      { stage: "Tahap 04", event: "Lebih dari 100.000 penduduk Niniveh beriman sebelum azab menimpa.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Penduduk kota Niniveh", "Addas (penduduk Niniveh di masa Sirah)"],
    locations: ["Niniveh (dekat Mosul, Irak utara)"],
    hadithSummary:
      "Nabi Muhammad ﷺ melarang umatnya merendahkan martabat Nabi Yunus dan menjelaskan keutamaan doa Dzun Nun yang selalu dijawab Allah ketika dipanjatkan dengan tulus.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Peringatan Nabi ﷺ agar tidak mengatakan 'aku lebih baik daripada Yunus bin Matta'.",
        verification: "Disepakati",
      },
      {
        source: "Sunan at-Tirmidzi (sahih)",
        note: "Keutamaan doa 'La ilaha illa Anta subhanaka inni kuntu minazh-zhalimin'.",
        verification: "Mayoritas Ulama",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Ibnu Hisyam & Tafsir Ibnu Katsir",
        note: "Keterkaitan sejarah Niniveh dengan pertemuan Rasulullah ﷺ dan Addas sepulang dari Thaif.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Durasi tinggal Nabi Yunus di perut ikan (3 hari, 7 hari, atau 40 hari) memiliki variasi riwayat tafsir karena Al-Qur'an tidak menyebutkan angka harinya.",
    ],
  },
  zakariya: {
    chronology: [
      { stage: "Tahap 01", event: "Mengasuh dan membimbing Siti Maryam di mihrab Baitul Maqdis.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Berdoa lirih di usia senja memohon keturunan penerus risalah.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Menerima kabar gembira kelahiran Nabi Yahya dan tanda berpuasa bicara tiga hari.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Siti Maryam", "Nabi Yahya AS", "Istri Zakariya"],
    locations: ["Baitul Maqdis (Al-Quds)"],
    hadithSummary:
      "Shahih Muslim mencatat secara ringkas profesi duniawi Nabi Zakariya sebagai tukang kayu yang mandiri mencari nafkah.",
    hadithReferences: [
      {
        source: "Shahih Muslim (Kitab al-Fadha'il)",
        note: "'Zakariya adalah seorang tukang kayu (najjar).'",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Al-Bidayah wan-Nihayah (Ibnu Katsir)",
        note: "Meneliti beragam riwayat mengenai akhir hayat Nabi Zakariya tanpa menetapkan kepastian tunggal.",
        verification: "Riwayat dengan Catatan",
      },
    ],
    disputedReports: [
      "Kisah populer tentang kematian Nabi Zakariya di dalam batang pohon yang digergaji berasal dari literatur sejarah dan riwayat Israiliyat dengan status sanad yang diperdebatkan.",
    ],
  },
  yahya: {
    chronology: [
      { stage: "Tahap 01", event: "Dilahirkan sebagai jawaban doa Nabi Zakariya dan diberi hikmah sejak masa kanak-kanak.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Menjalankan tugas kenabian dengan kesucian diri, kasih sayang, dan bakti kepada orang tua.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Pertemuan di langit kedua bersama Nabi Isa pada malam Isra Mikraj.", basis: "Hadis" },
    ],
    keyFigures: ["Nabi Zakariya AS", "Nabi Isa AS", "Siti Maryam"],
    locations: ["Palestina / Syam"],
    hadithSummary:
      "Dalam Shahih al-Bukhari dan Muslim, Nabi Muhammad ﷺ bertemu dengan Nabi Yahya dan Nabi Isa di langit kedua pada malam Isra Mikraj.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari & Muslim (Isra Mikraj)",
        note: "Pertemuan dengan dua sepupu dari kalangan nabi: Yahya dan Isa di langit kedua.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Al-Bidayah wan-Nihayah (Ibnu Katsir)",
        note: "Riwayat sejarah wafatnya Nabi Yahya karena keberanian menolak penyimpangan hukum penguasa setempat.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Detail tempat dimakamkannya kepala atau jasad Nabi Yahya di beberapa kota Syam (termasuk Damaskus) berasal dari tradisi sejarah lokal.",
    ],
  },
  isa: {
    chronology: [
      { stage: "Tahap 01", event: "Lahir secara mukjizat dari Siti Maryam dan berbicara membela kehormatan ibunya sejak bayi.", basis: "Al-Qur'an" },
      { stage: "Tahap 02", event: "Diutus kepada Bani Israil dengan kitab Injil serta mukjizat penyembuhan atas izin Allah.", basis: "Al-Qur'an" },
      { stage: "Tahap 03", event: "Membina para pengikut setia (Hawariyyun) dan mengabarkan datangnya rasul bernama Ahmad.", basis: "Al-Qur'an" },
      { stage: "Tahap 04", event: "Diselamatkan Allah dari upaya pembunuhan dengan diangkat ke sisi-Nya.", basis: "Al-Qur'an" },
    ],
    keyFigures: ["Siti Maryam", "Nabi Yahya AS", "Kaum Hawariyyun"],
    locations: ["Palestina (Betlehem, Nazaret, Al-Quds)"],
    hadithSummary:
      "Hadis sahih menegaskan kedekatan risalah Nabi Muhammad ﷺ dan Nabi Isa karena tidak ada nabi di antara keduanya (masa fatrah) serta kisah pertemuan di langit kedua saat Isra Mikraj.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "'Aku adalah orang yang paling dekat dengan Isa bin Maryam di dunia dan akhirat; para nabi adalah bersaudara seayah dengan ibu berbeda.'",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Tafsir Ibnu Katsir (An-Nisa: 157–158 & Ali Imran: 45–55)",
        note: "Ulasan mendalam kesatuan akidah tauhid Nabi Isa dan penjagaan terhadap tafsir penyaliban.",
        verification: "Disepakati",
      },
    ],
    disputedReports: [
      "Identitas pasti siapa yang diserupakan (syubbiha lahum) pada peristiwa upaya penangkapan Nabi Isa dijelaskan dengan beberapa versi riwayat di kalangan ahli tafsir klasik.",
    ],
  },
  muhammad: {
    chronology: [
      { stage: "570/571 M", event: "Lahir yatim di Makkah pada Tahun Gajah dan dikenal dengan gelar Al-Amin sebelum kenabian.", basis: "Literatur Sejarah" },
      { stage: "610 M", event: "Menerima wahyu pertama di Gua Hira (Surah Al-'Alaq: 1–5).", basis: "Hadis" },
      { stage: "610–622 M", event: "Dakwah periode Makkah, hijrah ke Habasyah, Tahun Kesedihan, Isra Mikraj, dan Baiat Aqabah.", basis: "Al-Qur'an" },
      { stage: "622 M (1 H)", event: "Hijrah ke Madinah, pembangunan Masjid Nabawi, dan penyusunan Piagam Madinah.", basis: "Hadis" },
      { stage: "624–630 M", event: "Badar, Uhud, Khandaq, Perjanjian Hudaibiyah (6 H), dan Fathu Makkah (8 H).", basis: "Al-Qur'an" },
      { stage: "632 M (10–11 H)", event: "Haji Wada di Arafah dan wafat di Madinah pada 12 Rabi'ul Awwal 11 H.", basis: "Hadis" },
    ],
    keyFigures: ["Khadijah binti Khuwailid", "Abu Bakar ash-Shiddiq", "Umar bin Khattab", "Utsman bin Affan", "Ali bin Abi Thalib", "Aisyah binti Abi Bakar", "Seluruh Sahabat"],
    locations: ["Makkah", "Madinah", "Thaif", "Badar", "Hudaibiyah", "Al-Quds (Isra)", "Habasyah (tujuan hijrah sahabat)"],
    hadithSummary:
      "Kehidupan, ajaran, dan akhlak Nabi Muhammad ﷺ terdokumentasi paling lengkap dalam sejarah melalui ribuan hadis sahih (utamanya Shahih al-Bukhari dan Shahih Muslim) yang terhubung langsung dengan ayat-ayat Al-Qur'an.",
    hadithReferences: [
      {
        source: "Shahih al-Bukhari & Shahih Muslim",
        note: "Rujukan hadis paling otoritatif untuk permulaan wahyu, Isra Mikraj, Hijrah, Hudaibiyah, Fathu Makkah, Haji Wada, dan wafat beliau.",
        verification: "Disepakati",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Nabawiyyah (Ibnu Hisyam)",
        note: "Sumber klasik utama yang dirangkum langsung dari generasi awal sejarawan Madinah.",
        verification: "Mayoritas Ulama",
      },
      {
        source: "Ar-Rahiq al-Makhtum (Al-Mubarakfuri)",
        note: "Rujukan kronologis modern untuk seluruh 21 bab Sirah pada pilar kedua museum ini.",
        verification: "Mayoritas Ulama",
      },
    ],
    disputedReports: [
      "Tanggal pasti kelahiran dalam bulan Rabi'ul Awwal memiliki variasi pendapat (9 atau 12 Rabi'ul Awwal), meski hari Senin disepakati hadis sahih.",
      "Tanggal pasti peristiwa Isra Mikraj serta usia Siti Khadijah saat menikah (populer 40 tahun, pendapat lain 28 tahun) dicatat secara terbuka dalam literatur sejarah.",
    ],
  },
};
