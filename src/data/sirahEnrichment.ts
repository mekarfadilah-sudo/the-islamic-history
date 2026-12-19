import type { SirahEnrichment } from "./types";

/**
 * Structured academic enrichment for all 21 Sirah Nabawiyyah chapters.
 * Keyed strictly by existing SirahChapter IDs (sirah-01 .. sirah-21).
 * Separates Quran, Hadith (with explicit grading basis), Historical Literature
 * (with identifiable authors), approximate date markers, and disputed views.
 */
export const SIRAH_ENRICHMENT: Record<string, SirahEnrichment> = {
  "sirah-01": {
    isApproximateDate: true,
    eventTimeline: [
      { marker: "Periode Pra-Islam", event: "Tradisi kafilah dagang Quraisy menghubungkan Yaman dan Syam secara musiman.", basis: "Al-Qur'an" },
      { marker: "Pra-570 M (perkiraan)", event: "Pergeseran keyakinan sebagian masyarakat Arab menuju penyembahan berhala di sekitar Ka'bah.", basis: "Literatur Sirah" },
      { marker: "Pra-570 M", event: "Munculnya kelompok pencari tauhid murni (kaum Hanif) yang menolak praktik syirik.", basis: "Literatur Sirah" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Kitab Manaqib al-Anshar)",
        grading: "Sahih (Shahih al-Bukhari)",
        note: "Menyinggung keberadaan tokoh-tokoh yang menjauhi penyembahan berhala sebelum turunnya Islam (seperti Zaid bin Amr bin Nufail).",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Nabawiyyah",
        author: "Ibnu Hisyam (w. 218 H) dari Ibnu Ishaq",
        verification: "Mayoritas Ulama",
        note: "Merinci struktur kabilah Quraisy serta tradisi keagamaan Arab pra-Islam.",
      },
      {
        source: "Ar-Rahiq al-Makhtum",
        author: "Shafiyyurrahman al-Mubarakfuri",
        verification: "Mayoritas Ulama",
        note: "Pemetaan kondisi geopolitik Romawi–Persia, ekonomi, dan sosial Arab abad ke-6 M.",
      },
    ],
    disputedReports: [
      "Tahun pasti masuknya berhala pertama oleh Amr bin Luhay ke Makkah tidak memiliki penanggalan tunggal yang disepakati secara presisi.",
      "Praktik penguburan anak perempuan hidup-hidup tidak merata di semua kabilah, melainkan terjadi pada sebagian suku tertentu.",
    ],
    relatedChapterIds: ["sirah-02", "sirah-04"],
    lessons: [
      "Masyarakat dapat memiliki kemajuan bahasa dan niaga namun tetap rapuh tanpa keadilan sosial.",
      "Misi Islam datang memperbaiki penyimpangan moral sambil tetap menghormati nilai baik yang sudah ada seperti memuliakan tamu.",
    ],
  },
  "sirah-02": {
    isApproximateDate: true,
    eventTimeline: [
      { marker: "±570/571 M (perkiraan)", event: "Kegagalan pasukan bergajah Abrahah menyerang Ka'bah pada Tahun Gajah.", basis: "Al-Qur'an" },
      { marker: "Hari Senin, Rabi'ul Awwal", event: "Kelahiran Nabi Muhammad ﷺ di Makkah dalam keadaan yatim.", basis: "Hadis" },
      { marker: "Pasca-kelahiran", event: "Abdul Muthalib membawa cucunya ke Ka'bah dan menamainya Muhammad.", basis: "Literatur Sirah" },
    ],
    hadithReferences: [
      {
        source: "Shahih Muslim (Kitab ash-Shiyam)",
        grading: "Sahih (Shahih Muslim)",
        note: "Ketika ditanya tentang puasa hari Senin, Nabi ﷺ menjawab: 'Itulah hari aku dilahirkan dan hari aku menerima wahyu.'",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Nabawiyyah",
        author: "Ibnu Hisyam",
        verification: "Mayoritas Ulama",
        note: "Rincian silsilah Bani Hasyim hingga Nabi Ismail AS dan peran Abdul Muthalib.",
      },
      {
        source: "Ar-Rahiq al-Makhtum",
        author: "Shafiyyurrahman al-Mubarakfuri",
        verification: "Mayoritas Ulama",
        note: "Kajian kalender astronomi modern yang cenderung memilih 9 Rabi'ul Awwal Tahun Gajah (estimasi April 571 M).",
      },
    ],
    disputedReports: [
      "Tanggal pasti kelahiran diperdebatkan para sejarawan (populer 12 Rabi'ul Awwal menurut sebagian ulama klasik; 9 Rabi'ul Awwal menurut kajian falak sebagian peneliti modern). Hari Senin ditetapkan hadis sahih.",
      "Tahun Gajah umumnya diperkirakan bertepatan dengan 570 atau 571 M.",
    ],
    relatedChapterIds: ["sirah-01", "sirah-03"],
    lessons: [
      "Keterbatasan kondisi keluarga (lahir yatim) tidak menghalangi lahirnya pribadi yang mengubah sejarah dunia.",
      "Kejujuran akademik mengharuskan kita membedakan hari yang pasti (Senin) dari perkiraan tanggal bulan.",
    ],
  },
  "sirah-03": {
    isApproximateDate: true,
    eventTimeline: [
      { marker: "Usia 0–4 tahun (perkiraan)", event: "Masa penyusuan dan pengasuhan di pedalaman Bani Sa'd oleh Halimah as-Sa'diyah.", basis: "Literatur Sirah" },
      { marker: "Usia ±6 tahun (perkiraan)", event: "Wafatnya ibunda Aminah di Abwa' sepulang berziarah dari Yatsrib.", basis: "Literatur Sirah" },
      { marker: "Usia ±8 tahun (perkiraan)", event: "Wafatnya kakek Abdul Muthalib; amanah pengasuhan diteruskan kepada Abu Thalib.", basis: "Literatur Sirah" },
    ],
    hadithReferences: [
      {
        source: "Shahih Muslim (Kitab al-Iman)",
        grading: "Sahih (Shahih Muslim)",
        note: "Menyebut peristiwa pembelahan dada (syaqqush shadr) yang dialami Nabi Muhammad ﷺ saat masih kecil di lingkungan Bani Sa'd.",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Nabawiyyah",
        author: "Ibnu Hisyam",
        verification: "Mayoritas Ulama",
        note: "Mencatat tradisi penyusuan pedalaman dan pengasuhan hangat dari Abu Thalib serta Ummu Aiman.",
      },
      {
        source: "Al-Bidayah wan-Nihayah",
        author: "Ibnu Katsir",
        verification: "Mayoritas Ulama",
        note: "Ulasan urutan wafatnya ayah, ibu, dan kakek beliau beserta keterangan usia perkiraan.",
      },
    ],
    disputedReports: [
      "Rincian durasi tinggal bersama Halimah (4 atau 5 tahun) memiliki variasi ringan dalam literatur sirah.",
    ],
    relatedChapterIds: ["sirah-02", "sirah-04"],
    lessons: [
      "Pengalaman kehilangan sejak kecil menumbuhkan empati mendalam Rasulullah ﷺ terhadap anak yatim dan kaum lemah.",
      "Kualitas bahasa, kedisiplinan, dan kasih sayang keluarga membentuk karakter kepemimpinan sejak dini.",
    ],
  },
  "sirah-04": {
    isApproximateDate: true,
    eventTimeline: [
      { marker: "Masa remaja (perkiraan)", event: "Menggembalakan kambing milik penduduk Makkah untuk membantu ekonomi keluarga.", basis: "Hadis" },
      { marker: "Usia ±20 tahun (perkiraan)", event: "Menghadiri perjanjian keadilan sosial Hilful Fudhul di Makkah.", basis: "Literatur Sirah" },
      { marker: "Usia ±35 tahun (perkiraan)", event: "Menyelesaikan sengketa peletakan Hajar Aswad saat pemugaran Ka'bah.", basis: "Literatur Sirah" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Kitab al-Ijarah)",
        grading: "Sahih (Shahih al-Bukhari)",
        note: "Sabda Nabi ﷺ bahwa tidak ada nabi yang diutus Allah melainkan ia pernah menggembalakan kambing.",
      },
      {
        source: "Musnad Ahmad (dinilai kuat oleh sejumlah ulama)",
        grading: "Riwayat Sirah / Hadis dengan catatan penilaian sanad",
        note: "Kenangan Rasulullah ﷺ tentang Hilful Fudhul yang tetap akan beliau penuhi seandainya diajak kembali pada masa Islam.",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Nabawiyyah",
        author: "Ibnu Hisyam",
        verification: "Mayoritas Ulama",
        note: "Merekam gelar Al-Amin serta solusi kain pembawa Hajar Aswad yang mencegah perang antarkabilah.",
      },
    ],
    disputedReports: [
      "Kisah pertemuan remaja Muhammad dengan pendeta Bahira di Bushra (Syam) memiliki penilaian beragam di antara para ahli hadis dan sejarawan terkait kekuatan sanad serta tambahan detailnya.",
    ],
    relatedChapterIds: ["sirah-03", "sirah-05"],
    lessons: [
      "Reputasi kejujuran dibangun bertahun-tahun sebelum seseorang mengemban amanah besar.",
      "Solusi adil dan inklusif dapat meredakan konflik harga diri antarkelompok.",
    ],
  },
  "sirah-05": {
    isApproximateDate: true,
    eventTimeline: [
      { marker: "±595 M (perkiraan)", event: "Mengelola kafilah dagang Khadijah menuju Syam bersama Maisarah.", basis: "Literatur Sirah" },
      { marker: "±595 M (perkiraan)", event: "Akad pernikahan dengan Khadijah binti Khuwailid di Makkah.", basis: "Literatur Sirah" },
      { marker: "595–619 M", event: "Kehidupan rumah tangga harmonis lebih dari 25 tahun hingga wafatnya Khadijah.", basis: "Hadis" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Kitab Manaqib al-Anshar)",
        grading: "Sahih (Shahih al-Bukhari)",
        note: "Kesaksian Rasulullah ﷺ: 'Ia beriman kepadaku saat manusia mengingkariku, membenarkanku saat mereka mendustakanku, dan membantuku dengan hartanya.'",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Nabawiyyah",
        author: "Ibnu Hisyam",
        verification: "Mayoritas Ulama",
        note: "Ulasan peran Khadijah sebagai saudagar terhormat dan latar pernikahan beliau dengan Nabi ﷺ.",
      },
      {
        source: "Ath-Thabaqat al-Kubra",
        author: "Ibnu Sa'd",
        verification: "Riwayat dengan Catatan",
        note: "Menghimpun beberapa variasi riwayat mengenai usia Khadijah saat menikah.",
      },
    ],
    disputedReports: [
      "Usia Khadijah saat menikah yang paling populer adalah 40 tahun, namun sebagian peneliti sejarah merujuk riwayat Ibnu Sa'd dan al-Hakim yang mencatat kemungkinan 28 tahun. Tidak ada nash wahyu yang memastikan angkanya.",
    ],
    relatedChapterIds: ["sirah-04", "sirah-06", "sirah-11"],
    lessons: [
      "Kemitraan rumah tangga yang sehat dibangun atas rasa hormat, kejujuran, dan saling menguatkan dalam kebaikan.",
    ],
  },
  "sirah-06": {
    isApproximateDate: true,
    eventTimeline: [
      { marker: "Menjelang 610 M", event: "Kebiasaan menyendiri (tahannuts) di Gua Hira pada bulan Ramadhan.", basis: "Hadis" },
      { marker: "Ramadhan ±610 M (perkiraan)", event: "Malaikat Jibril menyampaikan lima ayat pertama Surah Al-'Alaq.", basis: "Al-Qur'an" },
      { marker: "Pasca-wahyu pertama", event: "Khadijah menenangkan Nabi ﷺ dan mempertemukannya dengan Waraqah bin Naufal.", basis: "Hadis" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Kitab Bad'il Wahyi)",
        grading: "Sahih (Muttafaq 'Alaih)",
        note: "Riwayat utama dari Aisyah radhiyallahu 'anha mengenai kronologi Gua Hira, ketenangan Khadijah, dan kesaksian Waraqah.",
      },
    ],
    literatureReferences: [
      {
        source: "Fathul Bari",
        author: "Ibnu Hajar al-Asqalani",
        verification: "Disepakati",
        note: "Syarah mendalam atas hadis permulaan wahyu dan urutan ayat pertama yang turun.",
      },
    ],
    disputedReports: [
      "Malam tanggal pasti turunnya wahyu pertama di bulan Ramadhan (sering diperingati 17 Ramadhan atau salah satu malam ganjil sepuluh akhir) memiliki ragam pendapat di kalangan ulama.",
    ],
    relatedChapterIds: ["sirah-05", "sirah-07"],
    lessons: [
      "Peradaban Islam dimulai dengan perintah membaca ('Iqra'), menandai pentingnya ilmu dan perenungan.",
      "Dukungan pasangan yang bijak menjadi penopang utama saat menghadapi tanggung jawab besar.",
    ],
  },
  "sirah-07": {
    isApproximateDate: true,
    eventTimeline: [
      { marker: "±610–622 M (perkiraan)", event: "Tiga belas tahun pembinaan tauhid, akhlak, dan kesabaran batin di Makkah.", basis: "Al-Qur'an" },
      { marker: "Berlangsung bertahap", event: "Turunnya surah-surah Makkiyah yang menguatkan keimanan dan kisah para nabi terdahulu.", basis: "Al-Qur'an" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Kitab Manaqib al-Anshar)",
        grading: "Sahih (Shahih al-Bukhari)",
        note: "Menyebut lama tinggal Nabi ﷺ di Makkah setelah menerima wahyu (sekitar 13 tahun).",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Nabawiyyah",
        author: "Ibnu Hisyam",
        verification: "Disepakati",
        note: "Gambaran tahap dakwah periode Makkah dan karakteristik generasi pertama Muslimin.",
      },
    ],
    disputedReports: [
      "Beberapa riwayat menyebut periode Makkah 10 atau 13 tahun; para ulama menyelaraskan bahwa 10 tahun merujuk masa dakwah terbuka secara intensif, sedangkan keseluruhan masa kenabian di Makkah adalah 13 tahun.",
    ],
    relatedChapterIds: ["sirah-06", "sirah-08", "sirah-09"],
    lessons: [
      "Perubahan sosial yang bertahan lama selalu dimulai dari pembentukan karakter batin dan nilai moral.",
    ],
  },
  "sirah-08": {
    isApproximateDate: true,
    eventTimeline: [
      { marker: "±610–613 M (3 tahun awal)", event: "Dakwah personal rahasia dan pembinaan di Darul Arqam (Assabiqunal Awwalun).", basis: "Literatur Sirah" },
      { marker: "±613 M (perkiraan)", event: "Perintah memberi peringatan kepada kerabat dekat dan kemudian masyarakat luas.", basis: "Al-Qur'an" },
      { marker: "Pasca-perintah terbuka", event: "Seruan terbuka di Bukit Shafa dan penentangan langsung dari Abu Lahab.", basis: "Hadis" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Kitab Tafsir Surah Asy-Syu'ara & Al-Masad)",
        grading: "Sahih (Muttafaq 'Alaih)",
        note: "Dialog Nabi ﷺ dengan penduduk Makkah di Bukit Shafa dan turunnya Surah Al-Masad.",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Nabawiyyah",
        author: "Ibnu Hisyam",
        verification: "Mayoritas Ulama",
        note: "Daftar perintis awal (Assabiqunal Awwalun) dan peran rumah Arqam bin Abi al-Arqam.",
      },
    ],
    disputedReports: [
      "Urutan persis siapa yang pertama masuk Islam setelah Khadijah dibahas secara harmonis oleh ulama: Abu Bakar (laki-laki dewasa merdeka pertama), Ali (kalangan anak/pemuda pertama), dan Zaid bin Haritsah (mantan budak pertama).",
    ],
    relatedChapterIds: ["sirah-07", "sirah-09"],
    lessons: [
      "Strategi dakwah membutuhkan kebijaksanaan bertahap—membangun fondasi yang kuat sebelum meluas ke ruang publik.",
    ],
  },
  "sirah-09": {
    isApproximateDate: true,
    eventTimeline: [
      { marker: "±613–616 M", event: "Ejekan, propaganda, dan tawaran kompromi jabatan/harta dari elite Quraisy.", basis: "Al-Qur'an" },
      { marker: "±614–616 M", event: "Penyiksaan terhadap sahabat rentan seperti Bilal bin Rabah dan keluarga Yasir.", basis: "Hadis" },
      { marker: "±616–619 M (perkiraan)", event: "Pemboikotan sosial dan ekonomi terhadap Bani Hasyim di Syi'b Abi Thalib.", basis: "Literatur Sirah" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Kitab al-Maghazi)",
        grading: "Sahih (Shahih al-Bukhari)",
        note: "Isyarat beratnya penderitaan dan keteguhan kaum Muslimin di lembah Makkah serta doa agar para sahabat tabah.",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Nabawiyyah",
        author: "Ibnu Hisyam",
        verification: "Mayoritas Ulama",
        note: "Rincian kesyahidan Sumayyah binti Khayyath dan pembatalan piagam boikot Bani Hasyim.",
      },
    ],
    disputedReports: [
      "Sebagian sejarawan memperkirakan pemboikotan berlangsung dua hingga tiga tahun; tidak semua teks mencatat bulan awal dan akhir secara identik.",
    ],
    relatedChapterIds: ["sirah-08", "sirah-10", "sirah-11"],
    lessons: [
      "Menolak kekerasan dengan keteguhan moral membuktikan kekuatan prinsip lebih abadi daripada intimidasi kekuasaan.",
    ],
  },
  "sirah-10": {
    isApproximateDate: true,
    eventTimeline: [
      { marker: "±615 M (Tahun ke-5 kenabian)", event: "Gelombang pertama hijrah belasan sahabat menyeberangi Laut Merah ke Habasyah.", basis: "Literatur Sirah" },
      { marker: "±615–616 M", event: "Gelombang kedua lebih besar di bawah kepemimpinan Ja'far bin Abi Thalib.", basis: "Literatur Sirah" },
      { marker: "Di istana Aksum", event: "Pidato Ja'far bin Abi Thalib membacakan Surah Maryam; Raja Najasyi menolak ekstradisi.", basis: "Hadis" },
    ],
    hadithReferences: [
      {
        source: "Musnad Ahmad (riwayat Ummu Salamah)",
        grading: "Hasan/Sahih menurut banyak ahli hadis (dengan catatan perbedaan pada sebagian redaksi)",
        note: "Kisah rinci dialog Ja'far bin Abi Thalib bersama Raja Najasyi mengenai ajaran Islam dan Nabi Isa AS.",
      },
      {
        source: "Shahih al-Bukhari & Muslim",
        grading: "Sahih (Muttafaq 'Alaih)",
        note: "Salat gaib yang dilaksanakan Rasulullah ﷺ saat wafatnya Raja Najasyi (Ashhamah).",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Nabawiyyah",
        author: "Ibnu Hisyam",
        verification: "Mayoritas Ulama",
        note: "Daftar nama muhajirin ke Habasyah gelombang pertama dan kedua.",
      },
    ],
    disputedReports: [
      "Jumlah pasti peserta gelombang pertama dan kedua memiliki variasi kecil (sekitar 11–16 orang pada gelombang pertama; 80-an pada gelombang kedua).",
    ],
    relatedChapterIds: ["sirah-09", "sirah-14"],
    lessons: [
      "Keadilan seorang pemimpin melampaui batas perbedaan agama dan melindungi hak-hak kemanusiaan.",
      "Komunikasi lintas iman yang santun dan jujur mampu meruntuhkan prasangka.",
    ],
  },
  "sirah-11": {
    isApproximateDate: true,
    eventTimeline: [
      { marker: "±619 M (Tahun ke-10 kenabian)", event: "Wafatnya Abu Thalib dan Khadijah binti Khuwailid dalam waktu berdekatan.", basis: "Literatur Sirah" },
      { marker: "±619–620 M (perkiraan)", event: "Perjalanan dakwah menuju Thaif dan penolakan keras oleh tokoh Bani Tsaqif.", basis: "Hadis" },
      { marker: "Perjalanan pulang dari Thaif", event: "Doa pengampunan bagi keturunan Thaif dan pertemuan singkat dengan Addas.", basis: "Hadis" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari & Muslim (Kitab Bad'il Khalq)",
        grading: "Sahih (Muttafaq 'Alaih)",
        note: "Kesaksian Nabi ﷺ bahwa hari di Thaif lebih berat daripada Uhud, dan doa beliau menolak kehancuran penduduk Thaif.",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Nabawiyyah",
        author: "Ibnu Hisyam",
        verification: "Mayoritas Ulama",
        note: "Kisah Addas dari Niniveh (negeri Nabi Yunus AS) dan jaminan keamanan Muth'im bin Adi saat Nabi masuk kembali ke Makkah.",
      },
    ],
    disputedReports: [
      "Selang waktu antara wafatnya Abu Thalib dan Khadijah tercatat berbeda (mulai dari tiga hari hingga beberapa bulan) dalam kitab sirah klasik.",
    ],
    relatedChapterIds: ["sirah-05", "sirah-12"],
    lessons: [
      "Puncak kedukaan bukan alasan untuk membalas kebencian dengan kebencian; harapan bagi generasi masa depan jauh lebih mulia.",
    ],
  },
  "sirah-12": {
    isApproximateDate: true,
    eventTimeline: [
      { marker: "±620–621 M (sebelum Hijrah)", event: "Perjalanan malam (Isra) dari Masjidil Haram ke Masjidil Aqsa di Al-Quds.", basis: "Al-Qur'an" },
      { marker: "Malam yang sama", event: "Kenaikan (Mikraj) melewati lapisan langit dan pertemuan dengan para nabi terdahulu.", basis: "Hadis" },
      { marker: "Puncak Mikraj", event: "Penetapan kewajiban salat lima waktu secara langsung.", basis: "Hadis" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari & Muslim (Kitab ash-Shalah)",
        grading: "Sahih (Muttafaq 'Alaih)",
        note: "Riwayat mutawatir mengenai pertemuan dengan nabi-nabi sebelumnya dan keringanan jumlah salat dari lima puluh menjadi lima waktu.",
      },
    ],
    literatureReferences: [
      {
        source: "Tafsir Ibnu Katsir (Al-Isra: 1)",
        author: "Ibnu Katsir",
        verification: "Disepakati",
        note: "Menghimpun jalur riwayat Isra Mikraj dan menegaskan perbedaan pendapat tentang tanggal bulannya.",
      },
    ],
    disputedReports: [
      "Bulan dan tanggal pasti Isra Mikraj tidak disepakati secara mutlak oleh ulama klasik (sebagian menyebut Rabi'ul Awwal, Ramadhan, Syawwal, atau 27 Rajab).",
      "Mayoritas ulama meyakini Isra Mikraj terjadi dengan ruh dan jasad sekaligus dalam keadaan sadar.",
    ],
    relatedChapterIds: ["sirah-11", "sirah-13"],
    lessons: [
      "Salat lima waktu merupakan hadiah spiritual tertinggi untuk menjaga hubungan langsung hamba dengan Allah di tengah beratnya kehidupan.",
    ],
  },
  "sirah-13": {
    isApproximateDate: false,
    eventTimeline: [
      { marker: "621 M (Musim Haji)", event: "Baiat Aqabah Pertama bersama 12 tokoh dari Yatsrib (suku Aus dan Khazraj).", basis: "Hadis" },
      { marker: "621–622 M", event: "Pengutusan Mush'ab bin Umair sebagai guru pertama yang mendamaikan Yatsrib.", basis: "Literatur Sirah" },
      { marker: "622 M (Musim Haji)", event: "Baiat Aqabah Kedua bersama 73 laki-laki dan 2 perempuan serta pemilihan 12 wakil (Nuqaba').", basis: "Literatur Sirah" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Kitab al-Iman)",
        grading: "Sahih (Muttafaq 'Alaih)",
        note: "Teks janji setia (baiat) dari Ubadah bin ash-Shamit tentang tidak menyekutukan Allah, tidak mencuri, dan berkata benar.",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Nabawiyyah",
        author: "Ibnu Hisyam",
        verification: "Disepakati",
        note: "Rincian peran Mush'ab bin Umair, Sa'd bin Mu'adz, dan jaminan keamanan menjelang Hijrah.",
      },
    ],
    disputedReports: [
      "Tidak terdapat perbedaan besar mengenai urutan kedua baiat; hanya rincian nama beberapa peserta Aqabah Kedua yang memiliki variasi ejaan di antara sejarawan.",
    ],
    relatedChapterIds: ["sirah-12", "sirah-14"],
    lessons: [
      "Perubahan strategis membutuhkan persiapan pendidikan (seperti peran Mush'ab bin Umair) sebelum lahirnya kepemimpinan baru.",
    ],
  },
  "sirah-14": {
    isApproximateDate: false,
    eventTimeline: [
      { marker: "622 M (Shafar–Rabi'ul Awwal 1 H)", event: "Rencana jahat Quraisy, pengembalian amanah melalui Ali, dan berangkat bersama Abu Bakar.", basis: "Literatur Sirah" },
      { marker: "3 malam", event: "Berlindung di Gua Tsur dengan dukungan Asma' binti Abi Bakar dan Abdullah bin Abi Bakar.", basis: "Al-Qur'an" },
      { marker: "Rabi'ul Awwal 1 H", event: "Tiba di Quba lalu memasuki Yatsrib (Madinah al-Munawwarah).", basis: "Hadis" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Kitab Manaqib al-Anshar)",
        grading: "Sahih (Shahih al-Bukhari)",
        note: "Narasi terperinci perjalanan Hijrah bersama Abu Bakar, peran Asma', dan pemandu Abdullah bin Uraiqith.",
      },
    ],
    literatureReferences: [
      {
        source: "Ar-Rahiq al-Makhtum",
        author: "Shafiyyurrahman al-Mubarakfuri",
        verification: "Disepakati",
        note: "Pemetaan jalur pesisir Laut Merah yang dipilih untuk mengelabui pengejar dari Makkah.",
      },
    ],
    disputedReports: [
      "Tanggal pasti masuknya Nabi ke Madinah memiliki variasi beberapa hari di bulan Rabi'ul Awwal (estimasi September 622 M). Penetapan Hijrah sebagai awal kalender Islam dilakukan belakangan di era Khalifah Umar bin Khattab.",
    ],
    relatedChapterIds: ["sirah-13", "sirah-15"],
    lessons: [
      "Tawakal kepada Allah tidak pernah meniadakan perencanaan matang, manajemen risiko, dan kerja sama dengan orang tepercaya lintas keyakinan.",
    ],
  },
  "sirah-15": {
    isApproximateDate: false,
    eventTimeline: [
      { marker: "622 M (1 H)", event: "Pembangunan Masjid Nabawi sebagai pusat ibadah, ilmu, dan pelayanan umat.", basis: "Hadis" },
      { marker: "622–623 M (1 H)", event: "Persaudaraan nyata antara kaum Muhajirin dan Anshar.", basis: "Hadis" },
      { marker: "622–623 M (1 H)", event: "Penyusunan Piagam Madinah (Shahifatul Madinah) untuk warga majemuk.", basis: "Literatur Sirah" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Kitab al-Manaqib)",
        grading: "Sahih (Shahih al-Bukhari)",
        note: "Kisah pembangunan Masjid Nabawi dan persaudaraan antara Sa'd bin ar-Rabi' (Anshar) dengan Abdurrahman bin Auf (Muhajirin).",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Nabawiyyah",
        author: "Ibnu Hisyam",
        verification: "Disepakati",
        note: "Memuat teks historis lengkap Piagam Madinah yang mengatur hak dan tanggung jawab seluruh warga.",
      },
    ],
    disputedReports: [
      "Sebagian peneliti modern mendiskusikan apakah seluruh pasal Piagam Madinah ditulis sekaligus pada tahun 1 H atau disempurnakan dalam beberapa tahap perjanjian.",
    ],
    relatedChapterIds: ["sirah-14", "sirah-16"],
    lessons: [
      "Masyarakat kuat bertumpu pada ruang publik yang terbuka (masjid), solidaritas ekonomi, dan kesepakatan hukum yang adil bagi semua warga.",
    ],
  },
  "sirah-16": {
    isApproximateDate: false,
    eventTimeline: [
      { marker: "624 M (2 H)", event: "Perubahan arah kiblat ke Ka'bah dan Perang Badar Kubra (17 Ramadhan 2 H).", basis: "Al-Qur'an" },
      { marker: "625 M (3 H)", event: "Perang Uhud dan pelajaran besar mengenai kedisiplinan strategi.", basis: "Al-Qur'an" },
      { marker: "627 M (5 H)", event: "Perang Khandaq (Ahzab) dengan inovasi parit pertahanan atas saran Salman al-Farisi.", basis: "Al-Qur'an" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari & Muslim (Kitab al-Maghazi)",
        grading: "Sahih (Muttafaq 'Alaih)",
        note: "Rangkaian riwayat otentik mengenai Badar, Uhud, kesyahidan Hamzah, dan penggalian parit Khandaq.",
      },
    ],
    literatureReferences: [
      {
        source: "Al-Bidayah wan-Nihayah",
        author: "Ibnu Katsir",
        verification: "Disepakati",
        note: "Analisis sebab, jalannya peristiwa, serta evaluasi moral Al-Qur'an pasca-Badar, Uhud, dan Khandaq.",
      },
    ],
    disputedReports: [
      "Beberapa angka rincian jumlah pasukan Quraisy dan korban pada kitab tarikh memiliki selisih kecil yang wajar dalam catatan sejarah kuno.",
    ],
    relatedChapterIds: ["sirah-15", "sirah-17"],
    lessons: [
      "Kemenangan membutuhkan kerendahan hati, sementara kekalahan harus dihadapi dengan evaluasi jujur—bukan saling menyalahkan.",
      "Pemimpin yang bijak terbuka terhadap gagasan kreatif dari berbagai latar belakang (seperti Salman al-Farisi).",
    ],
  },
  "sirah-17": {
    isApproximateDate: false,
    eventTimeline: [
      { marker: "Dzulqa'dah 6 H (628 M)", event: "Keberangkatan damai sekitar 1.400 sahabat untuk melaksanakan umrah.", basis: "Hadis" },
      { marker: "Di Hudaibiyah", event: "Baiatur Ridhwan dan perundingan damai dengan Suhail bin Amr.", basis: "Al-Qur'an" },
      { marker: "6–8 H (628–630 M)", event: "Pengiriman surat diplomatik kepada penguasa Romawi, Persia, Mesir, dan Habasyah.", basis: "Hadis" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Kitab asy-Syurut)",
        grading: "Sahih (Shahih al-Bukhari)",
        note: "Kisah lengkap klausul Perjanjian Hudaibiyah serta nasihat cerdas Ummu Salamah radhiyallahu 'anha.",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Nabawiyyah",
        author: "Ibnu Hisyam",
        verification: "Disepakati",
        note: "Teks butir-butir perjanjian dan dampak lonjakan dakwah damai setelah Hudaibiyah.",
      },
    ],
    disputedReports: [
      "Redaksi rincian beberapa surat diplomatik kepada penguasa luar Jazirah Arab memiliki variasi kecil antar-riwayat, namun fakta pengirimannya sendiri disepakati luas.",
    ],
    relatedChapterIds: ["sirah-16", "sirah-18"],
    lessons: [
      "Gencatan senjata dan kesabaran diplomatik sering kali membuka kemenangan jauh lebih besar daripada konfrontasi.",
    ],
  },
  "sirah-18": {
    isApproximateDate: false,
    eventTimeline: [
      { marker: "630 M (8 H)", event: "Pelanggaran perjanjian Hudaibiyah oleh sekutu Quraisy terhadap Bani Khuza'ah.", basis: "Hadis" },
      { marker: "Ramadhan 8 H", event: "Pemasukan kota Makkah oleh ±10.000 sahabat dengan arahan menghindari pertumpahan darah.", basis: "Hadis" },
      { marker: "Di pelataran Ka'bah", event: "Pembersihan berhala, azan Bilal di atas Ka'bah, dan pengumuman amnesti umum.", basis: "Literatur Sirah" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari & Muslim (Kitab al-Maghazi)",
        grading: "Sahih (Muttafaq 'Alaih)",
        note: "Pesan pengamanan bagi siapa pun yang masuk Masjidil Haram, rumah Abu Sufyan, atau menutup pintu rumahnya sendiri.",
      },
    ],
    literatureReferences: [
      {
        source: "Sirah Nabawiyyah",
        author: "Ibnu Hisyam",
        verification: "Disepakati",
        note: "Deklarasi amnesti umum (Tulaqa') yang mengutip pemaafan Nabi Yusuf AS.",
      },
    ],
    disputedReports: [
      "Tidak ada perbedaan berarti mengenai tanggal utama (Ramadhan 8 H); sedikit variasi terdapat pada hitungan hari tepat saat pasukan memasuki kota (antara 17–20 Ramadhan).",
    ],
    relatedChapterIds: ["sirah-17", "sirah-19"],
    lessons: [
      "Ujian sejati sebuah karakter justru muncul ketika berada di puncak kemenangan: apakah memilih balas dendam atau memaafkan.",
    ],
  },
  "sirah-19": {
    isApproximateDate: false,
    eventTimeline: [
      { marker: "Dzulqa'dah 10 H (632 M)", event: "Keberangkatan Rasulullah ﷺ menuju Makkah untuk satu-satunya ibadah haji beliau.", basis: "Hadis" },
      { marker: "9 Dzulhijjah 10 H", event: "Khutbah Wada di Lembah Arafah dan turunnya Surah Al-Ma'idah ayat 3.", basis: "Al-Qur'an" },
      { marker: "Hari-hari Tasyriq", event: "Penguatan pesan persaudaraan kemanusiaan di Mina.", basis: "Hadis" },
    ],
    hadithReferences: [
      {
        source: "Shahih Muslim (Kitab al-Hajj — Hadis Jabir bin Abdillah)",
        grading: "Sahih (Shahih Muslim)",
        note: "Laporan terperinci tata cara Haji Wada serta inti Khutbah Wada tentang kesetaraan manusia dan perlindungan hak perempuan.",
      },
    ],
    literatureReferences: [
      {
        source: "Ar-Rahiq al-Makhtum",
        author: "Shafiyyurrahman al-Mubarakfuri",
        verification: "Disepakati",
        note: "Sintesis menyeluruh pokok-pokok pesan kemanusiaan pada Haji Perpisahan.",
      },
    ],
    disputedReports: [
      "Kalimat populer 'kutitipkan dua perkara: Al-Qur'an dan Sunahku / Itrahku' memiliki variasi redaksi antara riwayat Muslim (Kitabullah dan Ahlul Bait) dan al-Hakim/Malik (Kitabullah dan Sunah); keduanya dihimpun ulama sebagai saling melengkapi.",
    ],
    relatedChapterIds: ["sirah-18", "sirah-20"],
    lessons: [
      "Kemuliaan manusia tidak ditentukan ras, bangsa, atau harta, melainkan ketakwaan dan tanggung jawab moralnya.",
    ],
  },
  "sirah-20": {
    isApproximateDate: false,
    eventTimeline: [
      { marker: "Akhir Shafar 11 H", event: "Mulainya demam berat Rasulullah ﷺ dan penunjukan Abu Bakar mengimami salat.", basis: "Hadis" },
      { marker: "Senin, Rabi'ul Awwal 11 H (Juni 632 M)", event: "Wafatnya Rasulullah ﷺ di kamar Aisyah radhiyallahu 'anha di samping Masjid Nabawi.", basis: "Hadis" },
      { marker: "Pasca-wafat", event: "Pidato penguatan Abu Bakar ash-Shiddiq yang membacakan Surah Ali Imran ayat 144.", basis: "Al-Qur'an" },
    ],
    hadithReferences: [
      {
        source: "Shahih al-Bukhari (Kitab al-Maghazi)",
        grading: "Sahih (Shahih al-Bukhari)",
        note: "Detik-detik akhir kehidupan Rasulullah ﷺ, ketenangan beliau, dan pidato bersejarah Abu Bakar ash-Shiddiq.",
      },
    ],
    literatureReferences: [
      {
        source: "Al-Bidayah wan-Nihayah",
        author: "Ibnu Katsir",
        verification: "Disepakati",
        note: "Rangkuman hari-hari terakhir, pemakaman di kamar Aisyah, serta keteguhan para sahabat.",
      },
    ],
    disputedReports: [
      "Sebagian kecil sejarawan mencatat kemungkinan 1 atau 2 Rabi'ul Awwal sebagai tanggal tepat wafat berdasarkan perhitungan kalender astronomi, sedangkan pendapat yang paling masyhur adalah 12 Rabi'ul Awwal 11 H.",
    ],
    relatedChapterIds: ["sirah-19", "sirah-21"],
    lessons: [
      "Pengabdian kepada ajaran Allah harus lebih kokoh daripada ketergantungan emosional pada sosok manusia.",
    ],
  },
  "sirah-21": {
    isApproximateDate: false,
    eventTimeline: [
      { marker: "Warisan Wahyu", event: "Al-Qur'anul Karim yang terjaga otentisitasnya sebagai pedoman universal.", basis: "Al-Qur'an" },
      { marker: "Warisan Teladan", event: "Sunah dan akhlak Rasulullah ﷺ dalam keluarga, masyarakat, dan kepemimpinan.", basis: "Hadis" },
      { marker: "Sepanjang Sejarah", event: "Pertumbuhan peradaban ilmu, hukum, seni, dan nilai kasih sayang lintas benua.", basis: "Literatur Sirah" },
    ],
    hadithReferences: [
      {
        source: "Shahih Muslim (Kitab Shalat al-Musafirin)",
        grading: "Sahih (Shahih Muslim)",
        note: "Kesaksian Aisyah radhiyallahu 'anha ketika ditanya akhlak Nabi ﷺ: 'Akhlak beliau adalah Al-Qur'an.'",
      },
    ],
    literatureReferences: [
      {
        source: "Asy-Syama'il al-Muhammadiyah",
        author: "Imam at-Tirmidzi",
        verification: "Mayoritas Ulama",
        note: "Himpunan keterangan mengenai kesederhanaan, kelembutan, humor santun, dan keseharian Rasulullah ﷺ.",
      },
    ],
    disputedReports: [],
    relatedChapterIds: ["sirah-01", "sirah-20"],
    lessons: [
      "Mempelajari sejarah Nabi Muhammad ﷺ bertujuan meneladani kejujuran, kasih sayang, dan tanggung jawab beliau dalam kehidupan nyata hari ini.",
    ],
  },
};
