import type { MapLocation, MapPeriod } from "./types";

export const MAP_PERIODS: Array<"Semua" | MapPeriod> = [
  "Semua",
  "Era Para Rasul",
  "Pra-Kenabian",
  "Periode Makkah",
  "Periode Madinah",
  "Akhir Hayat & Warisan",
];

export const MAP_LOCATIONS: MapLocation[] = [
  {
    id: "makkah",
    name: "Makkah al-Mukarramah",
    ancientName: "Bakkah / Umm al-Qura",
    regionLabel: "Hijaz, Jazirah Arab",
    x: 472,
    y: 418,
    lat: 21.4225,
    lng: 39.8262,
    coordinatePrecision: "Situs terverifikasi",
    coordinateNote:
      "Titik merujuk pada kompleks Masjid al-Haram dan Ka'bah (WGS84).",
    historicalRegion: "Hijaz — wilayah barat Jazirah Arab klasik",
    modernAdmin: "Provinsi Makkah, Kerajaan Arab Saudi (batas modern)",
    geographyNote:
      "Lembah tandus yang dikelilingi perbukitan batu granit sekitar 277 mdpl, sekitar 70 km ke timur pantai Laut Merah, menjadi persimpangan jalur kafilah Yaman–Syam.",
    periods: [
      "Era Para Rasul",
      "Pra-Kenabian",
      "Periode Makkah",
      "Periode Madinah",
      "Akhir Hayat & Warisan",
    ],
    description:
      "Pusat ibadah tauhid sejak pembangunan Ka'bah oleh Nabi Ibrahim dan Ismail, sekaligus tempat kelahiran Nabi Muhammad ﷺ, turunnya wahyu pertama di Gua Hira, dan berlangsungnya dakwah 13 tahun pertama hingga Fathu Makkah dan Haji Wada.",
    references: [
      {
        source: "QS. Ali Imran (3): 96 & QS. Ibrahim (14): 37",
        type: "Al-Qur'an",
        note: "Penyebutan Bakkah sebagai rumah ibadah pertama dan lembah tandus di sisi Baitullah.",
      },
      {
        source: "Shahih al-Bukhari (Kitab Bad'il Wahyi & al-Anbiya')",
        type: "Hadis",
        note: "Keterangan pembangunan Ka'bah dan awal turunnya wahyu di Gua Hira.",
      },
      {
        source: "Sirah Ibnu Hisyam & Mu'jam al-Buldan (Yaqut al-Hamawi)",
        type: "Literatur Sejarah",
        note: "Topografi lembah Makkah, Bukit Shafa–Marwah, dan posisi Makkah di jalur niaga Quraisy.",
      },
    ],
    relatedProphetIds: ["ibrahim", "ismail", "muhammad"],
    relatedSirahIds: [
      "sirah-01",
      "sirah-02",
      "sirah-05",
      "sirah-06",
      "sirah-07",
      "sirah-08",
      "sirah-09",
      "sirah-11",
      "sirah-13",
      "sirah-18",
      "sirah-19",
    ],
  },
  {
    id: "madinah",
    name: "Madinah al-Munawwarah",
    ancientName: "Yatsrib / Thaybah",
    regionLabel: "Hijaz, Jazirah Arab",
    x: 455,
    y: 336,
    lat: 24.4672,
    lng: 39.6111,
    coordinatePrecision: "Situs terverifikasi",
    coordinateNote:
      "Titik merujuk pada kompleks Masjid Nabawi di pusat kota bersejarah (WGS84).",
    historicalRegion: "Hijaz bagian utara (dahulu dikenal sebagai Yatsrib)",
    modernAdmin: "Provinsi Madinah, Kerajaan Arab Saudi (batas modern)",
    geographyNote:
      "Cekungan oasis subur kaya mata air dan kebun kurma (±600 mdpl) yang diapit hamparan batuan vulkanik (harrah) di sisi timur dan barat serta Bukit Uhud di utara.",
    periods: ["Periode Madinah", "Akhir Hayat & Warisan"],
    description:
      "Kota oasis tujuan Hijrah Nabi Muhammad ﷺ pada 622 M, pusat lahirnya Piagam Madinah, pembentukan masyarakat Muslimin yang majemuk, Masjid Nabawi, serta peristirahatan terakhir Rasulullah ﷺ.",
    references: [
      {
        source: "QS. At-Taubah (9): 101 & QS. Al-Hasyr (59): 8–9",
        type: "Al-Qur'an",
        note: "Penyebutan Al-Madinah serta keutamaan kaum Muhajirin dan Anshar.",
      },
      {
        source: "Shahih al-Bukhari (Kitab Fada'il al-Madinah)",
        type: "Hadis",
        note: "Keberkahan kota Madinah dan penetapan batas tanah haramnya.",
      },
      {
        source: "Sirah Ibnu Hisyam & Wafa' al-Wafa (As-Samhudi)",
        type: "Literatur Sejarah",
        note: "Dokumentasi klasik topografi, sumur, masjid, dan tata ruang Madinah awal.",
      },
    ],
    relatedProphetIds: ["muhammad"],
    relatedSirahIds: ["sirah-14", "sirah-15", "sirah-16", "sirah-20", "sirah-21"],
  },
  {
    id: "badar",
    name: "Lembah Badar",
    ancientName: "Badr Hunayn",
    regionLabel: "Antara Makkah & Madinah",
    x: 422,
    y: 360,
    lat: 23.7819,
    lng: 38.79,
    coordinatePrecision: "Kota/lembah terverifikasi",
    coordinateNote:
      "Titik merujuk pada kota/lembah Badar Hunayn di jalur pesisir barat daya Madinah.",
    historicalRegion: "Hijaz tengah, persimpangan kafilah Makkah–Syam–Madinah",
    modernAdmin: "Provinsi Madinah, Kerajaan Arab Saudi (batas modern)",
    geographyNote:
      "Lembah berpasir dikelilingi bukit rendah sekitar 150 km barat daya Madinah dan relatif dekat dengan garis pantai Laut Merah, dikenal memiliki sumur-sumur air penting bagi kafilah.",
    periods: ["Periode Madinah"],
    description:
      "Persimpangan jalur kafilah yang menjadi lokasi Perang Badar Kubra (17 Ramadhan 2 H / 624 M), momentum besar pertama yang menegaskan eksistensi komunitas Madinah.",
    references: [
      {
        source: "QS. Ali Imran (3): 123 & QS. Al-Anfal (8): 1–48",
        type: "Al-Qur'an",
        note: "Penyebutan eksplisit peristiwa Badar dan evaluasi moral setelah kemenangan.",
      },
      {
        source: "Shahih al-Bukhari (Kitab al-Maghazi)",
        type: "Hadis",
        note: "Keterangan lapangan mengenai posisi sumur Badar dan jumlah pasukan.",
      },
      {
        source: "Al-Maghazi (Al-Waqidi) & Sirah Ibnu Hisyam",
        type: "Literatur Sejarah",
        note: "Rincian jarak perjalanan dari Madinah serta kondisi medan lembah Badar.",
      },
    ],
    relatedProphetIds: ["muhammad"],
    relatedSirahIds: ["sirah-16"],
  },
  {
    id: "hudaibiyah",
    name: "Hudaibiyah",
    ancientName: "Al-Hudaybiyah / Asy-Syumaisi",
    regionLabel: "Barat Makkah",
    x: 446,
    y: 414,
    lat: 21.4417,
    lng: 39.6075,
    coordinatePrecision: "Situs terverifikasi",
    coordinateNote:
      "Titik merujuk pada kawasan Asy-Syumaisi (dikenal historis sebagai Hudaibiyah), sekitar 22 km barat Masjid al-Haram.",
    historicalRegion: "Perbatasan barat tanah haram Makkah, Hijaz",
    modernAdmin: "Provinsi Makkah (Asy-Syumaisi), Kerajaan Arab Saudi (batas modern)",
    geographyNote:
      "Dataran terbuka dan jalur masuk utama menuju Makkah dari arah pelabuhan Syu'aibah/Jeddah, tempat terdapat sumur air tempat rombongan Muslimin berkemah.",
    periods: ["Periode Madinah"],
    description:
      "Pinggiran tanah haram tempat ditandatanganinya Perjanjian Hudaibiyah (6 H / 628 M) antara kaum Muslimin dan Quraisy yang disebut Al-Qur'an sebagai kemenangan nyata (Fathun Mubin).",
    references: [
      {
        source: "QS. Al-Fath (48): 1, 18 & 24",
        type: "Al-Qur'an",
        note: "Penyebutan Baiat Ridhwan di bawah pohon dan perdamaian di Makkah.",
      },
      {
        source: "Shahih al-Bukhari (Kitab asy-Syurut)",
        type: "Hadis",
        note: "Naskah kesepakatan gencatan senjata sepuluh tahun dan dialog diplomatik.",
      },
      {
        source: "Mu'jam al-Buldan & Sirah Ibnu Hisyam",
        type: "Geografi",
        note: "Identifikasi lokasi sumur Hudaibiyah di sisi barat Makkah pada batas tanah haram.",
      },
    ],
    relatedProphetIds: ["muhammad"],
    relatedSirahIds: ["sirah-17"],
  },
  {
    id: "thaif",
    name: "Thaif",
    ancientName: "Ath-Tha'if (Wajj)",
    regionLabel: "Dataran Tinggi Hijaz",
    x: 498,
    y: 432,
    lat: 21.2703,
    lng: 40.4158,
    coordinatePrecision: "Kota/lembah terverifikasi",
    coordinateNote:
      "Titik merujuk pada pusat kota bersejarah Thaif di dataran tinggi pegunungan Asir/Sarawat.",
    historicalRegion: "Hijaz tenggara — permukiman Bani Tsaqif di Lembah Wajj",
    modernAdmin: "Provinsi Makkah, Kerajaan Arab Saudi (batas modern)",
    geographyNote:
      "Dataran tinggi subur pada ketinggian ±1.800 mdpl dengan udara sejuk dan kebun anggur, sekitar 70–90 km di sebelah tenggara Makkah.",
    periods: ["Periode Makkah", "Periode Madinah"],
    description:
      "Kota pegunungan tempat Rasulullah ﷺ mencari perlindungan dakwah pada Tahun Kesedihan ('Amul Huzn) yang diakhiri doa pengampunan, serta menjadi lokasi penting setelah Fathu Makkah.",
    references: [
      {
        source: "QS. Az-Zukhruf (43): 31 & QS. Al-Ahqaf (46): 29–32",
        type: "Al-Qur'an",
        note: "Isyarat terhadap 'dua negeri agung' (Makkah dan Thaif) serta kisah dalam perjalanan pulang.",
      },
      {
        source: "Shahih al-Bukhari & Shahih Muslim",
        type: "Hadis",
        note: "Kisah beratnya perjalanan ke Thaif dan doa Rasulullah ﷺ bagi keturunan penduduknya.",
      },
      {
        source: "Sirah Ibnu Hisyam",
        type: "Literatur Sejarah",
        note: "Catatan pertemuan dengan pemimpin Bani Tsaqif dan kebun milik 'Utbah dan Syaibah.",
      },
    ],
    relatedProphetIds: ["muhammad"],
    relatedSirahIds: ["sirah-11"],
  },
  {
    id: "habasyah",
    name: "Habasyah (Aksum)",
    ancientName: "Abyssinia / Kerajaan Aksum",
    regionLabel: "Tanduk Afrika",
    x: 405,
    y: 530,
    lat: 14.1211,
    lng: 38.7234,
    coordinatePrecision: "Kota/lembah terverifikasi",
    coordinateNote:
      "Titik merujuk pada kota kuno Aksum, ibu kota kerajaan Aksum pada abad ke-7 M.",
    historicalRegion: "Kerajaan Aksum (disebut Habasyah dalam sumber Arab klasik)",
    modernAdmin: "Negara Bagian Tigray, Ethiopia (batas modern)",
    geographyNote:
      "Dataran tinggi di seberang barat Laut Merah yang memiliki hubungan dagang maritim erat dengan pesisir Hijaz dan Yaman pada abad ke-6 hingga ke-7 M.",
    periods: ["Periode Makkah"],
    description:
      "Kerajaan Kristen di seberang Laut Merah yang dipimpin Raja Najasyi yang adil, tempat kaum Muslimin pertama kali berhijrah demi perlindungan keyakinan di bawah kepemimpinan Ja'far bin Abi Thalib.",
    references: [
      {
        source: "QS. Maryam (19): 1–36 & QS. Al-Ma'idah (5): 82–83",
        type: "Al-Qur'an",
        note: "Ayat yang dibacakan Ja'far bin Abi Thalib di hadapan Raja Najasyi.",
      },
      {
        source: "Musnad Ahmad & Shahih al-Bukhari",
        type: "Hadis",
        note: "Riwayat tentang keadilan Najasyi dan salat gaib Rasulullah ﷺ untuknya.",
      },
      {
        source: "Sirah Ibnu Hisyam & Sumber Sejarah Aksum",
        type: "Literatur Sejarah",
        note: "Konteks kerajaan maritim Aksum di Afrika Timur pada era pra-Islam dan awal Islam.",
      },
    ],
    relatedProphetIds: ["muhammad", "isa"],
    relatedSirahIds: ["sirah-10"],
  },
  {
    id: "al-quds",
    name: "Al-Quds (Yerusalem)",
    ancientName: "Baitul Maqdis / Iliya'",
    regionLabel: "Syam Selatan / Palestina",
    x: 378,
    y: 215,
    lat: 31.7761,
    lng: 35.2358,
    coordinatePrecision: "Situs terverifikasi",
    coordinateNote:
      "Titik merujuk pada kawasan kompleks Masjidil Aqsa / Al-Haram asy-Syarif di Kota Tua (WGS84).",
    historicalRegion: "Baitul Maqdis, kawasan selatan Negeri Syam klasik",
    modernAdmin: "Kota Tua Yerusalem (kawasan bersejarah Palestina; status internasional diperselisihkan)",
    geographyNote:
      "Perbukitan batu kapur pada ketinggian ±750 mdpl di antara Laut Mediterania dan Laut Mati, persimpangan peradaban Mesir, Mesopotamia, dan Jazirah Arab.",
    periods: ["Era Para Rasul", "Periode Makkah"],
    description:
      "Kota suci dan kiblat pertama umat Islam yang erat kaitannya dengan risalah Nabi Ibrahim, Dawud, Sulaiman, Zakariya, Yahya, Isa, serta tujuan perjalanan Isra sebelum Mikraj Nabi Muhammad ﷺ.",
    references: [
      {
        source: "QS. Al-Isra (17): 1 & QS. Al-Anbiya (21): 71",
        type: "Al-Qur'an",
        note: "Penyebutan Masjidil Aqsa dan negeri yang diberkahi di sekelilingnya.",
      },
      {
        source: "Shahih al-Bukhari & Shahih Muslim",
        type: "Hadis",
        note: "Hadis mengenai Isra Mikraj dan sejarah pembangunan Masjidil Haram serta Masjidil Aqsa.",
      },
      {
        source: "Tarikh ath-Thabari & Mu'jam al-Buldan",
        type: "Literatur Sejarah",
        note: "Uraian mengenai kedudukan historis Baitul Maqdis sejak era para nabi Bani Israil.",
      },
    ],
    relatedProphetIds: [
      "ibrahim",
      "ishaq",
      "yaqub",
      "dawud",
      "sulaiman",
      "zakariya",
      "yahya",
      "isa",
      "muhammad",
    ],
    relatedSirahIds: ["sirah-12"],
  },
  {
    id: "sinai",
    name: "Semenanjung Sinai",
    ancientName: "Thur Sinin / Jabal Musa",
    regionLabel: "Perbatasan Mesir–Hijaz",
    x: 356,
    y: 268,
    lat: 28.5392,
    lng: 33.975,
    coordinatePrecision: "Titik pasti masih diperdebatkan",
    coordinateNote:
      "Titik merujuk pada kawasan tradisional Jabal Musa di Sinai selatan. Para peneliti mencatat bahwa identifikasi puncak Gunung Thur yang persis masih memiliki beberapa pendapat.",
    historicalRegion: "Sinai / Padang Tih antara Mesir Kuno dan Madyan",
    modernAdmin: "Kegubernuran Sinai Selatan, Republik Arab Mesir (batas modern)",
    geographyNote:
      "Semenanjung gurun berbentuk segitiga di antara Teluk Suez dan Teluk Aqaba dengan jajaran pegunungan granit terjal di bagian selatan.",
    periods: ["Era Para Rasul"],
    description:
      "Kawasan pegunungan tempat Nabi Musa menerima wahyu dan kitab Taurat setelah memimpin Bani Israil keluar dari penindasan Fir'aun di Mesir.",
    references: [
      {
        source: "QS. At-Tin (95): 2, QS. Thaha (20): 9–12 & QS. Al-Qashash (28): 46",
        type: "Al-Qur'an",
        note: "Penyebutan Thur Sinin, lembah suci Thuwa, dan dialog wahyu Nabi Musa AS.",
      },
      {
        source: "Shahih al-Bukhari (Kitab al-Anbiya')",
        type: "Hadis",
        note: "Kisah perjalanan Bani Israil setelah menyeberangi laut.",
      },
      {
        source: "Tafsir Ibnu Katsir & Catatan Geografi Klasik",
        type: "Geografi",
        note: "Penjelasan mengenai perbedaan identifikasi geografis puncak Gunung Thur di Sinai.",
      },
    ],
    relatedProphetIds: ["musa", "harun"],
    relatedSirahIds: [],
  },
  {
    id: "mesir",
    name: "Mesir Kuno (Lembah Nil)",
    ancientName: "Mishr",
    regionLabel: "Lembah Sungai Nil",
    x: 298,
    y: 265,
    lat: 30.0444,
    lng: 31.2357,
    coordinatePrecision: "Titik rujukan kawasan luas",
    coordinateNote:
      "Koordinat adalah titik rujukan umum kawasan Lembah Nil/Memphis–Kairo, bukan penanda satu lokasi tunggal karena peristiwa berlangsung di banyak kota kuno sepanjang Sungai Nil.",
    historicalRegion: "Mishr / Peradaban Sungai Nil Kuno",
    modernAdmin: "Republik Arab Mesir (batas modern)",
    geographyNote:
      "Koridor pertanian subur sepanjang Sungai Nil yang dikelilingi gurun Sahara di barat dan Gurun Timur menuju Laut Merah.",
    periods: ["Era Para Rasul"],
    description:
      "Peradaban besar di tepi Sungai Nil yang menjadi latar utama kisah Nabi Yusuf, pertemuan kembali keluarga Nabi Ya'qub, serta perjuangan Nabi Musa dan Harun membebaskan Bani Israil.",
    references: [
      {
        source: "QS. Yusuf (12): 21, 99 & QS. Az-Zukhruf (43): 51",
        type: "Al-Qur'an",
        note: "Penyebutan negeri Mishr dalam kisah Nabi Yusuf AS dan masa Fir'aun.",
      },
      {
        source: "Shahih al-Bukhari (Kitab al-Anbiya')",
        type: "Hadis",
        note: "Kisah para nabi di negeri Mesir dan keteguhan Nabi Musa.",
      },
      {
        source: "Al-Bidayah wan Nihayah (Ibnu Katsir)",
        type: "Literatur Sejarah",
        note: "Catatan bahwa identitas dinasti Fir'aun yang sezaman dengan Nabi Yusuf dan Musa masih dibahas para sejarawan.",
      },
    ],
    relatedProphetIds: ["idris", "yusuf", "yaqub", "musa", "harun"],
    relatedSirahIds: [],
  },
  {
    id: "mesopotamia",
    name: "Babilonia (Mesopotamia)",
    ancientName: "Babil / Ur Kasdim / Al-Iraq",
    regionLabel: "Mesopotamia Selatan",
    x: 545,
    y: 192,
    lat: 32.5364,
    lng: 44.4208,
    coordinatePrecision: "Titik rujukan kawasan luas",
    coordinateNote:
      "Titik merujuk pada situs arkeologis Babilonia kuno di tepi Sungai Efrat. Untuk Niniveh (kisah Nabi Yunus AS), lihat penanda tersendiri di utara.",
    historicalRegion: "Mesopotamia (Babilonia kuno di antara Tigris & Efrat)",
    modernAdmin: "Kegubernuran Babil, Republik Irak (batas modern)",
    geographyNote:
      "Dataran aluvial subur di antara Sungai Tigris dan Efrat yang melahirkan peradaban tulis-menulis dan kota-kota kuno paling awal.",
    periods: ["Era Para Rasul"],
    description:
      "Kawasan sungai Tigris dan Efrat yang dikaitkan oleh banyak literatur sejarah dengan latar awal dakwah Nabi Nuh AS serta kelahiran dan awal risalah Nabi Ibrahim AS sebelum hijrah ke Syam.",
    references: [
      {
        source: "QS. Al-Baqarah (2): 258 & QS. Al-Anbiya (21): 51–70",
        type: "Al-Qur'an",
        note: "Perdebatan tauhid Nabi Ibrahim AS dan hijrahnya menuju negeri yang diberkahi.",
      },
      {
        source: "Tarikh ath-Thabari & Qashashul Anbiya' (Ibnu Katsir)",
        type: "Literatur Sejarah",
        note: "Riwayat sejarah mengenai keterkaitan Babilonia/Iraq dengan awal kehidupan Nabi Nuh dan Ibrahim AS.",
      },
      {
        source: "Mu'jam al-Buldan (Yaqut al-Hamawi)",
        type: "Geografi",
        note: "Deskripsi letak Babilonia kuno di antara aliran Sungai Tigris dan Efrat.",
      },
    ],
    relatedProphetIds: ["nuh", "ibrahim", "dzulkifli"],
    relatedSirahIds: [],
  },
  {
    id: "niniveh",
    name: "Niniveh (Ninawa)",
    ancientName: "Ninawa",
    regionLabel: "Mesopotamia Utara",
    x: 525,
    y: 162,
    lat: 36.3594,
    lng: 43.1528,
    coordinatePrecision: "Situs terverifikasi",
    coordinateNote:
      "Titik merujuk pada situs arkeologis kota kuno Niniveh di tepi timur Sungai Tigris (seberang Mosul modern).",
    historicalRegion: "Wilayah Asyur kuno / Ninawa di hulu Sungai Tigris",
    modernAdmin: "Kegubernuran Ninawa (dekat Mosul), Republik Irak (batas modern)",
    geographyNote:
      "Tepi Sungai Tigris di utara Mesopotamia yang dahulu merupakan kota besar dan pusat peradaban Asyur.",
    periods: ["Era Para Rasul"],
    description:
      "Kota berpenduduk besar (seratus ribu atau lebih menurut Al-Qur'an) tempat Nabi Yunus AS diutus dan seluruh kaumnya bertobat setelah menyadari peringatan wahyu.",
    references: [
      {
        source: "QS. Yunus (10): 98 & QS. Ash-Shaffat (37): 139–148",
        type: "Al-Qur'an",
        note: "Kisah pertobatan kaum Yunus AS dan jumlah penduduk negeri tersebut.",
      },
      {
        source: "Tafsir Ath-Thabari & Ibnu Katsir",
        type: "Literatur Sejarah",
        note: "Identifikasi tradisional negeri kaum Yunus AS sebagai Ninawa di tanah Mosul.",
      },
    ],
    relatedProphetIds: ["yunus"],
    relatedSirahIds: [],
  },
  {
    id: "syam",
    name: "Negeri Syam (Levant)",
    ancientName: "Bilad asy-Syam / Damaskus",
    regionLabel: "Utara Jazirah Arab",
    x: 416,
    y: 235,
    lat: 33.5138,
    lng: 36.2765,
    coordinatePrecision: "Titik rujukan kawasan luas",
    coordinateNote:
      "Titik merujuk pada Damaskus sebagai pusat historis utama Syam. Negeri Syam klasik mencakup wilayah jauh lebih luas dari satu kota.",
    historicalRegion: "Bilad asy-Syam (membentang dari selatan Anatolia hingga perbatasan Hijaz)",
    modernAdmin: "Meliputi Suriah, Lebanon, Yordania, dan Palestina modern (titik di Damaskus)",
    geographyNote:
      "Kawasan subur di sisi timur Laut Mediterania dengan pegunungan, oasis Damaskus, dan jalur perdagangan strategis menuju Hijaz dan Mesopotamia.",
    periods: ["Era Para Rasul", "Pra-Kenabian"],
    description:
      "Jalur perdagangan kuno yang dilintasi kafilah Quraisy—termasuk perjalanan niaga masa remaja Nabi Muhammad ﷺ—serta kawasan luas dakwah Nabi Luth, Ayyub, Ilyas, dan Ilyasa' AS.",
    references: [
      {
        source: "QS. Quraisy (106): 2 & QS. Al-Anbiya (21): 71",
        type: "Al-Qur'an",
        note: "Tradisi perjalanan niaga musim panas Quraisy ke Syam serta keberkahan kawasan Syam.",
      },
      {
        source: "Shahih al-Bukhari & Sirah Ibnu Hisyam",
        type: "Literatur Sejarah",
        note: "Catatan perjalanan kafilah Quraisy dan hubungan geografis Makkah–Syam.",
      },
      {
        source: "Mu'jam al-Buldan (Yaqut al-Hamawi)",
        type: "Geografi",
        note: "Pembatasan tradisional wilayah Bilad asy-Syam dalam geografi Islam klasik.",
      },
    ],
    relatedProphetIds: ["luth", "ayyub", "ilyas", "ilyasa", "muhammad"],
    relatedSirahIds: ["sirah-04"],
  },
  {
    id: "madyan",
    name: "Madyan",
    ancientName: "Madyan / Al-Bad'",
    regionLabel: "Barat Laut Jazirah Arab",
    x: 382,
    y: 266,
    lat: 28.4969,
    lng: 35.0189,
    coordinatePrecision: "Titik pasti masih diperdebatkan",
    coordinateNote:
      "Titik merujuk pada oasis Al-Bad' di timur Teluk Aqaba yang umum dikaitkan dengan Madyan kuno; batas wilayah Madyan dalam sejarah mencakup sisi timur Teluk Aqaba hingga selatan Yordania.",
    historicalRegion: "Madyan — koridor utara Hijaz dan timur Teluk Aqaba",
    modernAdmin: "Provinsi Tabuk (Al-Bad'), Kerajaan Arab Saudi (batas modern)",
    geographyNote:
      "Kawasan oasis di jalur persimpangan Mesir, Sinai, Hijaz, dan Syam selatan yang memiliki sumber air serta tebing batu pasir.",
    periods: ["Era Para Rasul"],
    description:
      "Kawasan niaga kuno tempat Nabi Syu'aib AS menyerukan tauhid serta kejujuran takaran dan timbangan, sekaligus tempat Nabi Musa AS sempat berlindung dan berkeluarga sebelum kembali ke Mesir.",
    references: [
      {
        source: "QS. Hud (11): 84–95 & QS. Al-Qashash (28): 22–28",
        type: "Al-Qur'an",
        note: "Dakwah Nabi Syu'aib kepada penduduk Madyan dan kedatangan Nabi Musa AS ke mata air Madyan.",
      },
      {
        source: "Mu'jam al-Buldan & Tafsir Ibnu Katsir",
        type: "Geografi",
        note: "Penempatan geografis Madyan di jalur antara Hijaz utara, Mesir, dan Syam.",
      },
    ],
    relatedProphetIds: ["syuaib", "musa"],
    relatedSirahIds: [],
  },
  {
    id: "al-hijr",
    name: "Al-Hijr (Mada'in Salih)",
    ancientName: "Hegra / Mada'in Salih",
    regionLabel: "Hijaz Utara",
    x: 422,
    y: 292,
    lat: 26.7889,
    lng: 37.9531,
    coordinatePrecision: "Situs terverifikasi",
    coordinateNote:
      "Titik merujuk pada situs arkeologis Al-Hijr (Hegra / Mada'in Salih) di dekat Al-Ula, situs Warisan Dunia UNESCO (WGS84).",
    historicalRegion: "Al-Hijr — kawasan kaum Tsamud di jalur perdagangan Hijaz–Syam",
    modernAdmin: "Provinsi Madinah (Al-Ula), Kerajaan Arab Saudi (batas modern)",
    geographyNote:
      "Lembah oasis gurun yang dikelilingi formasi tebing batu pasir merah tempat pahatan arsitektur kuno bertahan hingga kini.",
    periods: ["Era Para Rasul"],
    description:
      "Kawasan yang dikaitkan dalam literatur Islam dengan kaum Tsamud dan dakwah Nabi Shalih AS. Dalam perjalanan Tabuk, Rasulullah ﷺ mengingatkan para sahabat agar mengambil pelajaran sejarah dari tempat ini.",
    references: [
      {
        source: "QS. Al-Hijr (15): 80–84 & QS. Al-A'raf (7): 73–79",
        type: "Al-Qur'an",
        note: "Keterangan mengenai penduduk Al-Hijr yang memahat hunian dari bukit batu.",
      },
      {
        source: "Shahih al-Bukhari (Kisah Al-Hijr)",
        type: "Hadis",
        note: "Nasihat Nabi Muhammad ﷺ saat melintasi kawasan Al-Hijr menuju Tabuk.",
      },
      {
        source: "Sirah Ibnu Hisyam & Arkeologi Hegra",
        type: "Geografi",
        note: "Identifikasi lokasi Al-Hijr di utara Madinah pada jalur kuno Hijaz–Syam.",
      },
    ],
    relatedProphetIds: ["shalih"],
    relatedSirahIds: [],
  },
  {
    id: "arab-selatan",
    name: "Al-Ahqaf (Arab Selatan)",
    ancientName: "Hadramaut / Kawasan Saba'",
    regionLabel: "Jazirah Arab Selatan",
    x: 560,
    y: 472,
    lat: 15.9444,
    lng: 48.7917,
    coordinatePrecision: "Titik rujukan kawasan luas",
    coordinateNote:
      "Titik merujuk pada kawasan lembah Hadramaut di Yaman. Penempatan persis Iram/Al-Ahqaf tidak ditetapkan sebagai satu titik koordinat tunggal oleh wahyu maupun kesepakatan arkeologis.",
    historicalRegion: "Al-Ahqaf (Hadramaut) dan kawasan tradisi Arab selatan kuno (Saba')",
    modernAdmin: "Kegubernuran Hadramaut, Republik Yaman (batas modern)",
    geographyNote:
      "Paduan lembah-lembah oasis besar di tepi selatan gurun Rub' al-Khali dan jalur perniagaan kemenyan menuju pesisir Samudra Hindia.",
    periods: ["Era Para Rasul"],
    description:
      "Kawasan selatan Jazirah Arab yang dalam tafsir klasik umumnya dikaitkan dengan negeri kaum 'Ad (dakwah Nabi Hud AS), serta tidak jauh dari pusat peradaban kuno Saba' pada era Nabi Sulaiman AS.",
    references: [
      {
        source: "QS. Al-Ahqaf (46): 21 & QS. Saba' (34): 15",
        type: "Al-Qur'an",
        note: "Penyebutan Al-Ahqaf pada kisah kaum 'Ad dan negeri Saba' di selatan Arab.",
      },
      {
        source: "Tafsir Ibnu Katsir & Ath-Thabari",
        type: "Literatur Sejarah",
        note: "Penjelasan mayoritas mufasir tentang letak Al-Ahqaf di sekitar Hadramaut, Yaman.",
      },
    ],
    relatedProphetIds: ["hud", "sulaiman"],
    relatedSirahIds: [],
  },
];
