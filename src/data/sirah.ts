import type { SirahChapter } from "./types";

export const SIRAH_CHAPTERS: SirahChapter[] = [
  {
    id: "sirah-01",
    chapterNumber: 1,
    phase: "Pra-Kenabian",
    title: "Kondisi Masyarakat Arab Sebelum Islam",
    chronology: "Abad ke-5 hingga ke-6 M (sebelum 570 M)",
    chronologyNote: "Periode luas sebelum kelahiran Rasulullah ﷺ yang dikenal sebagai masa Jahiliyah.",
    summary:
      "Gambaran sosial, ekonomi, politik, dan keagamaan Jazirah Arab yang memadukan tradisi mulia seperti menghormati tamu dengan ketimpangan sosial serta penyembahan berhala.",
    explanation: [
      "Masyarakat Arab sebelum Islam bukanlah masyarakat tanpa peradaban sama sekali. Mereka memiliki bahasa sastra tinggi, keahlian perdagangan lintas negeri (dari Yaman ke Syam), serta nilai-nilai luhur seperti keberanian, kesetiaan pada janji, dan pemuliaan tamu.",
      "Namun di sisi lain, tatanan keagamaan yang awalnya bersumber dari tauhid Nabi Ibrahim telah bergeser menuju penyembahan ratusan berhala di sekitar Ka'bah. Di ranah sosial, fanatisme kesukuan ('ashabiyah) memicu perang berkepanjangan, sementara kelompok rentan—budak, orang miskin, dan sebagian anak perempuan—sering kehilangan perlindungan hukum.",
      "Secara geopolitik, Jazirah Arab berada di antara dua adidaya dunia kala itu: Kekaisaran Romawi Timur (Bizantium) dan Kekaisaran Persia (Sasaniyah). Di tengah kekosongan spiritual inilah sebagian kecil tokoh pencari kebenaran yang disebut kaum Hanif mulai merindukan kembalinya ajaran tauhid murni.",
    ],
    quranBasis: [
      { surah: "Quraisy (106): 1–4", note: "Merekam tradisi dagang musim dingin dan musim panas suku Quraisy." },
      { surah: "At-Takwir (81): 8–9", note: "Kritik Al-Qur'an terhadap praktik mengubur anak perempuan hidup-hidup pada sebagian suku." },
    ],
    historyReferences: [
      {
        source: "Sirah Ibnu Hisyam",
        note: "Penjelasan awal mula masuknya berhala ke Makkah melalui Amr bin Luhay serta struktur kabilah Quraisy.",
        verification: "Mayoritas Ulama",
      },
      {
        source: "Ar-Rahiq al-Makhtum",
        note: "Pemetaan kondisi politik, sosial, dan jalur perdagangan Arab menjelang abad ke-6 M.",
        verification: "Mayoritas Ulama",
      },
    ],
    keyFigures: ["Amr bin Luhay", "Suku Quraisy", "Kaum Hanif (seperti Waraqah bin Naufal)"],
    locations: ["Makkah", "Jazirah Arab", "Syam", "Yaman"],
    locationIds: ["makkah", "syam"],
    verificationStatus: "Disepakati",
    connections: ["Melanjutkan sejarah keturunan Nabi Ismail AS", "Menjadi latar belakang lahirnya misi pembaruan Islam"],
    glossary: [
      { term: "Jahiliyah", definition: "Secara historis merujuk pada kondisi kebodohan akidah dan ketidakadilan moral sebelum Islam, bukan berarti tidak mengenal tulisan atau sastra." },
      { term: "'Ashabiyah", definition: "Fanatisme kesukuan berlebihan yang mendorong seseorang membela kaumnya tanpa memandang benar atau salah." },
    ],
    imageKey: "makkah",
  },
  {
    id: "sirah-02",
    chapterNumber: 2,
    phase: "Pra-Kenabian",
    title: "Kelahiran Nabi Muhammad ﷺ",
    chronology: "Sekitar 570 atau 571 M (Tahun Gajah)",
    chronologyNote: "Mayoritas ulama menyebut bulan Rabi'ul Awwal; terdapat perbedaan pendapat mengenai tanggal pastinya (seperti 9 atau 12 Rabi'ul Awwal).",
    summary:
      "Lahir di Makkah pada Tahun Gajah dalam keadaan yatim, dari keluarga terhormat Bani Hasyim di bawah asuhan kakeknya, Abdul Muthalib.",
    explanation: [
      "Nabi Muhammad ﷺ lahir di Makkah pada tahun yang dikenang sejarah Arab sebagai Tahun Gajah—tahun ketika pasukan Abrahah dari Yaman gagal menyerang Ka'bah sebagaimana diabadikan dalam Surah Al-Fil.",
      "Ayah beliau, Abdullah bin Abdul Muthalib, wafat saat melakukan perjalanan dagang di Madinah ketika Muhammad masih berada dalam kandungan ibunya, Aminah binti Wahb. Ketika cucunya lahir, sang kakek Abdul Muthalib membawanya ke Ka'bah, bersyukur, dan memberinya nama 'Muhammad'—yang berarti 'yang sangat terpuji'.",
      "Dalam catatan ilmiah sejarah, penting bersikap jujur bahwa tanggal pasti kelahiran beliau memiliki variasi pendapat di kalangan ulama klasik (sebagian menyebut 12 Rabi'ul Awwal, sebagian ahli falak modern seperti al-Mubarakfuri cenderung pada 9 Rabi'ul Awwal). Hari kelahirannya sendiri secara tegas adalah hari Senin berdasarkan hadis sahih.",
    ],
    quranBasis: [
      { surah: "Al-Fil (105): 1–5", note: "Peristiwa kegagalan pasukan bergajah yang menjadi penanda zaman kelahiran beliau." },
    ],
    historyReferences: [
      {
        source: "Shahih Muslim",
        note: "Sabda Nabi Muhammad ﷺ bahwa beliau dilahirkan pada hari Senin.",
        verification: "Disepakati",
      },
      {
        source: "Sirah Ibnu Hisyam & Ar-Rahiq al-Makhtum",
        note: "Nasab mulia Bani Hasyim dan variasi pendapat mengenai tanggal bulan Rabi'ul Awwal.",
        verification: "Mayoritas Ulama",
      },
    ],
    keyFigures: ["Aminah binti Wahb", "Abdullah bin Abdul Muthalib", "Abdul Muthalib"],
    locations: ["Makkah"],
    locationIds: ["makkah"],
    verificationStatus: "Mayoritas Ulama",
    connections: ["Silsilah bertemu dengan Nabi Ismail AS dan Nabi Ibrahim AS", "Menjadi pembuka rangkaian sejarah hidup Rasulullah ﷺ"],
    glossary: [
      { term: "Tahun Gajah", definition: "Penanda kalender lisan masyarakat Arab sebelum penanggalan Hijriah, merujuk pada penyerangan gagal pasukan Abrahah terhadap Ka'bah." },
    ],
    imageKey: "courtyard",
  },
  {
    id: "sirah-03",
    chapterNumber: 3,
    phase: "Pra-Kenabian",
    title: "Masa Kecil dan Pengasuhan",
    chronology: "Sekitar 570–578 M (Usia 0–8 tahun)",
    summary:
      "Diasuh dalam tradisi pedalaman Bani Sa'd oleh Halimah as-Sa'diyah, lalu mengalami kehilangan beruntun: wafatnya ibu dan kakeknya sebelum diasuh paman beliau, Abu Thalib.",
    explanation: [
      "Sesuai tradisi keluarga bangsawan Makkah yang menginginkan anak-anaknya tumbuh sehat, fasih berbahasa Arab murni, dan jauh dari wabah kota, bayi Muhammad disusui oleh Halimah binti Abi Dzu'aib dari kabilah Bani Sa'd di pedalaman padang pasir.",
      "Pada usia sekitar enam tahun, ibunda beliau Aminah mengajaknya berziarah ke kerabat dan makam ayahnya di Yatsrib (Madinah). Dalam perjalanan pulang, ibundanya jatuh sakit dan wafat di Abwa', menjadikan Muhammad kecil seorang yatim piatu.",
      "Beliau kemudian diasuh dengan penuh kasih sayang oleh kakeknya, Abdul Muthalib. Namun dua tahun berselang (sekitar usia 8 tahun), sang kakek pun wafat dan mewasiatkan pengasuhan kepada paman beliau, Abu Thalib, yang kelak menjadi pelindung utamanya.",
    ],
    quranBasis: [
      { surah: "Adh-Dhuha (93): 6–8", note: "Pengingat Allah atas perlindungan yang diberikan kepada beliau saat yatim dan kekurangan." },
    ],
    historyReferences: [
      {
        source: "Shahih Muslim",
        note: "Keterangan mengenai masa penyusuan di pedalaman Bani Sa'd dan perlindungan Allah sejak kecil.",
        verification: "Disepakati",
      },
      {
        source: "Sirah Ibnu Hisyam",
        note: "Perjalanan ke Yatsrib, wafatnya Aminah di Abwa', dan peran Ummu Aiman.",
        verification: "Mayoritas Ulama",
      },
    ],
    keyFigures: ["Halimah as-Sa'diyah", "Aminah binti Wahb", "Abdul Muthalib", "Abu Thalib", "Ummu Aiman"],
    locations: ["Makkah", "Perkampungan Bani Sa'd", "Abwa'"],
    locationIds: ["makkah"],
    verificationStatus: "Mayoritas Ulama",
    connections: ["Membentuk kepekaan empati Rasulullah ﷺ terhadap anak yatim dan fakir miskin"],
    glossary: [
      { term: "Abwa'", definition: "Desa di antara Makkah dan Madinah tempat wafat serta dimakamkannya ibunda Nabi Muhammad ﷺ." },
    ],
    imageKey: "sinai",
  },
  {
    id: "sirah-04",
    chapterNumber: 4,
    phase: "Pra-Kenabian",
    title: "Masa Remaja dan Kehidupan Sebelum Kenabian",
    chronology: "Sekitar 578–595 M (Usia 8–25 tahun)",
    summary:
      "Bekerja sebagai penggembala kambing dan pedagang yang jujur, terlibat dalam pakta keadilan Hilful Fudhul, serta dikenal luas dengan gelar Al-Amin.",
    explanation: [
      "Untuk membantu meringankan beban ekonomi keluarga Abu Thalib, Muhammad muda menggembalakan kambing milik penduduk Makkah. Pekerjaan sederhana ini, sebagaimana diakui para nabi terdahulu, melatih kesabaran, kewaspadaan, dan kasih sayang terhadap makhluk.",
      "Beranjak dewasa, beliau belajar berdagang lintas wilayah hingga ke negeri Syam. Di usia sekitar dua puluh tahun, beliau juga menyaksikan dan ikut hadir dalam pakta sosial bernama Hilful Fudhul—kesepakatan lintas kabilah di Makkah untuk membela siapa pun yang terzalimi, termasuk pendatang asing.",
      "Di seluruh Makkah, integritas dan kejujuran beliau begitu diakui hingga masyarakat memberinya julukan 'Al-Amin' (yang sangat dapat dipercaya). Pada usia sekitar 35 tahun, reputasi ini pula yang membuat para pemimpin kabilah sepakat memercayakan beliau meletakkan kembali Hajar Aswad ketika Ka'bah dipugar.",
    ],
    quranBasis: [
      { surah: "Yunus (10): 16", note: "Allah mengisyaratkan riwayat hidup beliau yang dikenal jujur di tengah masyarakat selama bertahun-tahun sebelum wahyu." },
    ],
    historyReferences: [
      {
        source: "Shahih al-Bukhari",
        note: "Sabda Nabi bahwa setiap nabi pernah menggembalakan kambing.",
        verification: "Disepakati",
      },
      {
        source: "Sirah Ibnu Hisyam",
        note: "Kisah keikutsertaan dalam Hilful Fudhul dan penyelesaian sengketa Hajar Aswad secara bijak.",
        verification: "Mayoritas Ulama",
      },
    ],
    keyFigures: ["Abu Thalib", "Para pemuka Quraisy", "Zubair bin Abdul Muthalib"],
    locations: ["Makkah", "Jalur dagang ke Syam"],
    locationIds: ["makkah", "syam"],
    verificationStatus: "Mayoritas Ulama",
    connections: ["Kepercayaan masyarakat sebagai Al-Amin menjadi fondasi moral sebelum wahyu pertama turun"],
    glossary: [
      { term: "Hilful Fudhul", definition: "Perjanjian keadilan sosial di Makkah pra-Islam yang berkomitmen membela hak orang-orang terzalimi." },
      { term: "Al-Amin", definition: "Gelar kehormatan bagi Nabi Muhammad ﷺ sebelum kenabian yang berarti pribadi paling jujur dan tepercaya." },
    ],
    imageKey: "makkah",
  },
  {
    id: "sirah-05",
    chapterNumber: 5,
    phase: "Pra-Kenabian",
    title: "Pernikahan dengan Khadijah",
    chronology: "Sekitar 595 M (Usia Nabi sekitar 25 tahun)",
    chronologyNote: "Usia Khadijah dalam riwayat paling populer disebut 40 tahun; sebagian peneliti sejarah juga mencatat pendapat 28 tahun.",
    summary:
      "Kemitraan niaga yang penuh kejujuran berujung pada pernikahan bahagia bersama Khadijah binti Khuwailid, sosok istri sekaligus pendukung terkuat pada awal masa kenabian.",
    explanation: [
      "Khadijah binti Khuwailid adalah saudagar bangsawan Quraisy yang dihormati karena kecerdasan, kebijaksanaan, dan kemandiriannya. Mendengar reputasi Muhammad sebagai Al-Amin, ia memercayakan pengelolaan kafilah dagangnya menuju Syam kepada beliau bersama asistennya, Maisarah.",
      "Kejujuran, ketenangan akhlak, dan keberhasilan usaha tersebut membuat Khadijah terkesan. Melalui perantara seorang sahabat perempuan (Nafisah), lamaran disampaikan dengan sangat terhormat, dan pernikahan keduanya menjadi ikatan keluarga yang penuh ketenteraman.",
      "Selama lebih dari dua puluh lima tahun, Khadijah menjadi satu-satunya istri Rasulullah ﷺ hingga wafat. Dari pernikahan ini lahir putra-putri beliau (Qasim, Zainab, Ruqayyah, Ummu Kultsum, Fathimah, dan Abdullah—dengan variasi urutan penyebutan pada riwayat).",
    ],
    quranBasis: [
      { surah: "Adh-Dhuha (93): 8", note: "Allah mencukupkan kebutuhan hidup beliau setelah masa kekurangan." },
    ],
    historyReferences: [
      {
        source: "Shahih al-Bukhari",
        note: "Pujian mendalam Rasulullah ﷺ atas kesetiaan, pengorbanan, dan keimanan Khadijah.",
        verification: "Disepakati",
      },
      {
        source: "Sirah Ibnu Hisyam",
        note: "Rincian perjalanan niaga ke Syam dan akad pernikahan dengan Khadijah.",
        verification: "Riwayat dengan Catatan",
      },
    ],
    keyFigures: ["Khadijah binti Khuwailid", "Maisarah", "Abu Thalib"],
    locations: ["Makkah"],
    locationIds: ["makkah"],
    verificationStatus: "Mayoritas Ulama",
    connections: ["Khadijah menjadi manusia pertama yang beriman dan menenangkan Rasulullah ﷺ saat wahyu pertama turun"],
    glossary: [
      { term: "Ummul Mukminin", definition: "Gelar penghormatan 'Ibu bagi orang-orang beriman' yang diberikan Al-Qur'an kepada para istri Nabi Muhammad ﷺ." },
    ],
    imageKey: "madinah",
  },
  {
    id: "sirah-06",
    chapterNumber: 6,
    phase: "Periode Makkah",
    title: "Turunnya Wahyu Pertama",
    chronology: "Bulan Ramadhan, sekitar 610 M (Usia Nabi sekitar 40 tahun)",
    summary:
      "Peristiwa monumental di Gua Hira ketika Malaikat Jibril menyampaikan lima ayat pertama Surah Al-'Alaq—membuka era kenabian terakhir dan peradaban ilmu.",
    explanation: [
      "Menjelang usia 40 tahun, kegelisahan batin Nabi Muhammad ﷺ terhadap kerusakan moral dan penyembahan berhala di Makkah semakin dalam. Beliau kerap menyendiri (tahannuts) di Gua Hira, Jabal Nur, untuk merenung dan beribadah sesuai sisa ajaran hanif.",
      "Pada malam yang mulia di bulan Ramadhan, Malaikat Jibril datang membawa perintah membaca: 'Iqra' bismi Rabbikal ladzi khalaq...' (Bacalah dengan nama Tuhanmu yang menciptakan). Peristiwa ini mengguncang batin beliau hingga pulang dalam keadaan gemetar meminta diselimuti oleh Khadijah.",
      "Khadijah menunjukkan ketenangan luar biasa, meyakinkan beliau bahwa Allah tidak akan pernah menghinakan orang yang menyambung silaturahmi, jujur, dan menolong kaum lemah. Khadijah lalu membawanya menemui sepupunya yang alim, Waraqah bin Naufal, yang membenarkan bahwa yang datang adalah wahyu sebagaimana turun kepada Nabi Musa.",
    ],
    quranBasis: [
      { surah: "Al-'Alaq (96): 1–5", note: "Lima ayat pertama yang diwahyukan kepada Nabi Muhammad ﷺ." },
      { surah: "Al-Qadr (97): 1–5", note: "Kemuliaan malam diturunkannya Al-Qur'an." },
    ],
    historyReferences: [
      {
        source: "Shahih al-Bukhari (Kitab Permulaan Wahyu)",
        note: "Narasi sahih lengkap tentang Gua Hira, peran Khadijah, dan kesaksian Waraqah bin Naufal.",
        verification: "Disepakati",
      },
    ],
    keyFigures: ["Malaikat Jibril", "Khadijah binti Khuwailid", "Waraqah bin Naufal"],
    locations: ["Gua Hira (Jabal Nur), Makkah"],
    locationIds: ["makkah"],
    verificationStatus: "Disepakati",
    connections: ["Mengakhiri masa fatrah pasca-Nabi Isa AS", "Mengawali 23 tahun turunnya Al-Qur'an"],
    glossary: [
      { term: "Tahannuts", definition: "Menyendiri untuk beribadah, merenung, dan menjauhkan diri dari praktik penyimpangan sosial." },
      { term: "Iqra'", definition: "Perintah 'bacalah' yang menjadi pembuka wahyu pertama dan menegaskan pentingnya ilmu." },
    ],
    imageKey: "manuscript",
  },
  {
    id: "sirah-07",
    chapterNumber: 7,
    phase: "Periode Makkah",
    title: "Dakwah Periode Makkah",
    chronology: "Sekitar 610–622 M (13 tahun)",
    summary:
      "Gambaran umum fase pembinaan akidah, kesabaran moral, dan keteguhan karakter komunitas Muslim pertama di tengah lingkungan yang penuh penentangan.",
    explanation: [
      "Periode Makkah berlangsung sekitar tiga belas tahun. Tema utama wahyu yang turun pada masa ini berfokus pada penanaman tauhid yang murni, keimanan kepada hari akhir, pembersihan jiwa, kejujuran, serta pembelaan terhadap martabat kaum lemah.",
      "Berbeda dari periode Madinah yang banyak membahas hukum kemasyarakatan dan tata negara, ayat-ayat Makkiyah membangun fondasi batin dan ketangguhan etika. Para sahabat yang terdidik pada masa inilah yang kelak menjadi tulang punggung peradaban Islam.",
      "Meskipun menghadapi intimidasi ekonomi, sosial, dan fisik, komunitas kecil di Makkah belajar disiplin tidak membalas kekerasan dengan kekerasan, melainkan menjaga kesabaran dan keteguhan prinsip.",
    ],
    quranBasis: [
      { surah: "Al-Muddatstsir (74): 1–7", note: "Perintah awal untuk bangkit memberi peringatan dengan hati yang bersih dan sabar." },
    ],
    historyReferences: [
      {
        source: "Sirah Ibnu Hisyam & Al-Bidayah wan-Nihayah",
        note: "Pembagian karakteristik wahyu Makkiyah dan tahap perkembangan komunitas Muslim Makkah.",
        verification: "Disepakati",
      },
    ],
    keyFigures: ["Abu Bakar ash-Shiddiq", "Khadijah", "Ali bin Abi Thalib", "Zaid bin Haritsah", "Bilal bin Rabah"],
    locations: ["Makkah"],
    locationIds: ["makkah"],
    verificationStatus: "Disepakati",
    connections: ["Fondasi persiapan mental sebelum berdirinya masyarakat di Madinah"],
    glossary: [
      { term: "Ayat Makkiyah", definition: "Ayat-ayat Al-Qur'an yang turun sebelum Hijrah Nabi ﷺ ke Madinah; umumnya bernuansa akidah, akhlak, dan kisah para nabi." },
    ],
    imageKey: "manuscript",
  },
  {
    id: "sirah-08",
    chapterNumber: 8,
    phase: "Periode Makkah",
    title: "Dakwah secara Sembunyi-Sembunyi dan Terbuka",
    chronology: "Sekitar 610–615 M",
    summary:
      "Bermula dari lingkungan terdekat selama tiga tahun pertama (Assabiqunal Awwalun) dengan pusat pembinaan di rumah Al-Arqam, lalu beralih ke seruan terbuka di Bukit Shafa.",
    explanation: [
      "Pada tiga tahun pertama, dakwah dilakukan secara hati-hati dan personal kepada orang-orang terdekat yang dikenal tulus dan berpikiran jernih. Masuk Islamlah generasi perintis (Assabiqunal Awwalun): Khadijah, Abu Bakar, Ali bin Abi Thalib, Zaid bin Haritsah, serta tokoh muda seperti Utsman bin Affan, Abdurrahman bin Auf, dan Zubair bin Awwam. Rumah Arqam bin Abi al-Arqam dijadikan pusat belajar yang aman.",
      "Setelah turun perintah menyampaikan wahyu kepada kerabat dekat dan kemudian kepada masyarakat umum, Rasulullah ﷺ berdiri di Bukit Shafa menyeru seluruh kabilah Quraisy menuju tauhid.",
      "Di sanalah kontras pertama muncul: beliau memulai dengan menguji kejujuran yang selama ini mereka akui, namun ketika ajakan mengesakan Allah disampaikan, paman beliau Abu Lahab segera menentang secara terbuka.",
    ],
    quranBasis: [
      { surah: "Asy-Syu'ara (26): 214", note: "Perintah memberi peringatan kepada kerabat terdekat." },
      { surah: "Al-Hijr (15): 94", note: "Perintah menyampaikan kebenaran secara terang-terangan." },
      { surah: "Al-Masad (111): 1–5", note: "Respons atas penentangan keras Abu Lahab." },
    ],
    historyReferences: [
      {
        source: "Shahih al-Bukhari",
        note: "Kisah seruan Nabi Muhammad ﷺ di Bukit Shafa dan reaksi Abu Lahab.",
        verification: "Disepakati",
      },
      {
        source: "Sirah Ibnu Hisyam",
        note: "Peran penting Darul Arqam sebagai ruang pembinaan awal kaum Muslimin.",
        verification: "Mayoritas Ulama",
      },
    ],
    keyFigures: ["Arqam bin Abi al-Arqam", "Abu Bakar ash-Shiddiq", "Abu Lahab", "Utsman bin Affan"],
    locations: ["Darul Arqam & Bukit Shafa, Makkah"],
    locationIds: ["makkah"],
    verificationStatus: "Disepakati",
    connections: ["Keberhasilan dakwah terbuka segera memicu perlawanan sistematis elite Quraisy"],
    glossary: [
      { term: "Assabiqunal Awwalun", definition: "Generasi pertama yang paling awal menerima dan memeluk Islam pada masa sulit di Makkah." },
    ],
    imageKey: "makkah",
  },
  {
    id: "sirah-09",
    chapterNumber: 9,
    phase: "Periode Makkah",
    title: "Penolakan dan Tekanan terhadap Kaum Muslimin",
    chronology: "Sekitar 614–619 M",
    summary:
      "Dari ejekan, propaganda, dan negosiasi kompromi hingga penyiksaan fisik terhadap sahabat lemah serta pemboikotan ekonomi selama sekitar tiga tahun.",
    explanation: [
      "Elite Quraisy merasa ajaran tauhid dan kesetaraan manusia mengancam tatanan ekonomi, prestise sosial, dan tradisi leluhur mereka. Awalnya mereka menggunakan cemoohan dan propaganda, lalu menawarkan harta serta jabatan agar Nabi menghentikan dakwahnya—seluruh tawaran kompromi prinsip tersebut ditolak dengan tegas.",
      "Tekanan meningkat menjadi penyiksaan berat terhadap kaum Muslimin yang tidak memiliki pelindung kabilah, seperti Bilal bin Rabah, Khabbab bin al-Aratt, dan keluarga Yasir. Sumayyah binti Khayyath tercatat dalam sejarah sebagai syahidah pertama dalam Islam.",
      "Puncaknya adalah pemboikotan sosial dan ekonomi (blokade) terhadap Bani Hasyim dan Bani al-Muthalib di Syi'b Abi Thalib selama kurang lebih tiga tahun hingga kaum Muslimin mengalami kelaparan berat sebelum piagam boikot tersebut akhirnya dibatalkan.",
    ],
    quranBasis: [
      { surah: "Al-Kafirun (109): 1–6", note: "Penolakan kompromi akidah dengan sikap tegas namun damai." },
      { surah: "An-Nahl (16): 106", note: "Keringanan bagi orang yang dipaksa mengucapkan kekufuran sementara hatinya tetap beriman (terkait Ammar bin Yasir)." },
    ],
    historyReferences: [
      {
        source: "Sirah Ibnu Hisyam & Shahih al-Bukhari",
        note: "Keterangan mengenai keteguhan Bilal, keluarga Yasir, dan blokade di Syi'b Abi Thalib.",
        verification: "Disepakati",
      },
    ],
    keyFigures: ["Bilal bin Rabah", "Sumayyah & Ammar bin Yasir", "Abu Jahal", "Abu Thalib"],
    locations: ["Syi'b Abi Thalib, Makkah"],
    locationIds: ["makkah"],
    verificationStatus: "Disepakati",
    connections: ["Mendorong keputusan strategis hijrah pertama ke Habasyah"],
    glossary: [
      { term: "Syi'b Abi Thalib", definition: "Lembah atau celah bukit milik Bani Hasyim tempat kaum Muslimin mengalami blokade ekonomi di Makkah." },
    ],
    imageKey: "sinai",
  },
  {
    id: "sirah-10",
    chapterNumber: 10,
    phase: "Periode Makkah",
    title: "Hijrah ke Habasyah",
    chronology: "Sekitar 615 M (Tahun ke-5 kenabian)",
    summary:
      "Perjalanan suaka lintas Laut Merah menuju kerajaan Kristen Aksum (Habasyah) yang dipimpin Raja Najasyi—pelajaran penting tentang dialog antariman dan keadilan.",
    explanation: [
      "Melihat penderitaan sahabat yang kian berat, Rasulullah ﷺ mengizinkan sekelompok Muslim mencari perlindungan ke Habasyah (Ethiopia/Eritrea modern). Beliau memuji negeri itu karena dipimpin oleh seorang raja yang tidak menzalimi siapa pun di sisinya.",
      "Gelombang pertama diikuti belasan sahabat (antara lain Utsman bin Affan dan istrinya Ruqayyah), disusul gelombang kedua yang lebih besar dipimpin Ja'far bin Abi Thalib. Ketika utusan Quraisy mencoba memulangkan mereka, Raja Najasyi bersikap adil dengan mendengarkan pembelaan kedua belah pihak.",
      "Ja'far bin Abi Thalib membacakan pembukaan Surah Maryam yang memuliakan Siti Maryam dan Nabi Isa. Pidato yang jernih dan beradab itu membuat Raja Najasyi menolak menyerahkan para pengungsi dan menjamin keamanan ibadah mereka.",
    ],
    quranBasis: [
      { surah: "Maryam (19): 1–36", note: "Surah yang dibacakan Ja'far bin Abi Thalib di hadapan Raja Najasyi." },
      { surah: "Az-Zumar (39): 10", note: "Isyarat luasnya bumi Allah bagi orang yang berbuat kebaikan." },
    ],
    historyReferences: [
      {
        source: "Sirah Ibnu Hisyam & Musnad Ahmad",
        note: "Riwayat panjang pidato Ja'far bin Abi Thalib dan perlindungan Raja Najasyi (Ashhamah).",
        verification: "Mayoritas Ulama",
      },
    ],
    keyFigures: ["Ja'far bin Abi Thalib", "Raja Najasyi (Ashhamah)", "Utsman bin Affan", "Ruqayyah binti Muhammad"],
    locations: ["Makkah", "Laut Merah", "Habasyah (Aksum)"],
    locationIds: ["makkah", "habasyah"],
    verificationStatus: "Disepakati",
    connections: ["Pengalaman awal hidup rukun sebagai minoritas di bawah penguasa non-Muslim yang adil"],
    glossary: [
      { term: "Najasyi", definition: "Gelar resmi bagi raja-raja Kekaisaran Aksum (Habasyah) pada masa kuno." },
    ],
    imageKey: "courtyard",
  },
  {
    id: "sirah-11",
    chapterNumber: 11,
    phase: "Periode Makkah",
    title: "Tahun Kesedihan ('Amul Huzn)",
    chronology: "Sekitar 619–620 M (Tahun ke-10 kenabian)",
    summary:
      "Kehilangan dua pelindung utama—Abu Thalib dan Khadijah—dalam waktu berdekatan, diikuti perjalanan berat mencari suaka dakwah ke Thaif.",
    explanation: [
      "Tidak lama setelah berakhirnya blokade ekonomi, Rasulullah ﷺ kehilangan paman sekaligus pelindung sosial-politiknya, Abu Thalib, disusul wafatnya istri tercinta Khadijah binti Khuwailid beberapa waktu kemudian. Sejarah mengenang masa ini sebagai 'Amul Huzn (Tahun Kesedihan).",
      "Tanpa perlindungan klan yang kuat, tekanan di Makkah meningkat tajam. Nabi ﷺ kemudian berjalan kaki menuju kota Thaif untuk mengajak para pemimpin Bani Tsaqif menerima Islam atau melindungi dakwah.",
      "Alih-alih disambut, beliau ditolak secara kasar dan dilempari batu hingga kakinya berdarah. Namun ketika malaikat penjaga gunung menawarkan untuk menghancurkan penduduk Thaif, beliau justru menolak dan mendoakan agar dari keturunan mereka kelak lahir generasi yang menyembah Allah.",
    ],
    quranBasis: [
      { surah: "Al-Ahqaf (46): 29–32", note: "Kisah sekelompok jin yang mendengarkan bacaan Al-Qur'an sepulang beliau dari Thaif." },
    ],
    historyReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Kisah hari terberat di Thaif dan doa pengampunan Nabi ﷺ untuk keturunan mereka.",
        verification: "Disepakati",
      },
    ],
    keyFigures: ["Abu Thalib", "Khadijah binti Khuwailid", "Zaid bin Haritsah", "Addas"],
    locations: ["Makkah", "Thaif"],
    locationIds: ["makkah", "thaif"],
    verificationStatus: "Disepakati",
    connections: ["Menjadi latar penghiburan ilahi melalui peristiwa Isra Mikraj"],
    glossary: [
      { term: "'Amul Huzn", definition: "Sebutan sejarah bagi tahun ke-10 kenabian ketika Abu Thalib dan Khadijah wafat secara berdekatan." },
    ],
    imageKey: "makkah",
  },
  {
    id: "sirah-12",
    chapterNumber: 12,
    phase: "Periode Makkah",
    title: "Isra Mikraj",
    chronology: "Sekitar 620–621 M (sebelum Hijrah)",
    chronologyNote: "Para ulama berbeda pendapat mengenai bulan dan tanggal pastinya; tanggal 27 Rajab merupakan pendapat populer namun tidak disepakati secara mutlak.",
    summary:
      "Perjalanan mukjizat dari Masjidil Haram ke Masjidil Aqsa lalu menembus langit—penghiburan terbesar setelah Tahun Kesedihan sekaligus turunnya kewajiban salat lima waktu.",
    explanation: [
      "Di tengah puncak kesulitan dan duka di Makkah, Allah memuliakan Nabi Muhammad ﷺ dengan perjalanan malam (Isra) dari Masjidil Haram di Makkah ke Masjidil Aqsa di Al-Quds, dilanjutkan dengan kenaikan ke langit (Mikraj) menuju Sidratul Muntaha.",
      "Dalam peristiwa ini Rasulullah ﷺ bertemu dengan para nabi terdahulu (seperti Adam, Yahya, Isa, Yusuf, Idris, Harun, Musa, dan Ibrahim), menegaskan bahwa Islam adalah satu mata rantai risalah tauhid yang utuh. Di puncak Mikraj, ditetapkan kewajiban salat lima waktu secara langsung tanpa perantara.",
      "Ketika kisah ini disampaikan di Makkah, banyak yang mencemooh. Di saat itulah Abu Bakar mendapat gelar Ash-Shiddiq karena keyakinan penuhnya terhadap kebenaran berita yang dibawa Rasulullah ﷺ.",
    ],
    quranBasis: [
      { surah: "Al-Isra (17): 1", note: "Penegasan peristiwa Isra dari Masjidil Haram ke Masjidil Aqsa." },
      { surah: "An-Najm (53): 1–18", note: "Rujukan Mikraj menuju Sidratul Muntaha dan tanda-tanda kebesaran Allah." },
    ],
    historyReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Riwayat mutawatir mengenai pertemuan dengan para nabi dan penetapan salat lima waktu.",
        verification: "Disepakati",
      },
      {
        source: "Tafsir Ibnu Katsir & Ar-Rahiq al-Makhtum",
        note: "Catatan jujur perbedaan pendapat sejarawan tentang tanggal pasti terjadinya Isra Mikraj.",
        verification: "Mayoritas Ulama",
      },
    ],
    keyFigures: ["Malaikat Jibril", "Para Nabi terdahulu", "Abu Bakar ash-Shiddiq"],
    locations: ["Makkah", "Al-Quds (Masjidil Aqsa)"],
    locationIds: ["makkah", "al-quds"],
    verificationStatus: "Disepakati",
    connections: ["Menautkan langsung Sirah Nabawiyyah dengan para nabi Bani Israil dan Ibrahim AS"],
    glossary: [
      { term: "Isra & Mikraj", definition: "Isra adalah perjalanan malam horizontal Makkah–Al-Quds; Mikraj adalah kenaikan vertikal menembus lapisan langit." },
      { term: "Sidratul Muntaha", definition: "Batas tertinggi pengetahuan makhluk di sisi Allah yang dicapai Nabi ﷺ saat Mikraj." },
    ],
    imageKey: "astrolabe",
  },
  {
    id: "sirah-13",
    chapterNumber: 13,
    phase: "Periode Makkah",
    title: "Baiat Aqabah",
    chronology: "621 M & 622 M (Musim Haji)",
    summary:
      "Dua perjanjian strategis dengan delegasi penduduk Yatsrib (suku Aus dan Khazraj) yang membuka pintu berdirinya masyarakat Muslim yang merdeka di Madinah.",
    explanation: [
      "Setiap musim haji, Rasulullah ﷺ rutin menemui kabilah-kabilah pendatang di luar Makkah. Pada musim haji tahun ke-12 kenabian, dua belas orang dari Yatsrib (yang merindukan perdamaian di tengah konflik panjang suku Aus dan Khazraj) menyatakan sumpah setia yang dikenal sebagai Baiat Aqabah Pertama.",
      "Nabi mengutus Mush'ab bin Umair sebagai guru pertama ke Yatsrib. Dengan pendekatan santun dan dialog yang matang, Islam diterima secara luas oleh hampir seluruh rumah tangga kabilah di kota itu.",
      "Setahun kemudian, 73 laki-laki dan 2 perempuan Yatsrib datang melaksanakan Baiat Aqabah Kedua—berjanji melindungi Rasulullah ﷺ sebagaimana mereka melindungi keluarga mereka sendiri. Inilah tonggak diplomasi yang memungkinkan Hijrah besar ke Madinah.",
    ],
    quranBasis: [
      { surah: "Al-Anfal (8): 72–74", note: "Pujian Al-Qur'an bagi kaum Anshar yang memberi tempat tinggal dan pertolongan." },
    ],
    historyReferences: [
      {
        source: "Shahih al-Bukhari & Sirah Ibnu Hisyam",
        note: "Kesepakatan 12 wakil (Nuqaba') pada Baiat Aqabah Kedua dan peran Mush'ab bin Umair.",
        verification: "Disepakati",
      },
    ],
    keyFigures: ["Mush'ab bin Umair", "Sa'd bin Mu'adz", "As'ad bin Zurarah", "Al-Abbas bin Abdul Muthalib"],
    locations: ["Aqabah (Mina), Makkah", "Yatsrib (Madinah)"],
    locationIds: ["makkah", "madinah"],
    verificationStatus: "Disepakati",
    connections: ["Membuka jalan langsung bagi Hijrah ke Madinah"],
    glossary: [
      { term: "Baiat", definition: "Janji atau sumpah setia resmi untuk menaati kebenaran dan saling mendukung dalam kepemimpinan." },
      { term: "Nuqaba'", definition: "Dua belas perwakilan pemimpin suku Yatsrib yang dipilih saat Baiat Aqabah Kedua." },
    ],
    imageKey: "makkah",
  },
  {
    id: "sirah-14",
    chapterNumber: 14,
    phase: "Periode Madinah",
    title: "Hijrah ke Madinah",
    chronology: "622 M (1 H)",
    summary:
      "Perjalanan strategis penuh perencanaan bersama Abu Bakar melalui Gua Tsur menuju Yatsrib yang kelak menjadi awal penanggalan Hijriah dalam sejarah Islam.",
    explanation: [
      "Setelah sebagian besar sahabat berhijrah secara bertahap ke Yatsrib, elite Quraisy bersepakat merencanakan pembunuhan bersama atas Nabi Muhammad ﷺ. Dengan izin wahyu, beliau menyiapkan strategi cermat: meminta Ali bin Abi Thalib menempati tempat tidurnya untuk mengembalikan barang-barang titipan warga Makkah, lalu berangkat bersama Abu Bakar menuju arah selatan—Gua Tsur—selama tiga malam guna mengecoh pengejar.",
      "Dengan dukungan logistik Asma' binti Abi Bakar, pemantau berita Abdullah bin Abi Bakar, dan pemandu jalan terpercaya Abdullah bin Uraiqith (yang saat itu belum memeluk Islam), keduanya menempuh rute pesisir yang tidak biasa.",
      "Kedatangan Nabi ﷺ di Quba dan kemudian jantung Yatsrib disambut penuh kehangatan. Kota itu kemudian dikenal sebagai Madinah an-Nabi (Kota Nabi), dan pada era Khalifah Umar bin Khattab peristiwa Hijrah ditetapkan sebagai titik nol kalender Islam (1 H).",
    ],
    quranBasis: [
      { surah: "At-Taubah (9): 40", note: "Momen di dalam gua saat Nabi menenangkan sahabatnya: 'Jangan bersedih, sesungguhnya Allah bersama kita.'" },
    ],
    historyReferences: [
      {
        source: "Shahih al-Bukhari (Kitab Hijrah)",
        note: "Rincian strategi Gua Tsur, peran Asma' binti Abi Bakar, dan sambutan masyarakat Madinah.",
        verification: "Disepakati",
      },
    ],
    keyFigures: ["Abu Bakar ash-Shiddiq", "Ali bin Abi Thalib", "Asma' binti Abi Bakar", "Abdullah bin Uraiqith"],
    locations: ["Makkah", "Gua Tsur", "Quba", "Madinah"],
    locationIds: ["makkah", "madinah"],
    verificationStatus: "Disepakati",
    connections: ["Mengawali era pembangunan masyarakat madani di Madinah", "Titik awal kalender Hijriah"],
    glossary: [
      { term: "Hijrah", definition: "Secara harfiah berarti berpindah; dalam sejarah Islam merujuk pada perpindahan strategis demi kebebasan beragama dan pembangunan peradaban." },
    ],
    imageKey: "madinah",
  },
  {
    id: "sirah-15",
    chapterNumber: 15,
    phase: "Periode Madinah",
    title: "Pembentukan Masyarakat Madinah",
    chronology: "622–623 M (1–2 H)",
    summary:
      "Tiga pilar peradaban awal: pembangunan Masjid Nabawi sebagai pusat umat, persaudaraan Muhajirin–Anshar, dan Piagam Madinah untuk hidup berdampingan yang adil.",
    explanation: [
      "Langkah pertama Rasulullah ﷺ di Madinah adalah membangun Masjid Nabawi sebagai pusat ibadah, pendidikan, musyawarah, dan pelayanan sosial—bukan sekadar bangunan ritual. Di dekatnya terdapat ruang bagi Ahlu Shuffah, para sahabat miskin yang tekun belajar.",
      "Langkah kedua adalah mempersaudarakan kaum Muhajirin (pendatang dari Makkah) dan kaum Anshar (penduduk asli Madinah) secara nyata dalam solidaritas ekonomi dan kekeluargaan.",
      "Langkah ketiga adalah menyusun Piagam Madinah (Shahifatul Madinah), dokumen kesepakatan konstitusional yang mengatur hak dan kewajiban bersama seluruh warga—baik Muslim (Muhajirin, Aus, Khazraj) maupun warga non-Muslim (kabilah Yahudi dan Arab setempat)—dalam semangat saling melindungi, kebebasan beribadah, dan keadilan hukum.",
    ],
    quranBasis: [
      { surah: "Al-Hasyr (59): 8–9", note: "Pujian Allah atas ketulusan Muhajirin dan kemurahan hati Anshar." },
    ],
    historyReferences: [
      {
        source: "Shahih al-Bukhari & Sirah Ibnu Hisyam",
        note: "Teks historis Piagam Madinah dan mekanisme persaudaraan di awal tahun Hijriah.",
        verification: "Disepakati",
      },
    ],
    keyFigures: ["Kaum Muhajirin", "Kaum Anshar", "Sa'd bin ar-Rabi'", "Abdurrahman bin Auf"],
    locations: ["Masjid Nabawi, Madinah"],
    locationIds: ["madinah"],
    verificationStatus: "Disepakati",
    connections: ["Menjadi fondasi ketahanan internal menghadapi tekanan eksternal pada tahun-tahun berikutnya"],
    glossary: [
      { term: "Piagam Madinah", definition: "Dokumen perjanjian tertulis yang mengatur kehidupan bersama masyarakat majemuk Madinah dengan prinsip keadilan dan kebebasan beragama." },
    ],
    imageKey: "courtyard",
  },
  {
    id: "sirah-16",
    chapterNumber: 16,
    phase: "Periode Madinah",
    title: "Peristiwa Penting Periode Madinah",
    chronology: "624–627 M (2–5 H)",
    summary:
      "Dinamika pertahanan dan ujian kedisiplinan komunitas Muslim dalam rangkaian peristiwa utama: Perang Badar, Perang Uhud, dan Perang Khandaq (Ahzab).",
    explanation: [
      "Setelah kaum Quraisy menyita harta kaum Muhajirin dan terus mengancam eksistensi Madinah, turun izin bagi kaum Muslimin untuk membela diri. Dalam Perang Badar Kubra (2 H), sekitar 313 Muslim menghadapi pasukan Makkah yang jauh lebih besar dan berhasil meraih kemenangan strategis yang menegaskan kedaulatan Madinah.",
      "Setahun berselang pada Perang Uhud (3 H), kaum Muslimin mengalami ujian berat akibat kurang disiplinnya sebagian pemanah meninggalkan pos pertahanan. Peristiwa ini mengajarkan evaluasi jujur, keteguhan hati, dan pentingnya mematuhi strategi musyawarah.",
      "Pada Perang Khandaq atau Ahzab (5 H), koalisi besar pasukan luar mengepung Madinah. Atas usulan Salman al-Farisi, dibangunlah parit pertahanan di sisi utara kota—sebuah inovasi taktis yang berhasil menggagalkan pengepungan tanpa pertempuran terbuka besar.",
    ],
    quranBasis: [
      { surah: "Al-Anfal (8): 1–48", note: "Pelajaran moral, persatuan, dan syukur dari Perang Badar." },
      { surah: "Ali Imran (3): 121–180", note: "Evaluasi mendalam dan penguatan mental setelah Perang Uhud." },
      { surah: "Al-Ahzab (33): 9–25", note: "Gambaran pengepungan Khandaq dan pertolongan Allah." },
    ],
    historyReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Riwayat mengenai Badar, Uhud, perubahan arah kiblat ke Ka'bah (2 H), dan strategi parit Salman al-Farisi.",
        verification: "Disepakati",
      },
    ],
    keyFigures: ["Hamzah bin Abdul Muthalib", "Salman al-Farisi", "Sa'd bin Mu'adz", "Umar bin Khattab"],
    locations: ["Lembah Badar", "Bukit Uhud", "Madinah"],
    locationIds: ["badar", "madinah"],
    verificationStatus: "Disepakati",
    connections: ["Membuka keseimbangan kekuatan baru yang memungkinkan tercapainya Perjanjian Hudaibiyah"],
    glossary: [
      { term: "Khandaq", definition: "Parit pertahanan yang digali di perbatasan utara Madinah atas saran Salman al-Farisi." },
      { term: "Perubahan Kiblat", definition: "Peralihan arah kiblat salat dari Masjidil Aqsa menuju Ka'bah di Makkah pada tahun 2 H (Al-Baqarah: 142–144)." },
    ],
    imageKey: "sinai",
  },
  {
    id: "sirah-17",
    chapterNumber: 17,
    phase: "Periode Madinah",
    title: "Perjanjian Hudaibiyah",
    chronology: "628 M (Dzulqa'dah 6 H)",
    summary:
      "Gencatan senjata sepuluh tahun dengan Quraisy yang sepintas tampak merugikan secara taktis, tetapi justru disebut Al-Qur'an sebagai 'kemenangan nyata' karena membuka ruang dialog damai.",
    explanation: [
      "Pada tahun 6 H, Rasulullah ﷺ bersama sekitar 1.400 sahabat berangkat ke Makkah dengan niat damai melaksanakan ibadah umrah tanpa perlengkapan perang. Namun Quraisy menghalangi mereka di pinggiran Hudaibiyah.",
      "Alih-alih memicu pertumpahan darah, beliau memilih berunding hingga lahirlah Perjanjian Hudaibiyah—kesepakatan gencatan senjata selama sepuluh tahun. Sejumlah klausul awalnya terasa berat bagi sebagian sahabat (seperti menunda umrah hingga tahun berikutnya).",
      "Namun visi jauh ke depan Rasulullah ﷺ terbukti tepat. Suasana damai memungkinkan interaksi terbuka antara Muslimin dan kabilah-kabilah Arab. Dalam dua tahun saja setelah Hudaibiyah, jumlah pemeluk Islam meningkat berlipat ganda dibanding seluruh tahun sebelumnya. Pada fase damai ini pula beliau mengirim surat-surat diplomatik kepada para penguasa dunia (Romawi, Persia, Mesir, dan Habasyah).",
    ],
    quranBasis: [
      { surah: "Al-Fath (48): 1–29", note: "Surah khusus yang menamai Perjanjian Hudaibiyah sebagai 'Fathan Mubina' (kemenangan yang nyata)." },
    ],
    historyReferences: [
      {
        source: "Shahih al-Bukhari",
        note: "Narasi lengkap perundingan Hudaibiyah, peran Ummu Salamah dalam menasihati Rasulullah ﷺ, serta surat diplomatik.",
        verification: "Disepakati",
      },
    ],
    keyFigures: ["Suhail bin Amr", "Utsman bin Affan", "Ummu Salamah", "Umar bin Khattab"],
    locations: ["Hudaibiyah", "Madinah"],
    locationIds: ["hudaibiyah", "madinah"],
    verificationStatus: "Disepakati",
    connections: ["Secara langsung membuka jalan bagi terjadinya Fathu Makkah secara damai"],
    glossary: [
      { term: "Baiatur Ridhwan", definition: "Sumpah setia para sahabat di bawah pohon di Hudaibiyah untuk teguh membela kebenaran saat muncul rumor tertahannya Utsman." },
    ],
    imageKey: "makkah",
  },
  {
    id: "sirah-18",
    chapterNumber: 18,
    phase: "Periode Madinah",
    title: "Fathu Makkah",
    chronology: "630 M (Ramadhan 8 H)",
    summary:
      "Pembebasan kota Makkah hampir tanpa pertumpahan darah yang diakhiri dengan amnesti umum penuh kasih sayang bagi bekas penentang selama dua puluh tahun.",
    explanation: [
      "Ketika sekutu Quraisy melanggar perjanjian damai Hudaibiyah dengan menyerang kabilah sekutu Muslimin (Bani Khuza'ah), Rasulullah ﷺ bergerak menuju Makkah bersama sekitar 10.000 sahabat dengan tujuan memasuki kota secara damai dan meminimalkan korban.",
      "Saat memasuki Makkah, beliau menundukkan kepala penuh kerendahan hati di atas tunggangannya—bukan dengan keangkuhan penakluk. Seluruh berhala di sekitar Ka'bah dibersihkan sebagai tanda kembalinya tempat suci itu pada fungsi tauhid Nabi Ibrahim.",
      "Momen paling agung dalam sejarah kemanusiaan terjadi di pelataran Ka'bah ketika beliau bertanya kepada mantan musuh yang dulu menyiksa sahabatnya dan mengusirnya. Beliau mengutip ucapan Nabi Yusuf: 'Pada hari ini tidak ada cercaan atas kalian. Pergilah, kalian semua bebas!'",
    ],
    quranBasis: [
      { surah: "An-Nashr (110): 1–3", note: "Isyarat kemenangan besar, berbondong-bondongnya manusia memeluk Islam, serta perintah bertasbih dan beristighfar." },
    ],
    historyReferences: [
      {
        source: "Shahih al-Bukhari & Sirah Ibnu Hisyam",
        note: "Pemasukan kota dari empat arah tanpa kekerasan massal serta teks amnesti umum (Tulaqa').",
        verification: "Disepakati",
      },
    ],
    keyFigures: ["Abu Sufyan", "Bilal bin Rabah (mengumandangkan azan di atas Ka'bah)", "Abbas bin Abdul Muthalib"],
    locations: ["Makkah"],
    locationIds: ["makkah"],
    verificationStatus: "Disepakati",
    connections: ["Menggemakan pemaafan Nabi Yusuf AS kepada saudara-saudaranya", "Mengawali masuknya kabilah-kabilah Arab secara damai"],
    glossary: [
      { term: "Amnesti Umum (Tulaqa')", definition: "Pengampunan massal tanpa balas dendam yang diberikan Nabi ﷺ kepada penduduk Makkah setelah Fathu Makkah." },
    ],
    imageKey: "courtyard",
  },
  {
    id: "sirah-19",
    chapterNumber: 19,
    phase: "Akhir Hayat & Warisan",
    title: "Haji Wada (Haji Perpisahan)",
    chronology: "632 M (Dzulhijjah 10 H)",
    summary:
      "Ibadah haji terakhir bersama lebih dari seratus ribu sahabat, ditandai Khutbah Wada yang menegaskan kesetaraan manusia, perlindungan jiwa dan harta, serta penghormatan terhadap hak perempuan.",
    explanation: [
      "Pada tahun ke-10 Hijriah, Rasulullah ﷺ menunaikan satu-satunya ibadah haji dalam hidup kenabiannya—dikenal sebagai Haji Wada (Haji Perpisahan). Ribuan kafilah dari seluruh penjuru Jazirah Arab berkumpul di Arafah untuk belajar langsung tata cara haji dan mendengarkan pesan akhir beliau.",
      "Dalam Khutbah Wada di Lembah Arafah, beliau menegaskan prinsip universal kemanusiaan: tidak ada keunggulan orang Arab atas non-Arab, atau kulit putih atas kulit hitam, kecuali karena ketakwaan. Beliau mengharamkan penindasan harta, menghapus praktik riba dan dendam darah masa lampau, serta berpesan khusus agar kaum lelaki memuliakan dan menjaga hak perempuan.",
      "Pada momentum haji ini pula turun ayat kesempurnaan agama yang membuat Abu Bakar meneteskan air mata karena memahami bahwa tugas risalah Rasulullah ﷺ telah mendekati penghujungnya.",
    ],
    quranBasis: [
      { surah: "Al-Ma'idah (5): 3", note: "'Pada hari ini telah Kusempurnakan untuk kamu agamamu...'—ayat yang turun pada hari Arafah." },
    ],
    historyReferences: [
      {
        source: "Shahih Muslim (Hadis Jabir bin Abdillah)",
        note: "Narasi terperinci pelaksanaan Haji Wada dan pokok-pokok pesan Khutbah Wada.",
        verification: "Disepakati",
      },
    ],
    keyFigures: ["Jabir bin Abdillah", "Abu Bakar ash-Shiddiq", "Umar bin Khattab", "Ratusan ribu jamaah haji"],
    locations: ["Padang Arafah, Mina, & Makkah"],
    locationIds: ["makkah"],
    verificationStatus: "Disepakati",
    connections: ["Puncak sosialisasi nilai kemanusiaan sebelum wafatnya Rasulullah ﷺ"],
    glossary: [
      { term: "Khutbah Wada", definition: "Pidato perpisahan bersejarah Nabi Muhammad ﷺ di Arafah yang merangkum prinsip hak asasi dan etika sosial Islam." },
    ],
    imageKey: "makkah",
  },
  {
    id: "sirah-20",
    chapterNumber: 20,
    phase: "Akhir Hayat & Warisan",
    title: "Wafatnya Rasulullah ﷺ",
    chronology: "Juni 632 M (12 Rabi'ul Awwal 11 H)",
    summary:
      "Kepergian sang teladan dalam suasana tenang di pangkuan Aisyah radhiyallahu 'anha serta sikap tegas Abu Bakar yang meneguhkan bahwa umat menyembah Allah yang Kekal.",
    explanation: [
      "Beberapa bulan setelah Haji Wada, Rasulullah ﷺ mulai mengalami demam berat. Selama sakitnya beliau tetap menjaga salat berjamaah hingga akhirnya meminta Abu Bakar menggantikannya mengimami salat.",
      "Pada hari Senin, 12 Rabi'ul Awwal 11 H (Juni 632 M), dalam usia sekitar 63 tahun, Rasulullah ﷺ berpulang ke rahmatullah di kamar Aisyah binti Abi Bakar di samping Masjid Nabawi.",
      "Duka mendalam sempat mengguncang banyak sahabat. Di saat genting itu, Abu Bakar menyampaikan kalimat yang menenangkan sejarah Islam: 'Barang siapa menyembah Muhammad, sungguh Muhammad telah wafat. Dan barang siapa menyembah Allah, sungguh Allah Maha Hidup dan tidak akan pernah mati.'",
    ],
    quranBasis: [
      { surah: "Ali Imran (3): 144", note: "Ayat yang dibacakan Abu Bakar untuk mengingatkan bahwa Muhammad adalah seorang rasul sebagaimana para rasul sebelumnya." },
    ],
    historyReferences: [
      {
        source: "Shahih al-Bukhari",
        note: "Hari-hari terakhir Nabi ﷺ, ketenangan beliau, dan pidato penguatan Abu Bakar ash-Shiddiq.",
        verification: "Disepakati",
      },
    ],
    keyFigures: ["Aisyah binti Abi Bakar", "Abu Bakar ash-Shiddiq", "Umar bin Khattab", "Fathimah az-Zahra"],
    locations: ["Kamar Aisyah / Masjid Nabawi, Madinah"],
    locationIds: ["madinah"],
    verificationStatus: "Disepakati",
    connections: ["Mengawali era Khulafaur Rasyidin dan penyebaran peradaban Islam ke seluruh dunia"],
    glossary: [
      { term: "Rabi'ul Awwal", definition: "Bulan ketiga dalam kalender Hijriah tempat bertepatannya peristiwa kelahiran dan wafatnya Rasulullah ﷺ." },
    ],
    imageKey: "madinah",
  },
  {
    id: "sirah-21",
    chapterNumber: 21,
    phase: "Akhir Hayat & Warisan",
    title: "Keteladanan dan Warisan Ajaran Rasulullah ﷺ",
    chronology: "Abadi — Relevansi sepanjang zaman",
    summary:
      "Dua pusaka utama—Al-Qur'an dan Sunah—serta warisan etika kasih sayang, ilmu pengetahuan, keadilan sosial, dan kesatuan risalah para nabi.",
    explanation: [
      "Meskipun kehidupan duniawi Rasulullah ﷺ berakhir di Madinah, warisan ajaran beliau tetap hidup membentuk peradaban keilmuan, seni, hukum, dan spiritualitas lintas benua. Beliau mewariskan Al-Qur'an sebagai pedoman wahyu yang terjaga serta Sunah sebagai contoh nyata penerapannya dalam kehidupan sehari-hari.",
      "Inti keteladanan beliau melampaui zamannya: kejujuran dalam bermasyarakat, kelembutan dalam keluarga, penghormatan terhadap orang tua dan anak-anak, kepedulian terhadap lingkungan, keadilan bagi yang lemah, serta keterbukaan untuk menuntut ilmu sepanjang hayat.",
      "Dengan mempelajari Kisah 25 Rasul dan Sirah Nabawiyyah secara berdampingan, pembaca dapat melihat satu gambaran besar yang utuh—bahwa seluruh ajaran kebaikan dari Nabi Adam hingga Nabi Muhammad ﷺ bermuara pada satu pesan sederhana namun mendalam: mengenal Tuhan Yang Maha Esa dan membawa rahmat bagi sesama.",
    ],
    quranBasis: [
      { surah: "Al-Ahzab (33): 21", note: "Rasulullah sebagai teladan terbaik bagi orang yang mengharap rahmat Allah." },
      { surah: "Al-Anbiya (21): 107", note: "Warisan risalah Islam sebagai rahmat bagi seluruh alam semesta." },
    ],
    historyReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Kesaksian Aisyah bahwa akhlak Nabi Muhammad ﷺ adalah cerminan Al-Qur'an.",
        verification: "Disepakati",
      },
    ],
    keyFigures: ["Seluruh Sahabat", "Para Ulama & Sejarawan pewaris ilmu"],
    locations: ["Seluruh dunia"],
    locationIds: ["makkah", "madinah", "al-quds"],
    verificationStatus: "Disepakati",
    connections: ["Menyempurnakan seluruh perjalanan dua pilar museum: 25 Rasul & Sirah Nabawiyyah"],
    glossary: [
      { term: "Uswatun Hasanah", definition: "Keteladanan hidup terbaik yang dapat ditiru dalam etika pribadi, keluarga, dan kepemimpinan." },
      { term: "Sunah", definition: "Perkataan, perbuatan, dan persetujuan Nabi Muhammad ﷺ yang menjadi teladan praktis bagi umat Islam." },
    ],
    imageKey: "astrolabe",
  },
];
