import type { ProphetEntry } from "./types";

export const PROPHETS_DATA: ProphetEntry[] = [
  {
    id: "adam",
    order: 1,
    name: "Nabi Adam AS",
    arabicName: "آدَم",
    epithet: "Abul Basyar (Bapak Umat Manusia)",
    ululAzmi: false,
    era: "Awal penciptaan manusia (tidak bertanggal pasti)",
    eraGroup: "Awal Kemanusiaan",
    region: "Surga & Bumi",
    locationIds: [],
    people: "Keluarga dan generasi awal manusia",
    scripture: "Suhuf (10 lembaran menurut sebagian riwayat)",
    summary:
      "Manusia pertama sekaligus nabi pertama yang diciptakan Allah sebagai khalifah di bumi serta mengajarkan awal tradisi tauhid, tobat, dan tanggung jawab moral.",
    quranNarrative:
      "Al-Qur'an menjelaskan penciptaan Nabi Adam dari tanah, pengajaran nama-nama segala sesuatu kepadanya, penghormatan malaikat kepadanya, serta penolakan Iblis karena kesombongan. Setelah melanggar larangan mendekati pohon tertentu di surga akibat tipu daya setan, Adam dan Hawa segera mengakui kesalahan dan memohon ampun, lalu Allah menerima tobat mereka dan menurunkan keduanya ke bumi sebagai tempat tinggal sementara.",
    quranReferences: [
      { surah: "Al-Baqarah (2): 30–38", note: "Penetapan Adam sebagai khalifah, pengajaran ilmu, godaan Iblis, dan penerimaan tobat." },
      { surah: "Al-A'raf (7): 11–25", note: "Dialog Iblis dan doa pengampunan Adam serta Hawa (Rabbana zhalamna anfusana)." },
      { surah: "Thaha (20): 115–123", note: "Pengingat bahwa Adam sempat lupa tekad awalnya, lalu diberi petunjuk oleh Allah." },
    ],
    historyNarrative:
      "Literatur tafsir dan tarikh klasik (seperti Ath-Thabari dan Ibnu Katsir) menambahkan beberapa rincian lokasi turunnya Adam—sebagian riwayat menyebut wilayah India (Srilanka) atau Jazirah Arab—serta kisah Qabil dan Habil sebagai putra-putra Adam. Namun para ulama menegaskan tidak ada tanggal pasti dalam tahun Masehi untuk masa awal penciptaan manusia.",
    historyReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Riwayat tentang penciptaan Adam pada hari Jumat dan keutamaan ilmu yang diajarkan kepadanya.",
        verification: "Disepakati",
      },
      {
        source: "Al-Bidayah wan-Nihayah (Ibnu Katsir)",
        note: "Ulasan riwayat mengenai keturunan Adam dan lokasi turunnya; sebagian rincian geografis berasal dari riwayat sejarah dengan variasi pendapat.",
        verification: "Riwayat dengan Catatan",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Kesombongan merusak ketaatan, sedangkan kerendahan hati membuka pintu ampunan.",
      "Kesalahan tidak menutup jalan kembali selama manusia mau bertobat dengan jujur.",
      "Ilmu pengetahuan dan tanggung jawab moral menjadi bekal utama manusia di bumi.",
    ],
    relations: ["Leluhur seluruh nabi dan manusia", "Kisah Qabil dan Habil (Al-Ma'idah: 27–31)"],
    glossary: [
      { term: "Khalifah", definition: "Penerus atau pengelola amanah di bumi yang bertanggung jawab menjaga keadilan dan kemakmuran sesuai petunjuk Allah." },
      { term: "Suhuf", definition: "Lembaran wahyu ringkas yang diturunkan kepada beberapa nabi sebelum kitab yang dibukukan." },
    ],
    imageKey: "manuscript",
  },
  {
    id: "idris",
    order: 2,
    name: "Nabi Idris AS",
    arabicName: "إِدْرِيس",
    epithet: "Shiddiq (Yang Sangat Benar)",
    ululAzmi: false,
    era: "Generasi awal setelah Adam AS",
    eraGroup: "Awal Kemanusiaan",
    region: "Babilonia / Mesir (riwayat sejarah)",
    locationIds: ["mesir"],
    people: "Generasi awal keturunan Adam AS",
    scripture: "Suhuf (menurut riwayat)",
    summary:
      "Nabi yang dipuji Al-Qur'an karena kejujuran, kesabaran, dan kedudukannya yang diangkat tinggi.",
    quranNarrative:
      "Al-Qur'an menyebut Nabi Idris secara singkat tetapi sangat mulia: ia digambarkan sebagai seorang nabi yang sangat membenarkan kebenaran (shiddiq), diangkat Allah ke tempat yang tinggi, serta termasuk golongan orang-orang yang sabar dan memperoleh rahmat.",
    quranReferences: [
      { surah: "Maryam (19): 56–57", note: "Pujian atas sifat shiddiq Idris dan pengangkatan martabatnya ke tempat yang tinggi." },
      { surah: "Al-Anbiya (21): 85", note: "Idris disebut bersama Ismail dan Dzulkifli sebagai hamba yang sabar." },
    ],
    historyNarrative:
      "Dalam literatur tarikh dan hadis Isra Mikraj, Nabi Idris dikaitkan dengan tradisi menulis dengan pena, dasar-dasar astronomi, serta jahit-menjahit pakaian. Rincian lokasi tempat tinggalnya (antara Babilonia dan Mesir) serta tafsir makna 'diangkat ke tempat yang tinggi' memiliki beragam penafsiran ulama klasik—baik bermakna kedudukan spiritual yang luhur maupun pengangkatan ke langit.",
    historyReferences: [
      {
        source: "Shahih al-Bukhari (Kisah Isra Mikraj)",
        note: "Menyebut pertemuan Nabi Muhammad ﷺ dengan Nabi Idris di langit keempat.",
        verification: "Disepakati",
      },
      {
        source: "Tarikh ath-Thabari",
        note: "Catatan tradisi sejarah mengenai Idris sebagai sosok terpelajar di bidang tulisan dan perhitungan waktu.",
        verification: "Riwayat dengan Catatan",
      },
    ],
    verificationStatus: "Mayoritas Ulama",
    lessons: [
      "Kejujuran dalam ucapan dan perbuatan mengangkat derajat seseorang di sisi Allah.",
      "Kesabaran dan ketekunan belajar berjalan seiring dengan pengabdian kepada kebenaran.",
    ],
    relations: ["Ditemui Nabi Muhammad ﷺ dalam peristiwa Isra Mikraj (langit keempat)"],
    glossary: [
      { term: "Shiddiq", definition: "Gelar bagi pribadi yang sangat jujur, konsisten membenarkan kebenaran tanpa keraguan." },
    ],
    imageKey: "astrolabe",
  },
  {
    id: "nuh",
    order: 3,
    name: "Nabi Nuh AS",
    arabicName: "نُوح",
    epithet: "Syaikhul Anbiya / Ulul Azmi",
    ululAzmi: true,
    era: "Era kuno Mesopotamia (tidak bertanggal Masehi pasti)",
    eraGroup: "Awal Kemanusiaan",
    region: "Mesopotamia / Irak kuno",
    locationIds: ["mesopotamia"],
    people: "Kaum penyembah berhala (Wadd, Suwa', Yaghuts, Ya'uq, Nasr)",
    summary:
      "Rasul pertama yang diutus kepada masyarakat luas penyembah berhala, berdakwah dengan kesabaran luar biasa hingga peristiwa banjir besar dan penyelamatan di atas bahtera.",
    quranNarrative:
      "Nabi Nuh berdakwah siang dan malam, terang-terangan maupun sembunyi-sembunyi, selama 950 tahun menurut Surah Al-Ankabut. Kaumnya menolak karena kesombongan sosial dan kesetiaan buta pada patung nenek moyang. Allah memerintahkan Nuh membangun bahtera besar, lalu menenggelamkan orang-orang yang ingkar melalui banjir besar dan menyelamatkan Nuh bersama para pengikut yang beriman, termasuk peristiwa menyedihkan tentang putranya yang memilih menolak ajaran tauhid.",
    quranReferences: [
      { surah: "Nuh (71): 1–28", note: "Surah khusus yang mengisahkan strategi dakwah Nuh dan penolakan kaumnya." },
      { surah: "Hud (11): 25–49", note: "Pembuatan bahtera, banjir besar, dialog dengan putranya, dan berlabuhnya kapal di Bukit Judi." },
      { surah: "Al-Ankabut (29): 14", note: "Penyebutan masa tinggal Nuh bersama kaumnya selama seribu tahun kurang lima puluh tahun." },
    ],
    historyNarrative:
      "Sejarawan klasik menempatkan kawasan dakwah Nuh di daratan Mesopotamia (sekitar Irak modern). Penyebutan Bukit Judi (Al-Judi) dalam Al-Qur'an umumnya dikaitkan oleh ahli tafsir dengan pegunungan di perbatasan Turki–Irak modern, meski identifikasi geografisnya tetap menjadi kajian historis.",
    historyReferences: [
      {
        source: "Shahih al-Bukhari",
        note: "Hadis syafaat menyebut Nuh sebagai rasul pertama yang diutus kepada penduduk bumi yang menyimpang.",
        verification: "Disepakati",
      },
      {
        source: "Tafsir Ibnu Katsir",
        note: "Pembahasan makna nama lima berhala kaum Nuh yang semula adalah nama orang-orang saleh.",
        verification: "Mayoritas Ulama",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Kesabaran dalam dakwah diukur dari keteguhan menjalankan amanah, bukan semata jumlah pengikut.",
      "Ikatan darah tidak menggantikan keimanan pribadi di hadapan Allah.",
    ],
    relations: ["Salah satu Rasul Ulul Azmi", "Awal mula tradisi penyembahan berhala yang kemudian diteruskan di masyarakat Arab pra-Islam"],
    glossary: [
      { term: "Ulul Azmi", definition: "Lima rasul dengan keteguhan dan ujian paling berat: Nuh, Ibrahim, Musa, Isa, dan Muhammad ﷺ." },
      { term: "Bahtera", definition: "Kapal kayu besar yang dibangun Nabi Nuh atas petunjuk wahyu untuk menyelamatkan kaum beriman." },
    ],
    imageKey: "sinai",
  },
  {
    id: "hud",
    order: 4,
    name: "Nabi Hud AS",
    arabicName: "هُود",
    epithet: "Rasul bagi Kaum 'Ad",
    ululAzmi: false,
    era: "Setelah era Nuh AS",
    eraGroup: "Awal Kemanusiaan",
    region: "Al-Ahqaf (Jazirah Arab Selatan)",
    locationIds: ["arab-selatan"],
    people: "Kaum 'Ad (pemilik peradaban Iram)",
    summary:
      "Nabi yang mengingatkan kaum 'Ad—bangsa kuat dan makmur di Jazirah Arab selatan—agar tidak terbuai kekuatan materi serta kembali menyembah Allah.",
    quranNarrative:
      "Kaum 'Ad dianugerahi tubuh kuat, bangunan megah bertiang tinggi (Iram), dan tanah yang subur. Nabi Hud mengajak mereka bertauhid tanpa meminta imbalan duniawi. Karena kesombongan mereka yang merasa tidak ada bangsa lebih kuat dari mereka, Allah mendatangkan angin kencang yang sangat dingin selama tujuh malam delapan hari hingga membinasakan kaum yang menolak beriman.",
    quranReferences: [
      { surah: "Hud (11): 50–60", note: "Seruan tauhid Nabi Hud dan keselamatan dirinya bersama kaum beriman." },
      { surah: "Al-Haqqah (69): 6–8", note: "Gambaran angin dahsyat yang melanda kaum 'Ad." },
      { surah: "Al-Ahqaf (46): 21–26", note: "Penyebutan lokasi Al-Ahqaf dan azab yang awalnya mereka kira awan hujan." },
    ],
    historyNarrative:
      "Para ahli geografi dan tafsir klasik umumnya menempatkan Al-Ahqaf di kawasan bukit pasir antara Hadramaut (Yaman) dan Oman selatan. Kaum 'Ad disebut sebagai salah satu bangsa Arab kuno (al-'Arab al-Ba'idah) sebelum era Arab modern.",
    historyReferences: [
      {
        source: "Tafsir Ibnu Katsir & Ath-Thabari",
        note: "Penjelasan mengenai posisi geografis Al-Ahqaf di selatan Jazirah Arab.",
        verification: "Mayoritas Ulama",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Kemajuan fisik dan arsitektur tidak dapat menyelamatkan suatu bangsa jika moral dan keadilannya runtuh.",
      "Kekuatan sejati selalu bersumber dari rasa syukur dan kerendahan hati.",
    ],
    relations: ["Penerus estafet dakwah tauhid di Jazirah Arab setelah Nuh AS"],
    glossary: [
      { term: "Al-Ahqaf", definition: "Secara bahasa berarti bukit-bukit pasir yang memanjang dan melengkung." },
    ],
    imageKey: "makkah",
  },
  {
    id: "shalih",
    order: 5,
    name: "Nabi Shalih AS",
    arabicName: "صَالِح",
    epithet: "Rasul bagi Kaum Tsamud",
    ululAzmi: false,
    era: "Setelah era Kaum 'Ad",
    eraGroup: "Awal Kemanusiaan",
    region: "Al-Hijr (utara Hijaz)",
    locationIds: ["arab-selatan", "syam"],
    people: "Kaum Tsamud",
    summary:
      "Nabi bagi kaum Tsamud yang ahli memahat rumah di tebing batu, membawa mukjizat unta betina sebagai ujian keadilan dan kepatuhan.",
    quranNarrative:
      "Kaum Tsamud menggantikan peradaban 'Ad dengan keahlian memahat hunian dari bukit batu. Ketika mereka menuntut bukti kenabian, Allah menghadirkan seekor unta betina istimewa dengan aturan pembagian air yang adil. Sekelompok tokoh zalim justru menyembelih unta tersebut secara semena-mena. Allah kemudian menimpakan gempa dan suara menggelegar yang menghancurkan kaum yang ingkar.",
    quranReferences: [
      { surah: "Al-A'raf (7): 73–79", note: "Mukjizat unta Allah dan penolakan golongan sombong kaum Tsamud." },
      { surah: "Asy-Syu'ara (26): 141–159", note: "Peringatan Nabi Shalih agar tidak berbuat kerusakan di bumi." },
      { surah: "Al-Hijr (15): 80–84", note: "Keterangan bahwa kaum Tsamud memahat rumah di pegunungan dengan aman." },
    ],
    historyNarrative:
      "Lokasi Al-Hijr dalam literatur Islam diidentifikasi sebagai wilayah di jalur perdagangan Syam–Hijaz di utara Madinah (dikenal juga sebagai Mada'in Salih / Hegra). Dalam Sirah, Rasulullah ﷺ melintasi kawasan ini saat menuju Tabuk dan menasihati sahabat agar mengambil pelajaran darinya.",
    historyReferences: [
      {
        source: "Shahih al-Bukhari (Kisah Al-Hijr)",
        note: "Pesan Nabi Muhammad ﷺ ketika melewati negeri kaum Tsamud pada ekspedisi Tabuk.",
        verification: "Disepakati",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Ujian keadilan sosial sering kali hadir dalam bentuk berbagi sumber daya alam (seperti air).",
      "Keangkuhan segelintir elite dapat menyeret kerusakan bagi masyarakat yang membiarkannya.",
    ],
    relations: ["Wilayah Al-Hijr kelak dilalui Nabi Muhammad ﷺ saat perjalanan ke Tabuk (9 H)"],
    glossary: [
      { term: "Al-Hijr", definition: "Kawasan pegunungan batu berukir di utara Hijaz yang menjadi bekas pemukiman kuno kaum Tsamud." },
    ],
    imageKey: "sinai",
  },
  {
    id: "ibrahim",
    order: 6,
    name: "Nabi Ibrahim AS",
    arabicName: "إِبْرَاهِيم",
    epithet: "Khalilullah (Kekasih Allah) / Bapak Para Nabi / Ulul Azmi",
    ululAzmi: true,
    era: "Sekitar milenium ke-2 SM (estimasi sejarawan)",
    eraGroup: "Bapak Para Nabi",
    region: "Mesopotamia, Syam, Mesir, dan Makkah",
    locationIds: ["mesopotamia", "syam", "al-quds", "mesir", "makkah"],
    people: "Kaum penyembah berhala & raja zalim di Mesopotamia",
    scripture: "Suhuf Ibrahim",
    summary:
      "Sosok sentral dalam sejarah tauhid yang mematahkan logika penyembahan benda langit dan berhala, berhijrah lintas negeri, serta bersama Ismail membangun kembali Ka'bah di Makkah.",
    quranNarrative:
      "Nabi Ibrahim mencari kebenaran dengan nalar jernih, berdialog lembut dengan ayahnya, dan menghadapi penentangan penguasa zamannya hingga selamat dari api yang dijadikan dingin oleh Allah. Ia berhijrah ke wilayah Syam, diuji dengan penantian keturunan hingga usia senja, serta melaksanakan perintah pengorbanan yang berujung pada syariat kurban. Bersama putranya Ismail, Ibrahim meninggikan fondasi Ka'bah dan berdoa agar Makkah menjadi negeri aman serta lahir rasul dari keturunan mereka.",
    quranReferences: [
      { surah: "Al-An'am (6): 74–83", note: "Renungan nalar Ibrahim dalam menolak penyembahan bintang, bulan, dan matahari." },
      { surah: "Al-Anbiya (21): 51–73", note: "Argumen melawan berhala dan mukjizat api yang menjadi sejuk." },
      { surah: "Al-Baqarah (2): 124–129", note: "Pembangunan fondasi Ka'bah bersama Ismail dan doa diutusnya rasul dari keturunannya." },
      { surah: "Ash-Shaffat (37): 100–111", note: "Ujian perintah penyembelihan sebagai wujud ketaatan total." },
    ],
    historyNarrative:
      "Ulama sejarah mengidentifikasi asal keluarga Ibrahim dari kawasan Ur Kasdim (Irak selatan). Dari dua putranya—Ismail dan Ishaq—lahirlah dua garis besar kenabian: jalur Ismail di Hijaz (berujung pada Nabi Muhammad ﷺ) dan jalur Ishaq di Syam/Palestina (para nabi Bani Israil).",
    historyReferences: [
      {
        source: "Shahih al-Bukhari",
        note: "Riwayat panjang penempatan Hajar dan Ismail di lembah Makkah serta munculnya mata air Zamzam.",
        verification: "Disepakati",
      },
      {
        source: "Al-Bidayah wan-Nihayah (Ibnu Katsir)",
        note: "Penjelasan jalur silsilah para nabi dari keturunan Ibrahim melalui Ismail dan Ishaq.",
        verification: "Mayoritas Ulama",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Keimanan sejati harmonis dengan akal sehat, keberanian bertanya, dan adab berdialog.",
      "Doa seorang pemimpin berdampak lintas generasi hingga ribuan tahun kemudian.",
    ],
    relations: [
      "Ayah dari Nabi Ismail dan Nabi Ishaq",
      "Paman Nabi Luth AS",
      "Fondasi ibadah Haji dan Ka'bah yang diteruskan dalam Sirah Nabi Muhammad ﷺ",
    ],
    glossary: [
      { term: "Hanif", definition: "Sikap beragama yang lurus, condong kepada tauhid murni dan jauh dari kemusyrikan." },
      { term: "Khalilullah", definition: "Gelar kehormatan Nabi Ibrahim yang bermakna kekasih atau sahabat pilihan Allah." },
    ],
    imageKey: "courtyard",
  },
  {
    id: "luth",
    order: 7,
    name: "Nabi Luth AS",
    arabicName: "لُوط",
    epithet: "Rasul di Kota Sodom (Kawasan Syam Selatan)",
    ululAzmi: false,
    era: "Sezaman dengan Nabi Ibrahim AS",
    eraGroup: "Bapak Para Nabi",
    region: "Kota Sodom & sekitar Laut Mati (Syam)",
    locationIds: ["syam"],
    people: "Penduduk kota Sodom dan sekitarnya",
    summary:
      "Keponakan Nabi Ibrahim yang diutus untuk meluruskan kerusakan moral, kekerasan terhadap musafir, dan penyimpangan sosial di kawasan Sodom.",
    quranNarrative:
      "Luth beriman kepada risalah Ibrahim dan ikut berhijrah bersamanya sebelum diutus ke sebuah kota yang dikenal melakukan perampokan, pengkhianatan, serta perilaku melampaui batas. Meski ia memperingatkan secara berulang dan melindungi para tamu yang ternyata adalah malaikat, masyarakatnya tetap menolak. Allah menyelamatkan Luth dan keluarganya yang beriman (kecuali istrinya yang memihak kaum ingkar), lalu membalikkan kota tersebut.",
    quranReferences: [
      { surah: "Hud (11): 77–83", note: "Kedatangan tamu malaikat, kecemasan Luth, dan perintah meninggalkan kota di akhir malam." },
      { surah: "Al-Ankabut (29): 26–35", note: "Pernyataan iman Luth kepada Ibrahim dan dakwahnya di negerinya." },
    ],
    historyNarrative:
      "Para ahli geografi sejarah mengaitkan negeri kaum Luth dengan lembah cekungan sekitar Laut Mati di perbatasan Yordania dan Palestina modern.",
    historyReferences: [
      {
        source: "Tafsir Ath-Thabari & Ibnu Katsir",
        note: "Keterangan mengenai hubungan kekerabatan Luth sebagai putra saudara laki-laki Ibrahim.",
        verification: "Mayoritas Ulama",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Kesalehan pribadi menuntut keberanian menjaga batas moral dan melindungi orang lemah/tamu.",
      "Pembiaran kolektif terhadap kemungkaran akan meruntuhkan tatanan masyarakat.",
    ],
    relations: ["Keponakan dan pengikut awal Nabi Ibrahim AS"],
    glossary: [
      { term: "Sodom", definition: "Nama kota kuno dalam tradisi sejarah untuk pemukiman kaum Nabi Luth di dekat Laut Mati." },
    ],
    imageKey: "makkah",
  },
  {
    id: "ismail",
    order: 8,
    name: "Nabi Ismail AS",
    arabicName: "إِسْمَاعِيل",
    epithet: "Dzabihullah (Yang Sabar dalam Ujian Pengorbanan)",
    ululAzmi: false,
    era: "Sezaman dengan Nabi Ibrahim AS",
    eraGroup: "Bapak Para Nabi",
    region: "Makkah al-Mukarramah",
    locationIds: ["makkah"],
    people: "Kabilah Jurhum & penduduk awal lembah Makkah",
    summary:
      "Putra sulung Nabi Ibrahim dan Siti Hajar yang tumbuh di lembah Makkah, menjadi cikal bakal munculnya sumur Zamzam, pembangunan Ka'bah, dan silsilah Arab Musta'ribah.",
    quranNarrative:
      "Al-Qur'an memuji Ismail sebagai pribadi yang sabar, menepati janji, serta tekun memerintahkan keluarganya menegakkan salat dan zakat. Ia berperan langsung membantu ayahnya meninggikan fondasi Ka'bah dan menjadi teladan ketaatan luar biasa saat menghadapi ujian pengorbanan bersama Ibrahim.",
    quranReferences: [
      { surah: "Al-Baqarah (2): 127–128", note: "Ibrahim dan Ismail bersama-sama membangun fondasi Ka'bah sambil berdoa." },
      { surah: "Maryam (19): 54–55", note: "Pujian Allah atas sifat menepati janji (shadiqul wa'di) Nabi Ismail." },
      { surah: "Ash-Shaffat (37): 102–107", note: "Ketaatan dan kesabaran putra Ibrahim dalam ujian berat." },
    ],
    historyNarrative:
      "Riwayat Shahih al-Bukhari menuturkan secara detail perjalanan Siti Hajar berlari antara Shafa dan Marwah mencari air bagi Ismail kecil, hingga Allah memancarkan mata air Zamzam dan menarik kabilah Jurhum dari Yaman untuk menetap di Makkah. Dari keturunan Ismail inilah kelak lahir Nabi Muhammad ﷺ.",
    historyReferences: [
      {
        source: "Shahih al-Bukhari",
        note: "Kisah Hajar, Shafa-Marwah, mata air Zamzam, dan kedatangan kabilah Jurhum ke Makkah.",
        verification: "Disepakati",
      },
      {
        source: "Sirah Ibnu Hisyam",
        note: "Hubungan nasab kabilah Quraisy dan Nabi Muhammad ﷺ hingga Nabi Ismail AS.",
        verification: "Mayoritas Ulama",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Ketekunan dan doa orang tua (seperti ikhtiar Hajar) melahirkan keberkahan ribuan tahun.",
      "Menepati janji adalah pondasi kepercayaan dalam keluarga dan kepemimpinan.",
    ],
    relations: ["Putra Ibrahim AS", "Leluhur jauh Nabi Muhammad ﷺ melalui jalur Quraisy"],
    glossary: [
      { term: "Arab Musta'ribah", definition: "Sebutan sejarawan untuk bangsa Arab keturunan Ismail yang berasimilasi dengan bahasa dan budaya Arab di Hijaz." },
    ],
    imageKey: "madinah",
  },
  {
    id: "ishaq",
    order: 9,
    name: "Nabi Ishaq AS",
    arabicName: "إِسْحَاق",
    epithet: "Bapak Bani Israil melalui Ya'qub",
    ululAzmi: false,
    era: "Sezaman akhir hayat Nabi Ibrahim AS",
    eraGroup: "Bapak Para Nabi",
    region: "Palestina / Syam (Hebron–Al-Quds)",
    locationIds: ["al-quds", "syam"],
    people: "Penduduk wilayah Kan'an / Syam",
    summary:
      "Putra kedua Nabi Ibrahim dan Siti Sarah yang kelahirannya menjadi kabar gembira dari malaikat, sekaligus mata rantai utama kenabian Bani Israil.",
    quranNarrative:
      "Allah mengabarkan kelahiran Ishaq dan cucunya Ya'qub sebagai anugerah kepada Ibrahim dan Sarah di usia senja. Al-Qur'an menyebut Ishaq sebagai nabi dari kalangan orang-orang saleh, memiliki kekuatan dalam ketaatan, pandangan yang tajam dalam kebenaran, serta senantiasa mengingatkan manusia pada akhirat.",
    quranReferences: [
      { surah: "Hud (11): 71–73", note: "Kabar gembira kelahiran Ishaq dan Ya'qub kepada Siti Sarah." },
      { surah: "Shad (38): 45–47", note: "Pujian atas keteguhan dan kemuliaan Ibrahim, Ishaq, dan Ya'qub." },
    ],
    historyNarrative:
      "Para sejarawan klasik menyebutkan Nabi Ishaq melanjutkan dakwah ayahnya di wilayah Kan'an (Palestina). Sebagian besar nabi setelah zamannya berasal dari keturunan Ishaq melalui putranya, Nabi Ya'qub (Israil).",
    historyReferences: [
      {
        source: "Al-Bidayah wan-Nihayah (Ibnu Katsir)",
        note: "Rincian kehidupan Ishaq di Syam sebagai penerus risalah tauhid Ibrahim.",
        verification: "Mayoritas Ulama",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Kesabaran dalam penantian panjang dibalas Allah dengan keberkahan lintas generasi.",
      "Pendidikan keluarga yang kokoh melahirkan pewaris nilai kebaikan.",
    ],
    relations: ["Putra Ibrahim AS", "Saudara Ismail AS", "Ayah Nabi Ya'qub AS"],
    glossary: [
      { term: "Kan'an", definition: "Sebutan historis wilayah Syam selatan yang mencakup Palestina modern pada masa kuno." },
    ],
    imageKey: "manuscript",
  },
  {
    id: "yaqub",
    order: 10,
    name: "Nabi Ya'qub AS",
    arabicName: "يَعْقُوب",
    epithet: "Israil (Hamba Allah)",
    ululAzmi: false,
    era: "Setelah era Ishaq AS",
    eraGroup: "Bapak Para Nabi",
    region: "Palestina & Mesir",
    locationIds: ["al-quds", "mesir"],
    people: "Keluarga Bani Israil (dua belas suku keturunannya)",
    summary:
      "Putra Nabi Ishaq sekaligus ayah Nabi Yusuf yang menjadi teladan kesabaran indah (shabrun jamil) dan peneguh wasiat tauhid menjelang wafat.",
    quranNarrative:
      "Nabi Ya'qub menghadapi ujian berat ketika terpisah dari putra kesayangannya, Yusuf, hingga penglihatannya memutih karena kesedihan. Meski demikian ia hanya mengadukan kepedihannya kepada Allah dan tidak pernah putus asa dari rahmat-Nya. Menjelang wafat, ia memastikan kepada anak-anaknya agar tetap memegang teguh tauhid kepada Tuhan Ibrahim, Ismail, dan Ishaq.",
    quranReferences: [
      { surah: "Al-Baqarah (2): 132–133", note: "Wasiat tauhid Ya'qub kepada anak-anaknya saat mendekati wafat." },
      { surah: "Yusuf (12): 18, 83–86", note: "Kesabaran indah Ya'qub dan keyakinannya terhadap rahmat Allah." },
    ],
    historyNarrative:
      "Istilah 'Bani Israil' merujuk kepada keturunan Nabi Ya'qub dari dua belas putranya (Al-Asbath). Di akhir hayatnya, Ya'qub bersama keluarganya pindah ke Mesir atas undangan Nabi Yusuf yang saat itu menjabat sebagai pejabat tinggi di sana.",
    historyReferences: [
      {
        source: "Shahih al-Bukhari",
        note: "Hadis yang memuji kemuliaan garis keturunan Yusuf bin Ya'qub bin Ishaq bin Ibrahim.",
        verification: "Disepakati",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Mengadukan kesedihan langsung kepada Allah menjaga ketenangan hati saat menghadapi ujian keluarga.",
      "Harapan kepada rahmat Allah tidak boleh padam meski waktu penantian terasa sangat lama.",
    ],
    relations: ["Putra Ishaq AS", "Ayah Nabi Yusuf AS", "Cikal bakal nama Bani Israil"],
    glossary: [
      { term: "Shabrun Jamil", definition: "Kesabaran yang indah: tetap tenang, tidak berkeluh kesah secara destruktif kepada manusia, dan berprasangka baik kepada Allah." },
    ],
    imageKey: "makkah",
  },
  {
    id: "yusuf",
    order: 11,
    name: "Nabi Yusuf AS",
    arabicName: "يُوسُف",
    epithet: "Al-Karim ibn Al-Karim",
    ululAzmi: false,
    era: "Era Mesir kuno",
    eraGroup: "Bapak Para Nabi",
    region: "Palestina & Mesir",
    locationIds: ["mesir", "al-quds"],
    people: "Masyarakat Mesir dan keluarga Bani Israil",
    summary:
      "Nabi yang kisahnya disebut 'Ahsanul Qashash' (sebaik-baik kisah), melampaui pengkhianatan saudara, perbudakan, dan penjara hingga menjadi bendaharawan Mesir yang adil.",
    quranNarrative:
      "Surah Yusuf mengisahkan perjalanan hidup Nabi Yusuf secara utuh: mimpi sebelas bintang, kedengkian saudara-saudaranya yang membuangnya ke sumur, penjualan dirinya di Mesir, keteguhan menjaga kehormatan diri hingga rela dipenjara, kemampuan menafsirkan mimpi dengan izin Allah, hingga kepemimpinannya mengelola ketahanan pangan Mesir selama masa paceklik dan memaafkan saudara-saudaranya dengan lapang dada.",
    quranReferences: [
      { surah: "Yusuf (12): 1–111", note: "Satu surah penuh yang menguraikan perjalanan ujian, integritas, dan pemaafan Nabi Yusuf." },
    ],
    historyNarrative:
      "Para sejarawan modern berbeda pendapat tentang dinasti Mesir mana yang berkuasa pada masa Yusuf (sering dikaitkan dengan era Hiksos atau Kerajaan Pertengahan). Karena tidak ada teks wahyu yang menetapkan tahun Masehi pasti, museum ini mencatatnya secara jujur sebagai era Mesir kuno tanpa klaim tanggal tunggal.",
    historyReferences: [
      {
        source: "Tafsir Ibnu Katsir",
        note: "Ulasan konteks kepemimpinan ekonomi Nabi Yusuf dan makna pemaafannya terhadap saudara-saudaranya.",
        verification: "Mayoritas Ulama",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Integritas pribadi di masa sempit (penjara) menjadi modal kepercayaan di masa lapang (kepemimpinan).",
      "Memaafkan kesalahan masa lalu saat berada di posisi berkuasa adalah puncak kematangan jiwa.",
    ],
    relations: ["Putra Ya'qub AS", "Menyiapkan konteks keberadaan Bani Israil di Mesir sebelum era Nabi Musa AS"],
    glossary: [
      { term: "Ahsanul Qashash", definition: "Sebutan Al-Qur'an untuk kisah Nabi Yusuf karena keutuhan alur, kedalaman psikologis, dan pesan moralnya." },
    ],
    imageKey: "manuscript",
  },
  {
    id: "ayyub",
    order: 12,
    name: "Nabi Ayyub AS",
    arabicName: "أَيُّوب",
    epithet: "Teladan Kesabaran Utama",
    ululAzmi: false,
    era: "Era kuno di wilayah Syam",
    eraGroup: "Bapak Para Nabi",
    region: "Hauran / Syam",
    locationIds: ["syam"],
    people: "Masyarakat wilayah Syam",
    summary:
      "Nabi dermawan yang diuji dengan kehilangan harta, keluarga, dan penyakit berat selama bertahun-tahun, namun tetap menjaga syukur serta kesabaran.",
    quranNarrative:
      "Al-Qur'an menceritakan bagaimana Nabi Ayyub tetap berdoa dengan penuh adab saat ditimpa kemudaratan berat. Allah mengabulkan doanya dengan memerintahkan ia menghentakkan kakinya hingga memancarkan air sejuk untuk mandi dan minum sebagai kesembuhan, lalu memulihkan keluarganya serta melipatgandakan kebaikan baginya sebagai rahmat.",
    quranReferences: [
      { surah: "Al-Anbiya (21): 83–84", note: "Doa singkat dan penuh adab Ayyub serta pengabulan dari Allah." },
      { surah: "Shad (38): 41–44", note: "Mukjizat air sejuk penyembuhan dan pujian Allah atas kesabaran Ayyub." },
    ],
    historyNarrative:
      "Riwayat hadis menyebutkan durasi ujian penyakit Ayyub berlangsung sekitar 18 tahun (sebagian riwayat menyebut angka lain). Para ulama tafsir meluruskan kisah-kisah berlebihan yang merusak kehormatan kenabiannya—penyakitnya tidak pernah membuat beliau meninggalkan zikir dan syukur.",
    historyReferences: [
      {
        source: "Shahih al-Bukhari",
        note: "Riwayat tentang pemulihan Nabi Ayyub dan sikap tawaduknya terhadap karunia Allah.",
        verification: "Disepakati",
      },
      {
        source: "Tafsir Ibnu Katsir",
        note: "Penyaringan riwayat Israiliyat terkait kisah Ayyub agar sesuai dengan martabat para nabi.",
        verification: "Mayoritas Ulama",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Kesehatan, keluarga, dan kekayaan adalah amanah yang tidak boleh membuat lupa bersyukur.",
      "Doa paling indah tetap menjaga kesantunan dan prasangka baik kepada Allah di tengah penderitaan.",
    ],
    relations: ["Kisahnya disebut bersama para nabi Bani Israil dan Syam dalam Al-Qur'an"],
    glossary: [
      { term: "Israiliyat", definition: "Riwayat-riwayat sejarah dari tradisi Ahli Kitab yang diteliti oleh ulama: diterima jika sesuai Al-Qur'an/hadis sahih, ditolak jika bertentangan." },
    ],
    imageKey: "sinai",
  },
  {
    id: "syuaib",
    order: 13,
    name: "Nabi Syu'aib AS",
    arabicName: "شُعَيْب",
    epithet: "Khatibul Anbiya (Ahli Retorika Para Nabi)",
    ululAzmi: false,
    era: "Sebelum era kenabian Musa AS",
    eraGroup: "Bapak Para Nabi",
    region: "Madyan & Al-Aikah (barat laut Jazirah Arab)",
    locationIds: ["syam", "sinai"],
    people: "Penduduk Madyan dan Ashabul Aikah",
    summary:
      "Nabi yang memperjuangkan keimanan tauhid sekaligus etika ekonomi yang jujur—melarang kecurangan takaran, timbangan, dan perusakan hak orang lain.",
    quranNarrative:
      "Syu'aib diutus kepada masyarakat pedagang yang terbiasa mengurangi timbangan dan takaran. Menariknya, ia menegaskan keterkaitan erat antara ibadah salat dan kejujuran ekonomi—kaumnya bahkan menyindir mengapa salatnya ikut mengatur cara mereka mengelola harta. Karena keengganan mereka memperbaiki keadilan, Allah menimpakan gempa dan azab hari berawan panas (yaum azh-zhullah).",
    quranReferences: [
      { surah: "Hud (11): 84–95", note: "Dakwah kejujuran ekonomi Nabi Syu'aib dan dialog dengan pemuka Madyan." },
      { surah: "Asy-Syu'ara (26): 176–191", note: "Seruan kepada penduduk Al-Aikah agar menepati timbangan yang lurus." },
    ],
    historyNarrative:
      "Madyan secara geografis berada di wilayah barat laut Jazirah Arab di dekat Teluk Aqaba (sekitar perbatasan Arab Saudi–Yordania–Sinai). Dalam tradisi tafsir, tokoh saleh yang menerima Nabi Musa di Madyan sering diidentifikasi sebagai Syu'aib atau kerabatnya, meski sebagian mufasir memberi catatan perbedaan pendapat.",
    historyReferences: [
      {
        source: "Tafsir Ibnu Katsir",
        note: "Penjelasan gelar Khatibul Anbiya karena kefasihan argumentasi Syu'aib dan catatan mengenai identitas mertua Musa.",
        verification: "Mayoritas Ulama",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Agama tidak hanya mengatur ritual ibadah, tetapi juga kejujuran di pasar dan transaksi ekonomi.",
      "Kemampuan berdialog dengan jelas membantu menyampaikan kebenaran secara bermartabat.",
    ],
    relations: ["Wilayah Madyan menjadi tempat persinggahan penting Nabi Musa AS sebelum kenabiannya"],
    glossary: [
      { term: "Madyan", definition: "Kota niaga kuno di jalur strategis antara Hijaz, Sinai, dan Syam." },
    ],
    imageKey: "makkah",
  },
  {
    id: "musa",
    order: 14,
    name: "Nabi Musa AS",
    arabicName: "مُوسَى",
    epithet: "Kalimullah (Yang Berbicara dengan Allah) / Ulul Azmi",
    ululAzmi: true,
    era: "Era Mesir kuno & keluaran dari Mesir (estimasi abad ke-13 SM)",
    eraGroup: "Bani Israil",
    region: "Mesir, Madyan, dan Semenanjung Sinai",
    locationIds: ["mesir", "sinai", "syam"],
    people: "Fir'aun di Mesir dan Bani Israil",
    scripture: "Taurat",
    summary:
      "Nabi yang paling banyak disebut namanya dalam Al-Qur'an, membebaskan Bani Israil dari penindasan Fir'aun dan menerima kitab Taurat di Bukit Thur.",
    quranNarrative:
      "Allah menyelamatkan bayi Musa yang dihanyutkan di Sungai Nil agar tumbuh justru di dalam istana Fir'aun. Setelah sempat tinggal sepuluh tahun di Madyan, Musa menerima wahyu pertama di lembah suci Thuwa (Sinai) dan diutus bersama saudaranya Harun menghadapi kezaliman Fir'aun. Dengan mukjizat tongkat, tangan bercahaya, serta terbelahnya laut, Allah menyelamatkan Bani Israil dan menurunkan wahyu Taurat sebagai pedoman hukum dan moral.",
    quranReferences: [
      { surah: "Thaha (20): 9–98", note: "Wahyu pertama di Sinai, misi ke Fir'aun, hingga ujian patung anak sapi." },
      { surah: "Al-Qashash (28): 3–43", note: "Masa kecil Musa, perjalanan ke Madyan, dan pengangkatan kenabiannya." },
      { surah: "Al-A'raf (7): 103–157", note: "Tantangan mukjizat, pembebasan dari Mesir, dan penerimaan Taurat." },
    ],
    historyNarrative:
      "Identitas firaun mana yang tepat pada masa Musa tetap menjadi diskusi terbuka di kalangan sejarawan modern (sering dikaitkan dengan era Kerajaan Baru Mesir). Dalam Sirah Nabawiyyah, Nabi Musa menjadi tokoh yang sangat penting dalam peristiwa Isra Mikraj terkait keringanan kewajiban salat bagi umat Islam.",
    historyReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Kisah pertemuan Nabi Muhammad ﷺ dengan Musa pada malam Isra Mikraj serta pujian puasa Asyura.",
        verification: "Disepakati",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Kekuasaan zalim sebesar apa pun dapat runtuh di hadapan kebenaran yang ditegakkan dengan sabar.",
      "Kepemimpinan membutuhkan kerja sama tim—seperti Musa yang meminta dukungan Harun.",
    ],
    relations: [
      "Saudara kandung Nabi Harun AS",
      "Salah satu Rasul Ulul Azmi",
      "Kisah perjalanan belajar bersama Khidr (Al-Kahfi: 60–82)",
    ],
    glossary: [
      { term: "Kalimullah", definition: "Gelar Nabi Musa karena beliau diajak berbicara langsung oleh Allah tanpa perantara malaikat." },
      { term: "Taurat", definition: "Kitab suci yang diturunkan Allah kepada Nabi Musa sebagai petunjuk hukum dan akidah bagi Bani Israil." },
    ],
    imageKey: "sinai",
  },
  {
    id: "harun",
    order: 15,
    name: "Nabi Harun AS",
    arabicName: "هَارُون",
    epithet: "Pendamping Risalah Musa AS",
    ululAzmi: false,
    era: "Sezaman dengan Nabi Musa AS",
    eraGroup: "Bani Israil",
    region: "Mesir dan Semenanjung Sinai",
    locationIds: ["mesir", "sinai"],
    people: "Fir'aun & Bani Israil",
    summary:
      "Kakak Nabi Musa yang diangkat sebagai nabi pendamping karena kefasihan bahasanya dan peran tenangnya menjaga persatuan kaum.",
    quranNarrative:
      "Atas doa Nabi Musa agar saudaranya diberi peran sebagai penguat risalah, Allah mengangkat Harun menjadi nabi. Saat Musa bermunajat di Bukit Thur selama empat puluh malam, Harun diamanahi menjaga Bani Israil dan berusaha keras mencegah penyembahan patung anak sapi buatan Samiri sembari menjaga agar kaum tidak terpecah belah.",
    quranReferences: [
      { surah: "Maryam (19): 53", note: "Harun dianugerahkan sebagai nabi untuk mendampingi Musa." },
      { surah: "Thaha (20): 29–36, 90–94", note: "Doa Musa dan peringatan lembut Harun kepada Bani Israil." },
    ],
    historyNarrative:
      "Riwayat hadis Isra Mikraj menyebutkan pertemuan Rasulullah ﷺ dengan Nabi Harun di langit kelima. Dalam tradisi Sirah, Nabi Muhammad ﷺ pernah mengibaratkan posisi Ali bin Abi Thalib saat tertinggal di Madinah pada ekspedisi Tabuk seperti posisi Harun bagi Musa—namun ditegaskan tidak ada nabi lagi setelah beliau.",
    historyReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Hadis mengenai kedudukan Harun mendampingi Musa saat menuju Bukit Thur.",
        verification: "Disepakati",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Kerja sama yang saling melengkapi memperkuat keberhasilan misi besar.",
      "Pemimpin yang bijak menimbang cara mencegah perpecahan saat meluruskan kesalahan umat.",
    ],
    relations: ["Saudara sekaligus pendamping Nabi Musa AS"],
    glossary: [
      { term: "Samiri", definition: "Tokoh pembuat patung anak sapi emas yang menyesatkan sebagian Bani Israil saat Musa bermunajat." },
    ],
    imageKey: "sinai",
  },
  {
    id: "dzulkifli",
    order: 16,
    name: "Nabi Dzulkifli AS",
    arabicName: "ذُو الْكِفْل",
    epithet: "Pemilik Keteguhan & Amanah",
    ululAzmi: false,
    era: "Antara masa Musa dan Dawud (para ulama berbeda rincian)",
    eraGroup: "Bani Israil",
    region: "Syam / Mesopotamia (riwayat sejarah)",
    locationIds: ["mesopotamia", "syam"],
    people: "Bani Israil / masyarakat Syam",
    summary:
      "Nabi yang secara khusus dipuji Al-Qur'an sebagai teladan kesabaran, kebaikan, dan masuk dalam rahmat Allah.",
    quranNarrative:
      "Nama Dzulkifli disebut dua kali dalam Al-Qur'an bersama Ismail dan Idris, serta bersama Ismail dan Al-Yasa'. Keduanya memuji Dzulkifli sebagai hamba Allah yang sabar dan termasuk golongan orang-orang terpilih (al-akhyar).",
    quranReferences: [
      { surah: "Al-Anbiya (21): 85–86", note: "Dzulkifli disebut bersama Ismail dan Idris sebagai sosok penyabar." },
      { surah: "Shad (38): 48", note: "Dzulkifli termasuk orang-orang terbaik pilihan Allah." },
    ],
    historyNarrative:
      "Dalam literatur tafsir, gelar Dzulkifli ('pemilik bagian/tanggungan') sering dikaitkan dengan kisah seorang pemimpin adil yang sanggup menanggung amanah berpuasa di siang hari, beribadah di malam hari, dan tidak marah saat memutuskan perkara masyarakat. Sebagian ulama juga membahas kemungkinan ia adalah nama lain seorang nabi dalam riwayat terdahulu, tanpa kepastian tunggal.",
    historyReferences: [
      {
        source: "Tafsir Ibnu Katsir & Ath-Thabari",
        note: "Beragam riwayat mengenai asal gelar Dzulkifli dan latar tempat tinggalnya; dicatat dengan kehati-hatian.",
        verification: "Riwayat dengan Catatan",
      },
    ],
    verificationStatus: "Mayoritas Ulama",
    lessons: [
      "Konsistensi menjaga komitmen dan mengendalikan amarah adalah tanda kedewasaan spiritual.",
    ],
    relations: ["Dikelompokkan Al-Qur'an bersama Ismail, Idris, dan Al-Yasa'"],
    glossary: [
      { term: "Dzulkifli", definition: "Gelar yang berarti 'orang yang sanggup menanggung janji/amanah'." },
    ],
    imageKey: "astrolabe",
  },
  {
    id: "dawud",
    order: 17,
    name: "Nabi Dawud AS",
    arabicName: "دَاوُد",
    epithet: "Khalifah yang Adil & Penerima Zabur",
    ululAzmi: false,
    era: "Sekitar abad ke-10 SM (estimasi sejarah)",
    eraGroup: "Bani Israil",
    region: "Palestina / Al-Quds",
    locationIds: ["al-quds"],
    people: "Bani Israil",
    scripture: "Zabur",
    summary:
      "Nabi sekaligus raja yang memadukan keberanian, keadilan hukum, keahlian bekerja mandiri (membuat baju besi), dan ketekunan zikir yang menundukkan gunung serta burung.",
    quranNarrative:
      "Dawud mengalahkan pemimpin zalim Jalut saat ia masih muda. Allah lalu memberinya kerajaan, hikmah, kitab Zabur, suara merdu yang mengiringi tasbih alam semesta, serta kemampuan melunakkan besi untuk membuat baju zirah. Al-Qur'an menegaskan amanahnya sebagai khalifah untuk memutuskan perkara di antara manusia dengan adil dan tidak mengikuti hawa nafsu.",
    quranReferences: [
      { surah: "Al-Baqarah (2): 251", note: "Kemenangan Dawud atas Jalut serta anugerah kerajaan dan hikmah." },
      { surah: "Shad (38): 17–26", note: "Tasbih bersama gunung dan burung, serta pesan keadilan seorang khalifah." },
      { surah: "Saba (34): 10–11", note: "Keutamaan melunakkan besi dan membuat baju zirah dengan rapi." },
    ],
    historyNarrative:
      "Dalam hadis sahih, puasa Nabi Dawud (sehari berpuasa, sehari berbuka) dan salat malamnya dipuji Rasulullah ﷺ sebagai pola ibadah sunah paling utama. Para ulama sejarah juga mencatat kehati-hatian terhadap riwayat tidak sahih dalam kisah ujian peradilan dua orang bersengketa.",
    historyReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Pujian Nabi Muhammad ﷺ terhadap puasa dan salat malam Nabi Dawud serta kemandiriannya mencari nafkah.",
        verification: "Disepakati",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Kekuasaan tertinggi tidak menghalangi seorang pemimpin untuk bekerja mandiri dan hidup sederhana.",
      "Pemimpin wajib mendengarkan semua pihak secara berimbang sebelum memutuskan perkara.",
    ],
    relations: ["Ayah Nabi Sulaiman AS", "Membangun tradisi kepemimpinan kenabian di Al-Quds"],
    glossary: [
      { term: "Zabur", definition: "Kitab suci berisi pujian, zikir, dan petunjuk moral yang diturunkan kepada Nabi Dawud." },
    ],
    imageKey: "courtyard",
  },
  {
    id: "sulaiman",
    order: 18,
    name: "Nabi Sulaiman AS",
    arabicName: "سُلَيْمَان",
    epithet: "Nabi Raja & Penguasa Kerajaan Agung",
    ululAzmi: false,
    era: "Sekitar abad ke-10 SM (estimasi sejarah)",
    eraGroup: "Bani Israil",
    region: "Palestina / Al-Quds & hubungan dengan Negeri Saba'",
    locationIds: ["al-quds", "arab-selatan"],
    people: "Bani Israil dan dialog diplomatik dengan Ratu Saba'",
    summary:
      "Pewaris ilmu dan kerajaan Nabi Dawud yang dikaruniai pemahaman bahasa hewan, kendali atas angin, serta kebijaksanaan mengelola kekuasaan besar sambil tetap bersyukur.",
    quranNarrative:
      "Sejak muda Sulaiman dikenal bijak dalam memutus perkara. Allah menundukkan angin dan pasukan dari kalangan jin, manusia, serta burung di bawah kepemimpinannya. Namun alur terpenting Al-Qur'an justru menonjolkan kerendahan hatinya: saat mendengar suara semut kecil ia tersenyum dan bersyukur, dan saat berinteraksi dengan Ratu Saba' (Balqis) ia memilih jalur surat diplomatik yang mengajak pada tauhid.",
    quranReferences: [
      { surah: "An-Naml (27): 15–44", note: "Bahasa semut, laporan burung Hud-hud, dan dakwah diplomatik ke Negeri Saba'." },
      { surah: "Saba (34): 12–14", note: "Anugerah angin serta kisah wafatnya Sulaiman untuk meluruskan pemahaman ghaib." },
    ],
    historyNarrative:
      "Kerajaan Saba' dalam sejarah Arab kuno terletak di wilayah Yaman modern. Para ulama sejarah juga mencatat pembangunan ulang dan perluasan Baitul Maqdis pada era Sulaiman sebagaimana disebut dalam hadis mengenai jarak pembangunan Masjidil Haram dan Masjidil Aqsa.",
    historyReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Keterangan mengenai doa Nabi Sulaiman dan keterkaitannya dengan pemugaran Baitul Maqdis.",
        verification: "Disepakati",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Kekayaan dan kekuasaan puncak adalah ujian rasa syukur ('hadza min fadhli Rabbi').",
      "Diplomasi yang santun sering kali lebih efektif daripada konfrontasi bersenjata.",
    ],
    relations: ["Putra Nabi Dawud AS", "Terhubung secara geografis dengan peradaban Negeri Saba' di Yaman"],
    glossary: [
      { term: "Baitul Maqdis", definition: "Kawasan suci di Al-Quds (Yerusalem) tempat berdirinya Masjidil Aqsa." },
    ],
    imageKey: "courtyard",
  },
  {
    id: "ilyas",
    order: 19,
    name: "Nabi Ilyas AS",
    arabicName: "إِلْيَاس",
    epithet: "Penentang Penyembahan Ba'l",
    ululAzmi: false,
    era: "Era pasca-Sulaiman pada masa Bani Israil",
    eraGroup: "Bani Israil",
    region: "Syam / Ba'labak (Lebanon modern)",
    locationIds: ["syam"],
    people: "Kaum penyembah berhala Ba'l",
    summary:
      "Nabi yang mengingatkan masyarakatnya di kawasan Syam agar meninggalkan pemujaan berhala Ba'l dan kembali kepada Allah, Pencipta yang terbaik.",
    quranNarrative:
      "Al-Qur'an menyebut Ilyas termasuk golongan rasul yang menegur kaumnya dengan tegas namun jernih: apakah pantas mereka menyeru Ba'l dan meninggalkan Allah, Tuhan mereka dan Tuhan leluhur mereka? Meski didustakan, Allah mengabadikan salam penghormatan untuk Ilyas sepanjang sejarah.",
    quranReferences: [
      { surah: "Ash-Shaffat (37): 123–132", note: "Dakwah Ilyas melawan pemujaan Ba'l dan salam abadi baginya." },
      { surah: "Al-An'am (6): 85", note: "Ilyas disebut bersama Zakariya, Yahya, dan Isa sebagai orang-orang saleh." },
    ],
    historyNarrative:
      "Sejarawan klasik sering mengaitkan lokasi dakwah Nabi Ilyas dengan kota kuno Ba'labak (Baalbek di Lebanon modern), dinamai sesuai berhala Ba'l yang disembah masyarakat saat itu.",
    historyReferences: [
      {
        source: "Tafsir Ibnu Katsir",
        note: "Penjelasan mengenai berhala Ba'l dan keterkaitan Ilyas sebagai pendahulu dakwah Al-Yasa'.",
        verification: "Mayoritas Ulama",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Kesetiaan pada prinsip tauhid menuntut keberanian bersuara saat mayoritas masyarakat menyimpang.",
    ],
    relations: ["Penerus dakwahnya adalah Nabi Al-Yasa' (Ilyasa') AS"],
    glossary: [
      { term: "Ba'l", definition: "Nama berhala sesembahan utama yang dipuja kaum Nabi Ilyas di wilayah Syam." },
    ],
    imageKey: "sinai",
  },
  {
    id: "ilyasa",
    order: 20,
    name: "Nabi Ilyasa' AS",
    arabicName: "الْيَسَع",
    epithet: "Penerus Risalah Nabi Ilyas AS",
    ululAzmi: false,
    era: "Segera setelah Nabi Ilyas AS",
    eraGroup: "Bani Israil",
    region: "Syam / Palestina",
    locationIds: ["syam", "al-quds"],
    people: "Bani Israil di wilayah Syam",
    summary:
      "Nabi pilihan Allah yang melanjutkan estafet dakwah dan pemeliharaan tauhid di kalangan Bani Israil setelah Nabi Ilyas.",
    quranNarrative:
      "Al-Qur'an menyebut nama Al-Yasa' (Ilyasa') dua kali, menegaskan bahwa ia diberi kelebihan di atas manusia pada zamannya bersama Ismail, Yunus, dan Luth, serta termasuk golongan hamba-hamba terbaik (al-akhyar).",
    quranReferences: [
      { surah: "Al-An'am (6): 86", note: "Penyebutan Al-Yasa' sebagai nabi yang dilebihkan Allah." },
      { surah: "Shad (38): 48", note: "Penegasan bahwa Al-Yasa' termasuk golongan orang terbaik." },
    ],
    historyNarrative:
      "Menurut literatur tarikh dan tafsir klasik, Ilyasa' adalah murid sekaligus penerus Nabi Ilyas yang membimbing Bani Israil dengan tekun agar tetap berjalan di atas syariat tauhid.",
    historyReferences: [
      {
        source: "Al-Bidayah wan-Nihayah (Ibnu Katsir)",
        note: "Catatan ringkas mengenai peran Ilyasa' sebagai penerus langsung Nabi Ilyas.",
        verification: "Mayoritas Ulama",
      },
    ],
    verificationStatus: "Mayoritas Ulama",
    lessons: [
      "Keberlanjutan ajaran kebaikan membutuhkan kaderisasi dan penerus yang setia pada nilai.",
    ],
    relations: ["Penerus dakwah Nabi Ilyas AS"],
    glossary: [
      { term: "Al-Akhyar", definition: "Golongan hamba pilihan Allah yang paling baik akhlak, keikhlasan, dan ketaatannya." },
    ],
    imageKey: "madinah",
  },
  {
    id: "yunus",
    order: 21,
    name: "Nabi Yunus AS",
    arabicName: "يُونُس",
    epithet: "Dzun Nun (Pemilik Ikan Paus)",
    ululAzmi: false,
    era: "Era Asyur kuno (Niniveh / Irak utara)",
    eraGroup: "Bani Israil",
    region: "Niniveh (dekat Mosul, Irak modern)",
    locationIds: ["mesopotamia"],
    people: "Penduduk kota besar Niniveh (100.000 lebih)",
    summary:
      "Nabi yang sempat meninggalkan kaumnya sebelum turun izin Allah, lalu belajar ketundukan dalam kegelapan perut ikan besar hingga doanya diabadikan sepanjang masa.",
    quranNarrative:
      "Ketika kaumnya menolak dakwah, Yunus pergi meninggalkan kota dalam keadaan marah sebelum menerima perintah Allah. Dalam perjalanan laut, ia terlempar ke samudra dan ditelan ikan besar. Di dalam tiga kegelapan (malam, laut, dan perut ikan), Yunus memanjatkan tasbih pengakuan salah (La ilaha illa Anta subhanaka inni kuntu minazh-zhalimin). Allah menyelamatkannya, sementara kaum Niniveh sendiri bertobat massal dan menjadi satu-satunya kaum yang terhindar dari azab karena beriman tepat waktu.",
    quranReferences: [
      { surah: "Al-Anbiya (21): 87–88", note: "Doa Dzun Nun dan janji Allah menyelamatkan orang-orang beriman." },
      { surah: "Ash-Shaffat (37): 139–148", note: "Peristiwa undian di kapal, perut ikan, pemulihan, dan imannya lebih dari 100.000 penduduk." },
      { surah: "Yunus (10): 98", note: "Keunikan kaum Yunus yang beriman sebelum azab menimpa." },
    ],
    historyNarrative:
      "Dalam literatur tafsir, negeri Nabi Yunus disebut Ninaway (Niniveh), ibu kota bersejarah di tepi Sungai Tigris (Irak utara). Nabi Muhammad ﷺ juga mengajarkan untuk menghormati Yunus dan tidak merendahkan kedudukan kenabiannya.",
    historyReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Peringatan Nabi Muhammad ﷺ agar tidak mengutamakan diri secara meremehkan dibanding Yunus bin Matta.",
        verification: "Disepakati",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Tidak boleh berputus asa terhadap perubahan sebuah masyarakat—hati manusia bisa berbalik menuju kebaikan.",
      "Mengakui kekurangan diri dengan tulus adalah kunci jalan keluar dari kesulitan paling gelap.",
    ],
    relations: ["Kisahnya disebut Rasulullah ﷺ saat kembali dari Thaif melalui interaksi dengan Addas (penduduk Niniveh)"],
    glossary: [
      { term: "Dzun Nun", definition: "Gelar Nabi Yunus yang secara harfiah berarti 'orang yang berkaitan dengan ikan besar'." },
    ],
    imageKey: "sinai",
  },
  {
    id: "zakariya",
    order: 22,
    name: "Nabi Zakariya AS",
    arabicName: "زَكَرِيَّا",
    epithet: "Pelindung Maryam & Ayah Nabi Yahya AS",
    ululAzmi: false,
    era: "Abad ke-1 SM (menjelang kelahiran Isa AS)",
    eraGroup: "Bani Israil",
    region: "Palestina / Baitul Maqdis",
    locationIds: ["al-quds"],
    people: "Bani Israil di sekitar Baitul Maqdis",
    summary:
      "Imam dan nabi yang mengasuh Maryam dengan penuh kasih, serta terus berdoa di usia senja memohon keturunan penerus risalah hingga dikaruniai Nabi Yahya.",
    quranNarrative:
      "Saat melihat rezeki istimewa di mihrab Maryam, iman Zakariya tergugah untuk memanjatkan doa lembut agar diberi pewaris kebaikan meski rambutnya telah memutih dan istrinya mandul. Allah mengabulkan doanya dengan kabar gembira kelahiran Yahya yang menjadi pembenar kalimat Allah dan pribadi yang mulia.",
    quranReferences: [
      { surah: "Maryam (19): 1–11", note: "Doa lirih Nabi Zakariya dan kabar gembira kelahiran Yahya." },
      { surah: "Ali Imran (3): 37–41", note: "Pengasuhan Maryam dan doa Zakariya di mihrab." },
    ],
    historyNarrative:
      "Hadis sahih menyebutkan bahwa Nabi Zakariya berprofesi sebagai tukang kayu (najjar) yang bekerja dengan tangannya sendiri. Sebagian riwayat sejarah menuturkan ia wafat sebagai syahid pada masa pergolakan di Palestina, walau detailnya berbeda-beda di antara sejarawan.",
    historyReferences: [
      {
        source: "Shahih Muslim",
        note: "Keterangan bahwa Nabi Zakariya adalah seorang tukang kayu.",
        verification: "Disepakati",
      },
      {
        source: "Al-Bidayah wan-Nihayah (Ibnu Katsir)",
        note: "Catatan perbedaan riwayat mengenai akhir hayat Nabi Zakariya.",
        verification: "Riwayat dengan Catatan",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Jangan membatasi harapan doa hanya karena keterbatasan usia atau perhitungan manusia.",
      "Pendidikan generasi penerus yang amanah adalah warisan terpenting seorang tokoh agama.",
    ],
    relations: ["Pengasuh Siti Maryam (ibunda Nabi Isa AS)", "Ayah Nabi Yahya AS"],
    glossary: [
      { term: "Mihrab", definition: "Ruang ibadah atau tempat khusus untuk berdoa dan mengabdi di Baitul Maqdis." },
    ],
    imageKey: "courtyard",
  },
  {
    id: "yahya",
    order: 23,
    name: "Nabi Yahya AS",
    arabicName: "يَحْيَى",
    epithet: "Pemimpin Mulia, Suci, dan Berbakti",
    ululAzmi: false,
    era: "Awal abad ke-1 M",
    eraGroup: "Bani Israil",
    region: "Palestina / Syam",
    locationIds: ["al-quds", "syam"],
    people: "Bani Israil",
    summary:
      "Putra Nabi Zakariya yang diberi hikmah sejak kanak-kanak, hidup penuh kasih sayang, kesucian diri, dan keberanian membela kebenaran.",
    quranNarrative:
      "Al-Qur'an memerintahkan Yahya memegang teguh kitab (hukum Tuhan) dengan sungguh-sungguh sejak kecil. Ia digambarkan sebagai pribadi yang memiliki kelembutan hati (hanan), suci jiwa, sangat berbakti kepada kedua orang tuanya, serta tidak pernah bersikap sombong maupun durhaka.",
    quranReferences: [
      { surah: "Maryam (19): 12–15", note: "Sifat hikmah, kasih sayang, kesucian, dan bakti Yahya sejak masa kanak-kanak." },
      { surah: "Ali Imran (3): 39", note: "Peran Yahya membenarkan kalimat Allah (kelahiran Isa AS)." },
    ],
    historyNarrative:
      "Dalam riwayat Isra Mikraj, Nabi Muhammad ﷺ bertemu dengan Nabi Yahya bersama sepupunya, Nabi Isa, di langit kedua. Sejarawan klasik menyebutkan Nabi Yahya syahid karena keberaniannya menolak penyimpangan hukum penguasa setempat di kawasan Syam/Palestina.",
    historyReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Pertemuan Rasulullah ﷺ dengan Yahya dan Isa di langit kedua pada malam Isra Mikraj.",
        verification: "Disepakati",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Kecerdasan spiritual harus berjalan bersama kelembutan hati dan bakti kepada orang tua.",
      "Prinsip kebenaran tidak boleh dikorbankan demi menyenangkan penguasa.",
    ],
    relations: ["Putra Nabi Zakariya AS", "Kerabat dan sezaman dengan Nabi Isa AS"],
    glossary: [
      { term: "Hanan", definition: "Kelembutan hati, empati, dan kasih sayang yang tulus kepada sesama." },
    ],
    imageKey: "madinah",
  },
  {
    id: "isa",
    order: 24,
    name: "Nabi Isa AS",
    arabicName: "عِيسَى",
    epithet: "Al-Masih / Ruhullah / Ulul Azmi",
    ululAzmi: true,
    era: "Awal abad ke-1 M (Palestina)",
    eraGroup: "Bani Israil",
    region: "Palestina (Nazaret, Betlehem, Al-Quds)",
    locationIds: ["al-quds"],
    people: "Bani Israil",
    scripture: "Injil",
    summary:
      "Putra Siti Maryam yang lahir secara mukjizat tanpa ayah, menerima kitab Injil, dan mengajak Bani Israil kembali kepada inti tauhid serta kasih sayang.",
    quranNarrative:
      "Al-Qur'an memuliakan kelahiran Isa dari perawan suci Maryam sebagai tanda kebesaran Allah. Sejak bayi ia berbicara membela kehormatan ibunya. Sebagai rasul kepada Bani Israil, Allah memberinya kitab Injil dan berbagai mukjizat dengan izin-Nya: menyembuhkan orang buta sejak lahir dan penyakit kusta, serta menghidupkan orang mati. Al-Qur'an menegaskan Isa adalah hamba dan rasul Allah—bukan Tuhan—dan menyampaikan kabar gembira akan datangnya rasul sesudahnya bernama Ahmad (Muhammad ﷺ). Allah menyelamatkannya dengan mengangkatnya ke sisi-Nya.",
    quranReferences: [
      { surah: "Maryam (19): 16–36", note: "Kelahiran Isa AS dan penegasan dirinya sebagai hamba Allah yang diberi kitab." },
      { surah: "Ali Imran (3): 45–55", note: "Mukjizat Isa, pengikut setia (Hawariyyun), dan pengangkatan dirinya." },
      { surah: "Ash-Shaff (61): 6", note: "Kabar gembira datangnya seorang rasul bernama Ahmad." },
      { surah: "An-Nisa (4): 157–158", note: "Penegasan bahwa Isa tidak dibunuh dan tidak disalib, melainkan diangkat Allah." },
    ],
    historyNarrative:
      "Rentang waktu antara Nabi Isa dan Nabi Muhammad ﷺ (sekitar enam abad) dikenal dalam literatur Islam sebagai masa fatrah—yakni terputusnya pengutusan nabi baru hingga turunnya wahyu terakhir di Gua Hira.",
    historyReferences: [
      {
        source: "Shahih al-Bukhari & Muslim",
        note: "Hadis bahwa Nabi Muhammad ﷺ adalah orang paling dekat dengan Isa bin Maryam karena tidak ada nabi di antara keduanya.",
        verification: "Disepakati",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Agama sejati melunakkan hati yang keras dengan kasih sayang, keadilan, dan kepedulian kepada kaum lemah.",
      "Seluruh para nabi membawa risalah dasar yang sama: tauhid kepada Allah Yang Maha Esa.",
    ],
    relations: ["Putra Siti Maryam", "Salah satu Rasul Ulul Azmi", "Menyampaikan kabar gembira kelahiran Nabi Muhammad ﷺ"],
    glossary: [
      { term: "Hawariyyun", definition: "Para pengikut dan penolong setia Nabi Isa yang belajar serta menyebarkan ajarannya." },
      { term: "Masa Fatrah", definition: "Masa jeda terputusnya pengutusan rasul antara Nabi Isa dan Nabi Muhammad ﷺ." },
    ],
    imageKey: "manuscript",
  },
  {
    id: "muhammad",
    order: 25,
    name: "Nabi Muhammad ﷺ",
    arabicName: "مُحَمَّد",
    epithet: "Khatamul Anbiya / Rahmatan lil 'Alamin / Ulul Azmi",
    ululAzmi: true,
    era: "Sekitar 570/571 M – 632 M (11 H)",
    eraGroup: "Jazirah Arab & Penutup",
    region: "Makkah, Madinah, dan seluruh Jazirah Arab",
    locationIds: ["makkah", "madinah", "thaif", "badar", "hudaibiyah", "al-quds", "habasyah"],
    people: "Seluruh umat manusia (Rahmatan lil 'Alamin)",
    scripture: "Al-Qur'an",
    summary:
      "Nabi dan rasul terakhir yang menyempurnakan ajaran seluruh nabi sebelumnya, menerima wahyu Al-Qur'an, serta membangun peradaban Madinah yang berkeadilan dan penuh kasih sayang.",
    quranNarrative:
      "Al-Qur'an memperkenalkan Nabi Muhammad ﷺ sebagai rahmat bagi seluruh alam, teladan yang baik (uswatun hasanah), pemilik akhlak yang agung, serta penutup para nabi. Seluruh kehidupan kenabiannya—sekitar 23 tahun (13 tahun di Makkah dan 10 tahun di Madinah)—terekam dalam bimbingan wahyu Al-Qur'an yang terjaga hingga kini.",
    quranReferences: [
      { surah: "Al-Ahzab (33): 21 & 40", note: "Rasulullah sebagai teladan terbaik dan penutup para nabi." },
      { surah: "Al-Anbiya (21): 107", note: "Misi pengutusan Nabi Muhammad sebagai rahmat bagi seluruh alam." },
      { surah: "Al-Qalam (68): 4", note: "Kesaksian Al-Qur'an atas keluhuran akhlak beliau." },
    ],
    historyNarrative:
      "Kisah lengkap beliau diuraikan secara kronologis dan mendalam dalam pilar kedua museum ini: 21 Bab Sirah Nabawiyyah—mulai dari kondisi Arab pra-Islam hingga warisan ajaran dan keteladanan beliau bagi dunia.",
    historyReferences: [
      {
        source: "Shahih al-Bukhari, Shahih Muslim, Sirah Ibnu Hisyam",
        note: "Sumber primer paling luas dan terverifikasi dalam sejarah kehidupan Nabi Muhammad ﷺ.",
        verification: "Disepakati",
      },
    ],
    verificationStatus: "Disepakati",
    lessons: [
      "Kesuksesan risalah dibangun dengan kejujuran, kesabaran menghadapi penolakan, dan pemaafan di puncak kemenangan.",
      "Seluruh 25 Rasul membentuk satu kesatuan sejarah petunjuk dari Adam hingga Muhammad ﷺ.",
    ],
    relations: [
      "Penutup rangkaian 25 Rasul",
      "Keturunan Nabi Ibrahim melalui jalur Nabi Ismail AS",
      "Dijelaskan lengkap dalam 21 Bab Sirah Nabawiyyah",
    ],
    glossary: [
      { term: "Khatamul Anbiya", definition: "Penutup atau penyempurna rangkaian para nabi dan rasul yang diutus Allah." },
      { term: "Sirah Nabawiyyah", definition: "Disiplin ilmu sejarah yang mengkaji seluruh perjalanan hidup Nabi Muhammad ﷺ secara kronologis." },
    ],
    imageKey: "courtyard",
  },
];
