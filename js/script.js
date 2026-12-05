'use strict';


  //  1. DATA SUMBER (Katalog Gunung, Panduan, Perlengkapan, & Artikel)

const MOUNTAINS_DATA = [
  {
    id: 'gunung-prau',
    name: 'Gunung Prau',
    province: 'Jawa Tengah',
    region: 'Dataran Tinggi Dieng (Wonosobo, Banjarnegara, Kendal, Batang)',
    elevation: 2590,
    elevationFormatted: '2.590 mdpl',
    image: 'assets/images/gunung-prau.jpg',
    imageAlt: 'Punggungan rumput Gunung Prau saat matahari terbit dengan pemandangan Gunung Sindoro dan Sumbing',
    shortDesc:
      'Destinasi populer di Dataran Tinggi Dieng yang dikenal dengan hamparan bukit teletubbies dan panorama matahari terbit.',
    fullDesc:
      'Gunung Prau merupakan bagian dari kawasan Dataran Tinggi Dieng di Jawa Tengah. Punggungannya yang luas dan terbuka menawarkan pemandangan gunung-gunung di sekitarnya seperti Sindoro, Sumbing, Merapi, dan Merbabu pada cuaca cerah.',
    characteristics:
      'Didominasi jalur tanah berundak dan punggungan padang rumput terbuka di area puncak. Suhu malam hingga dini hari dapat terasa sangat dingin dan berangin karena minimnya tutupan pepohonan di puncak.',
    trails: [
      'Jalur Patak Banteng (sering dipilih karena jarak tempuh relatif singkat dengan tanjakan cukup curam)',
      'Jalur Dieng Kulon / Kalilembu',
      'Jalur Dwarawati',
      'Jalur Wates & Igirmranak',
    ],
    durationNote:
      'Perkiraan umum pendakian sekitar 2–4 jam menuju area perkemahan, bergantung pada jalur yang dipilih, kondisi fisik, serta cuaca. Pastikan estimasi waktu dengan pengelola basecamp.',
    facilities:
      'Area basecamp pendakian umumnya memiliki area registrasi, tempat parkir, toilet, dan warung warga. Ketersediaan sumber air di jalur atas terbatas; konfirmasi kondisi air dan fasilitas kepada petugas basecamp.',
    safetyNotes:
      'Gunakan jaket penahan angin dan perlengkapan tidur hangat karena suhu di area puncak sering turun drastis pada malam hari. Selalu cek informasi resmi pengelola basecamp terkait jadwal buka jalur, kuota, dan aturan registrasi.',
  },
  {
    id: 'gunung-papandayan',
    name: 'Gunung Papandayan',
    province: 'Jawa Barat',
    region: 'Kabupaten Garut, Jawa Barat',
    elevation: 2665,
    elevationFormatted: '2.665 mdpl',
    image: 'assets/images/gunung-papandayan.jpg',
    imageAlt: 'Jalur pendakian Gunung Papandayan melewati hutan pegunungan dan padang edelweiss di Jawa Barat',
    shortDesc:
      'Gunung api aktif dengan lanskap kawah belerang, hutan mati yang ikonik, serta padang edelweiss di Tegal Alun.',
    fullDesc:
      'Gunung Papandayan terletak di Kabupaten Garut, Jawa Barat. Gunung ini memiliki lanskap beragam mulai dari kawasan kawah aktif, hutan montana, area perkemahan Pondok Saladah, hingga padang bunga edelweiss di Tegal Alun.',
    characteristics:
      'Jalur relatif landai di beberapa segmen dengan medan berbatu di sekitar kawasan kawah. Bau belerang dapat tercium cukup kuat di area kawah aktif sehingga pendaki perlu menjaga jarak aman.',
    trails: [
      'Jalur Camp David / Gerbang Taman Wisata Alam Papandayan (akses utama yang umum digunakan)',
      'Jalur Pangalengan (jalur lintas yang memerlukan koordinasi dan persiapan lebih matang)',
    ],
    durationNote:
      'Perkiraan umum menuju area Pondok Saladah berkisar 2–3 jam perjalanan santai. Durasi dapat berubah sesuai kondisi jalur dan cuaca setempat.',
    facilities:
      'Di sekitar area pintu masuk dan pos perkemahan tertentu tersedia pos informasi, toilet, dan area berkemah. Tarif masuk, jam operasional, dan fasilitas terbaru wajib dikonfirmasi melalui pengelola resmi kawasan.',
    safetyNotes:
      'Hindari mendekati bibir kawah atau kepulan gas belerang pekat, terutama saat angin berembus ke arah jalur. Dilarang memetik edelweiss maupun merusak vegetasi di kawasan Tegal Alun.',
  },
  {
    id: 'gunung-semeru',
    name: 'Gunung Semeru',
    province: 'Jawa Timur',
    region: 'Kabupaten Lumajang & Malang, Jawa Timur',
    elevation: 3676,
    elevationFormatted: '3.676 mdpl',
    image: 'assets/images/semeru-hero.jpg',
    imageAlt: 'Pemandangan kaldera Tengger dan puncak Mahameru Gunung Semeru saat fajar menyingsing',
    shortDesc:
      'Puncak tertinggi di Pulau Jawa dengan danau Ranu Kumbolo, padang sabana Oro-oro Ombo, dan puncak Mahameru.',
    fullDesc:
      'Gunung Semeru berada di kawasan Taman Nasional Bromo Tengger Semeru (TNBTS), Jawa Timur. Dengan puncak Mahameru di ketinggian 3.676 mdpl, gunung ini dikenal melalui danau Ranu Kumbolo serta jalur berpasir menuju puncak.',
    characteristics:
      'Memiliki vegetasi bervariasi dari hutan pinus, danau pegunungan, sabana luas, hingga lereng berpasir vulkanik yang curam menuju puncak. Status aktivitas vulkanik menjadi faktor utama pembatasan pendakian.',
    trails: [
      'Jalur Ranu Pani (gerbang registrasi resmi di kawasan Taman Nasional Bromo Tengger Semeru)',
    ],
    durationNote:
      'Perkiraan umum perjalanan memakan waktu 3–4 hari pergi-pulang tergantung titik batas aman yang diizinkan pengelola. Konfirmasi batas pendakian resmi sebelum merencanakan jadwal.',
    facilities:
      'Pos registrasi di Ranu Pani memiliki pemeriksaan administrasi dan perlengkapan. Ketersediaan sumber air di Ranu Kumbolo dan beberapa pos perlu dipastikan ke petugas TNBTS sebelum keberangkatan.',
    safetyNotes:
      'Gunung Semeru adalah gunung api aktif dengan status aktivitas vulkanik yang dapat berubah sewaktu-waktu. Pendaki wajib mematuhi rekomendasi batas aman PVMBG dan pengumuman resmi Balai Besar TNBTS terkait status buka-tutup serta pendaftaran daring.',
  },
  {
    id: 'gunung-rinjani',
    name: 'Gunung Rinjani',
    province: 'Nusa Tenggara Barat',
    region: 'Pulau Lombok, Nusa Tenggara Barat',
    elevation: 3726,
    elevationFormatted: '3.726 mdpl',
    image: 'assets/images/gunung-rinjani.jpg',
    imageAlt: 'Panorama Danau Segara Anak dan kerucut Gunung Barujari dari punggungan Gunung Rinjani Lombok',
    shortDesc:
      'Gunung berapi tertinggi kedua di Indonesia yang memeluk kaldera luas dan Danau Segara Anak di Pulau Lombok.',
    fullDesc:
      'Terletak di Pulau Lombok, Nusa Tenggara Barat, Gunung Rinjani adalah bagian dari Taman Nasional Gunung Rinjani (TNGR). Keindahan utamanya terletak pada sabana luas, tebing kaldera megah, serta Danau Segara Anak.',
    characteristics:
      'Pendakian panjang dengan tanjakan panjang di kawasan sabana terbuka serta jalur kerikil vulkanik yang cukup menguras tenaga menuju Pelawangan dan Puncak.',
    trails: [
      'Jalur Sembalun (dikenal dengan hamparan sabana luas menuju Pelawangan Sembalun)',
      'Jalur Senaru (melewati hutan hujan tropis yang rindang menuju bibir kaldera)',
      'Jalur Torean & Aik Berik (opsi jalur resmi lain sesuai ketentuan TNGR)',
    ],
    durationNote:
      'Perkiraan umum pendakian berkisar 2-4 hari tergantung rute yang diambil dan target titik tujuan. Durasi resmi serta itinerary wajib disesuaikan dengan aturan kuota TNGR.',
    facilities:
      'Kawasan pintu masuk memiliki pos registrasi resmi, layanan pemandu/porter lokal, dan area istirahat. Pastikan ketersediaan mata air di tiap pos bersama petugas atau pemandu resmi.',
    safetyNotes:
      'Perubahan suhu ekstrem, angin kencang di punggungan kaldera, serta medan pasir menuju puncak menuntut kesiapan fisik dan manajemen logistik yang matang. Cek status kuota, tiket resmi, dan buka-tutup jalur melalui kanal resmi Balai Taman Nasional Gunung Rinjani.',
  },
  {
    id: 'gunung-gede',
    name: 'Gunung Gede',
    province: 'Jawa Barat',
    region: 'Cianjur, Sukabumi, dan Bogor, Jawa Barat',
    elevation: 2958,
    elevationFormatted: '2.958 mdpl',
    image: 'assets/images/gunung-gede.jpg',
    imageAlt: 'Padang edelweiss Alun-alun Surya Kencana di Gunung Gede dengan kabut pegunungan Jawa Barat',
    shortDesc:
      'Kawasan konservasi di Jawa Barat dengan air terjun Cibeureum, jalur batu bersejarah, dan Alun-alun Surya Kencana.',
    fullDesc:
      'Gunung Gede berada di dalam Taman Nasional Gunung Gede Pangrango (TNGGP). Gunung ini menjadi salah satu tujuan favorit pendaki di Jawa Barat karena aksesnya serta lanskap hutan hujan tropis dan lembah Surya Kencana.',
    characteristics:
      'Jalur didominasi tangga batu, akar pepohonan di hutan tropis yang lembap, tanjakan curam di beberapa segmen, serta lembah terbuka di Surya Kencana yang bersuhu dingin.',
    trails: [
      'Jalur Cibodas (melewati kawasan Telaga Biru, Air Terjun Cibeureum, dan Kandang Badak)',
      'Jalur Gunung Putri (jalur lebih singkat dan menanjak langsung menuju Surya Kencana)',
      'Jalur Selabintana (jalur yang lebih panjang dari sisi selatan Sukabumi)',
    ],
    durationNote:
      'Perkiraan umum pendakian sekitar 5–8 jam sekali jalan menuju area perkemahan, bergantung pada jalur dan kecepatan berjalan.',
    facilities:
      'Pintu masuk resmi dilengkapi pos pemeriksaan barang bawaan, area registrasi, dan papan informasi kawasan konservasi. Konfirmasi kuota dan ketentuan SIMAKSI ke pihak TNGGP.',
    safetyNotes:
      'Beberapa titik seperti kawasan air panas dan tanjakan curam memerlukan kehati-hatian ekstra terutama saat hujan. Pendaki wajib mengikuti pendaftaran daring resmi TNGGP dan menjaga kelestarian flora di Surya Kencana.',
  },
  {
    id: 'gunung-merbabu',
    name: 'Gunung Merbabu',
    province: 'Jawa Tengah',
    region: 'Magelang, Boyolali, dan Semarang, Jawa Tengah',
    elevation: 3145,
    elevationFormatted: '3.145 mdpl',
    image: 'assets/images/gunung-merbabu.jpg',
    imageAlt: 'Jalur sabana Gunung Merbabu dengan latar Gunung Merapi di bawah langit cerah Jawa Tengah',
    shortDesc:
      'Terkenal dengan padang sabana luas dan punggungan terbuka yang menghadap langsung ke gagahnya Gunung Merapi.',
    fullDesc:
      'Gunung Merbabu terletak di Jawa Tengah dan dikelola oleh Balai Taman Nasional Gunung Merbabu (BTNGMb). Gunung ini menawarkan jalur punggungan dengan pemandangan terbuka hampir sepanjang perjalanan di zona atas.',
    characteristics:
      'Memiliki sabana yang luas (Sabana 1 dan Sabana 2) serta tanjakan berkelok di punggungan terbuka. Minim tempat berteduh di area sabana saat hujan badai atau terik matahari.',
    trails: [
      'Jalur Selo (terkenal dengan panorama sabana dan pemandangan Gunung Merapi)',
      'Jalur Suwanting (jalur menantang dengan tanjakan beruntun dan lanskap lembah)',
      'Jalur Wekas, Thekelan, & Cunthel (jalur dari sisi barat dan utara)',
    ],
    durationNote:
      'Perkiraan umum pendakian sekitar 5–8 jam menuju area perkemahan atau puncak, bergantung pada jalur dan kondisi fisik pendaki.',
    facilities:
      'Basecamp resmi menyediakan pos verifikasi pendaftaran, area parkir, serta toilet. Ketersediaan sumber air pada jalur tertentu terbatas sehingga pendaki perlu membawa persediaan air yang cukup.',
    safetyNotes:
      'Angin kencang dan kabut tebal sering muncul mendadak di area sabana terbuka. Pastikan tenda dipasang kokoh dengan pasak lengkap dan periksa informasi kuota serta status jalur di kanal resmi Balai Taman Nasional Gunung Merbabu.',
  },
];

const GUIDES_DATA = [
  {
    id: 'persiapan-fisik',
    title: 'Persiapan Fisik',
    icon: 'assets/icons/route.svg',
    shortDesc: 'Latihan daya tahan, kekuatan kaki, dan pemanasan sebelum hari keberangkatan.',
    kicker: 'PANDUAN 01 · KESIAPAN TUBUH',
    summary:
      'Mendaki gunung adalah aktivitas ketahanan berjam-jam di medan menanjak dan suhu dingin. Persiapan fisik minimal 2–4 minggu sebelum berangkat membantu tubuh beradaptasi serta menekan risiko kram dan kelelahan berlebih.',
    steps: [
      {
        title: 'Latihan Kardio Teratur',
        desc: 'Lakukan jalan cepat, lari santai, atau bersepeda selama 30–45 menit sebanyak 3–4 kali seminggu untuk melatih kerja jantung dan paru-paru.',
      },
      {
        title: 'Penguatan Otot Kaki dan Inti Tubuh',
        desc: 'Latih squat, lunges, dan naik-turun tangga agar otot paha, betis, dan lutut siap menopang beban tas saat menanjak maupun menuruni jalur.',
      },
      {
        title: 'Simulasi Membawa Beban',
        desc: 'Biasakan berjalan dengan tas punggung berisi beban ringan sebelum hari pendakian agar bahu dan punggung terbiasa menjaga keseimbangan.',
      },
      {
        title: 'Istirahat Cukup Menjelang Pendakian',
        desc: 'Tidur cukup 1–2 malam sebelum perjalanan dan jaga hidrasi tubuh. Hindari memaksakan diri mendaki saat kondisi tubuh sedang sakit.',
      },
    ],
    safetyNote:
      'Kenali batas kemampuan tubuh sendiri. Jangan ragu memperlambat ritme berjalan atau beristirahat jika napas terasa berat dan pusing.',
  },
  {
    id: 'perlengkapan-pendakian',
    title: 'Perlengkapan Pendakian',
    icon: 'assets/icons/backpack.svg',
    shortDesc: 'Prinsip berpakaian berlapis dan memilih perlengkapan dasar yang aman serta fungsional.',
    kicker: 'PANDUAN 02 · PERALATAN & PAKAIAN',
    summary:
      'Perlengkapan yang tepat melindungi tubuh dari perubahan cuaca gunung yang cepat. Fokuslah pada fungsi, perlindungan dari basah dan dingin, serta bobot yang seimbang untuk pemula.',
    steps: [
      {
        title: 'Terapkan Sistem Berpakaian Berlapis (Layering)',
        desc: 'Gunakan lapisan dasar menyerap keringat (hindari bahan katun tebal), lapisan tengah hangat seperti fleece, dan lapisan luar tahan angin serta hujan.',
      },
      {
        title: 'Prioritaskan Alas Kaki yang Tepat',
        desc: 'Gunakan sepatu hiking dengan sol berdaya cengkeram baik dan ukuran sedikit longgar di ujung jari agar kuku aman saat jalur menurun.',
      },
      {
        title: 'Lindungi Barang dari Air (Waterproofing)',
        desc: 'Bungkus pakaian tidur, pakaian ganti, dan elektronik menggunakan kantong kedap air atau dry bag di dalam tas carrier.',
      },
      {
        title: 'Uji Perlengkapan Sebelum Berangkat',
        desc: 'Pastikan senter kepala menyala terang dengan baterai cadangan, serta periksa kelengkapan tiang, pasak, dan alas tenda sebelum masuk ke tas.',
      },
    ],
    safetyNote:
      'Pakaian berbahan katun seperti celana jins menyerap air dan lambat kering, sehingga berisiko mempercepat hilangnya panas tubuh saat basah.',
  },
  {
    id: 'perencanaan-perjalanan',
    title: 'Perencanaan Perjalanan',
    icon: 'assets/icons/compass.svg',
    shortDesc: 'Menyusun rencana rute, logistik air, perizinan resmi, dan manajemen waktu di jalur.',
    kicker: 'PANDUAN 03 · RENCANA & LOGISTIK',
    summary:
      'Perencanaan yang rapi membuat pendakian jauh lebih tenang. Sebelum memilih tanggal keberangkatan, sesuaikan tingkat kesulitan gunung dengan pengalaman seluruh anggota rombongan.',
    steps: [
      {
        title: 'Cek Regulasi dan Pendaftaran Resmi',
        desc: 'Periksa syarat pendaftaran, kuota pendaki, serta status buka-tutup jalur langsung melalui kanal resmi pengelola taman nasional atau basecamp setempat.',
      },
      {
        title: 'Susun Rencana Waktu (Itinerary) yang Realistis',
        desc: 'Hitung perkiraan waktu tempuh antar pos dengan menyisakan cadangan waktu, serta targetkan tiba di lokasi berkemah sebelum hari gelap.',
      },
      {
        title: 'Atur Kebutuhan Air dan Makanan',
        desc: 'Siapkan makanan berenergi tinggi yang mudah dimasak dan cukup air minum sesuai ketersediaan mata air pada rute yang akan dilewati.',
      },
      {
        title: 'Tinggalkan Informasi Rencana kepada Keluarga',
        desc: 'Sampaikan informasi gunung tujuan, jalur yang dipilih, anggota tim, serta perkiraan waktu turun kepada keluarga atau kerabat di rumah.',
      },
    ],
    safetyNote:
      'Jangan merencanakan pendakian secara mendadak tanpa memeriksa kondisi cuaca terbaru dan aturan resmi pengelola setempat.',
  },
  {
    id: 'keselamatan-gunung',
    title: 'Keselamatan di Gunung',
    icon: 'assets/icons/shield.svg',
    shortDesc: 'Mengantisipasi hipotermia, menjaga kekompakan tim, dan bersikap saat cuaca memburuk.',
    kicker: 'PANDUAN 04 · PROSEDUR KESELAMATAN',
    summary:
      'Tujuan utama setiap pendakian adalah pulang dengan selamat. Pemahaman dasar mengenai risiko di alam bebas membantu kamu mengambil keputusan yang tepat saat kondisi tidak ideal.',
    steps: [
      {
        title: 'Selalu Berjalan Bersama Rombongan',
        desc: 'Terapkan aturan tidak meninggalkan teman di belakang sendirian. Tentukan pemimpin barisan depan dan penyapu di barisan paling belakang.',
      },
      {
        title: 'Waspadai Gejala Hipotermia',
        desc: 'Segera ganti pakaian basah, masuk ke tempat terlindung, dan berikan asupan hangat bila ada rekan yang menggigil hebat, bicara cadel, atau tampak bingung.',
      },
      {
        title: 'Berhenti Saat Cuaca Buruk atau Gelap',
        desc: 'Jika hujan deras, kabut tebal, atau angin kencang menghambat pandangan, jangan memaksakan naik ke puncak. Cari lokasi aman untuk berlindung atau kembali turun.',
      },
      {
        title: 'Pahami Jalur Resmi dan Titik Darurat',
        desc: 'Tetap berada di jalur pendakian resmi, jangan membuat jalur pintas, dan simpan nomor kontak darurat basecamp sebelum memulai pendakian.',
      },
    ],
    safetyNote:
      'Puncak adalah bonus, pulang dengan selamat adalah keharusan. Keputusan untuk turun lebih awal adalah langkah bijak dalam setiap kondisi berisiko.',
  },
  {
    id: 'etika-kelestarian',
    title: 'Etika dan Kelestarian Alam',
    icon: 'assets/icons/leaf.svg',
    shortDesc: 'Prinsip membawa turun seluruh sampah dan menghormati ekosistem serta budaya lokal.',
    kicker: 'PANDUAN 05 · PENDAKI BERTANGGUNG JAWAB',
    summary:
      'Keindahan gunung Indonesia hanya akan bertahan jika setiap pendaki menjaga kebersihan dan menghormati lingkungan alam maupun masyarakat sekitar.',
    steps: [
      {
        title: 'Bawa Turun Semua Sampahmu',
        desc: 'Siapkan kantong sampah khusus sejak awal. Bawa turun kembali semua sisa kemasan makanan, tisu basah, hingga puntung rokok ke basecamp.',
      },
      {
        title: 'Jangan Memetik atau Memindahkan Flora',
        desc: 'Biarkan edelweiss dan seluruh tumbuhan gunung tumbuh di habitat aslinya. Cukup abadikan keindahan alam melalui foto tanpa menyentuhnya.',
      },
      {
        title: 'Jaga Kebersihan Sumber Air',
        desc: 'Hindari mencuci peralatan makan atau menggunakan sabun langsung di aliran sungai maupun danau gunung agar kualitas air tetap terjaga.',
      },
      {
        title: 'Hormati Adat Lokal dan Sesama Pendaki',
        desc: 'Jaga ketenangan di area perkemahan pada malam hari, ikuti aturan kearifan lokal setempat, dan saling menyapa dengan ramah di jalur.',
      },
    ],
    safetyNote:
      'Prinsip dasar alam bebas: jangan tinggalkan apa pun selain jejak kaki, dan jangan ambil apa pun selain gambar serta pengalaman.',
  },
];

const GEAR_CATEGORIES_DATA = [
  {
    category: 'Perlengkapan Utama',
    items: [
      { id: 'tas-carrier', name: 'Tas carrier', note: 'Sesuaikan kapasitas dengan durasi perjalanan (40L–60L).' },
      { id: 'tenda', name: 'Tenda', note: 'Tenda gunung tahan angin dan hujan lengkap dengan pasak.' },
      { id: 'sleeping-bag', name: 'Sleeping bag', note: 'Pilih yang nyaman untuk suhu dingin pegunungan.' },
      { id: 'matras', name: 'Matras', note: 'Penyekat hawa dingin dari permukaan tanah saat tidur.' },
    ],
  },
  {
    category: 'Perlengkapan Pribadi',
    items: [
      { id: 'jaket', name: 'Jaket', note: 'Jaket hangat penahan angin untuk area terbuka dan malam hari.' },
      { id: 'sepatu-hiking', name: 'Sepatu hiking', note: 'Sol antiselip untuk jalur tanah, akar, dan bebatuan.' },
      { id: 'pakaian-ganti', name: 'Pakaian ganti', note: 'Pakaian kering khusus tidur yang disimpan kedap air.' },
      { id: 'jas-hujan', name: 'Jas hujan', note: 'Ponco atau setelan hujan yang siap dijangkau di bagian luar tas.' },
    ],
  },
  {
    category: 'Perlengkapan Pendukung',
    items: [
      { id: 'headlamp', name: 'Headlamp', note: 'Senter kepala beserta baterai cadangan untuk berjalan di gelap.' },
      { id: 'botol-air', name: 'Botol air', note: 'Wadah air isi ulang yang aman dan mudah dibawa di jalur.' },
      { id: 'kotak-p3k', name: 'Kotak P3K', note: 'Obat pribadi, plester luka, perban elastis, dan antiseptik.' },
      { id: 'peralatan-navigasi', name: 'Peralatan navigasi', note: 'Peta jalur, kompas, atau aplikasi peta luring dengan daya cadangan.' },
    ],
  },
];

const ARTICLES_DATA = [
  {
    id: 'tips-mendaki-pemula',
    title: 'Tips Mendaki Gunung untuk Pemula Agar Perjalanan Lebih Nyaman',
    category: 'Panduan Pemula',
    date: '14 November 2026',
    readTime: '4 menit baca',
    image: 'assets/images/gunung-prau.jpg',
    imageAlt: 'Pendaki berjalan di jalur punggungan Gunung Prau saat pagi hari',
    excerpt:
      'Memulai pendakian pertama tidak harus rumit. Kenali cara memilih gunung yang ramah pemula, mengatur ritme langkah, dan menyiapkan mental sebelum berangkat.',
    sections: [
      {
        heading: 'Mulai dari Gunung dengan Jalur yang Ramah',
        body: 'Untuk pendakian pertama, pilih gunung dengan waktu tempuh relatif singkat dan akses basecamp yang jelas. Tujuannya agar tubuh bisa mengenal sensasi berjalan di tanjakan dan suhu dingin pegunungan secara bertahap.',
      },
      {
        heading: 'Atur Ritme Langkah dan Pernapasan',
        body: 'Kesalahan yang sering terjadi pada pemula adalah berjalan terlalu cepat di awal jalur. Ambil langkah kecil namun stabil, jaga ritme napas, dan beristirahatlah singkat setiap kali tubuh membutuhkan tanpa menunggu kelelahan ekstrem.',
      },
      {
        heading: 'Jangan Pergi Sendirian Tanpa Rencana',
        body: 'Bergabunglah dengan rekan yang lebih berpengalaman atau manfaatkan jasa pemandu resmi lokal. Selain faktor keselamatan, berdiskusi dengan pendaki berpengalaman membantu kamu memahami tata cara registrasi hingga pemasangan tenda yang benar.',
      },
    ],
  },
  {
    id: 'cara-persiapan-fisik',
    title: 'Cara Mempersiapkan Fisik Sebelum Mendaki Tanpa Alat Gym Khusus',
    category: 'Latihan Fisik',
    date: '28 Oktober 2026',
    readTime: '3 menit baca',
    image: 'assets/images/gunung-merbabu.jpg',
    imageAlt: 'Jalur mendaki di padang sabana Gunung Merbabu Jawa Tengah',
    excerpt:
      'Tubuh yang terlatih membuat pendakian jauh lebih menyenangkan. Pelajari latihan sederhana di rumah untuk melatih napas dan kekuatan kaki.',
    sections: [
      {
        heading: 'Fokus pada Ketahanan, Bukan Sekadar Kecepatan',
        body: 'Pendakian gunung membutuhkan tenaga stabil selama berjam-jam. Jalan cepat atau jogging ringan selama 30–45 menit beberapa kali seminggu sudah sangat efektif melatih kapasitas napas.',
      },
      {
        heading: 'Latih Lutut untuk Medan Menurun',
        body: 'Banyak pendaki pemula terkejut saat turun gunung karena otot paha dan lutut bekerja lebih keras menahan berat badan. Lakukan gerakan squat, step-up di tangga rumah, dan peregangan rutin dua minggu sebelum keberangkatan.',
      },
    ],
  },
  {
    id: 'etika-kebersihan-gunung',
    title: 'Etika Menjaga Kebersihan Gunung: Lebih dari Sekadar Membawa Turun Sampah',
    category: 'Etika Alam',
    date: '10 Oktober 2026',
    readTime: '4 menit baca',
    image: 'assets/images/gunung-gede.jpg',
    imageAlt: 'Kawasan Alun-alun Surya Kencana dengan edelweiss liar di Gunung Gede',
    excerpt:
      'Setiap bungkus makanan yang tertinggal dapat mengganggu satwa dan ekosistem gunung. Simak kebiasaan sederhana untuk menjadi pendaki yang bertanggung jawab.',
    sections: [
      {
        heading: 'Kurangi Potensi Sampah Sejak Mengemas Barang',
        body: 'Sebelum berangkat, pindahkan makanan ringan atau bahan masakan dari kemasan sekali pakai ke wadah pakai ulang. Cara ini jauh mengurangi volume sampah yang harus kamu bawa kembali turun.',
      },
      {
        heading: 'Jaga Kebersihan Tisu dan Sisa Makanan',
        body: 'Tisu basah tidak mudah terurai di tanah pegunungan yang dingin, dan sisa makanan dapat mengundang satwa liar mendekati area kemah. Simpan semua sisa dalam kantong khusus yang tertutup rapat.',
      },
    ],
  },
  {
    id: 'kesalahan-pendaki-pemula',
    title: 'Kesalahan yang Sering Dilakukan Pendaki Pemula dan Cara Menghindarinya',
    category: 'Wawasan Jalur',
    date: '24 September 2026',
    readTime: '5 menit baca',
    image: 'assets/images/gunung-papandayan.jpg',
    imageAlt: 'Para pendaki menyusuri jalur hutan Gunung Papandayan Jawa Barat',
    excerpt:
      'Dari salah memilih pakaian hingga membawa barang yang tidak perlu, kenali berbagai kekeliruan umum agar perjalananmu berjalan lebih lancar.',
    sections: [
      {
        heading: 'Memakai Bahan Katun dan Sepatu Biasa',
        body: 'Kaus katun tebal atau celana jins sangat mudah menyerap keringat dan air hujan, lalu terasa dingin menusuk ketika angin berembus. Pilih bahan yang cepat kering serta sepatu dengan daya cengkeram khusus jalur tanah.',
      },
      {
        heading: 'Melewatkan Konfirmasi Status Jalur Resmi',
        body: 'Datang langsung ke kaki gunung tanpa memeriksa jadwal buka-tutup jalur atau sistem pendaftaran daring sering berujung penolakan di pos registrasi. Selalu pastikan regulasi resmi sebelum menyusun keberangkatan.',
      },
    ],
  },
];

/* ==========================================================================
   2. STATE APLIKASI & PENYIMPANAN LOCALSTORAGE
   ========================================================================== */

const STORAGE_KEY = 'sipetualang_gear_checklist_v1';

const appState = {
  searchQuery: '',
  selectedProvince: 'all',
  selectedElevation: 'all',
  activeGuideId: GUIDES_DATA[0].id,
  checkedGearIds: new Set(),
};

function loadGearStateFromStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      appState.checkedGearIds = new Set(parsed.filter((item) => typeof item === 'string'));
    }
  } catch (err) {
    // Abaikan dengan aman apabila localStorage diblokir atau tidak tersedia
    console.warn('Tidak dapat memuat data checklist dari localStorage:', err);
  }
}

function saveGearStateToStorage() {
  try {
    const payload = JSON.stringify(Array.from(appState.checkedGearIds));
    window.localStorage.setItem(STORAGE_KEY, payload);
  } catch (err) {
    console.warn('Tidak dapat menyimpan data checklist ke localStorage:', err);
  }
}

/* ==========================================================================
   3. UTILITAS KEAMANAN TEKS & PEMFILTERAN DATA
   ========================================================================== */

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return String(text).replace(/[&<>"']/g, (char) => map[char]);
}

function matchesElevationCategory(elevation, category) {
  if (category === 'all') return true;
  if (category === 'under-2800') return elevation < 2800;
  if (category === '2800-3200') return elevation >= 2800 && elevation <= 3200;
  if (category === 'above-3200') return elevation > 3200;
  return true;
}

function getFilteredMountains() {
  const query = appState.searchQuery.trim().toLowerCase();

  return MOUNTAINS_DATA.filter((mountain) => {
    const matchesSearch =
      !query ||
      mountain.name.toLowerCase().includes(query) ||
      mountain.province.toLowerCase().includes(query) ||
      mountain.region.toLowerCase().includes(query);

    const matchesProvince =
      appState.selectedProvince === 'all' || mountain.province === appState.selectedProvince;

    const matchesElevation = matchesElevationCategory(
      mountain.elevation,
      appState.selectedElevation
    );

    return matchesSearch && matchesProvince && matchesElevation;
  });
}

/* ==========================================================================
   4. FUNGSI RENDERING KOMPONEN DOM
   ========================================================================== */

function renderMountainCatalog() {
  const gridEl = document.getElementById('mountain-grid');
  const emptyEl = document.getElementById('mountain-empty');
  const countEl = document.getElementById('catalog-count');

  if (!gridEl || !emptyEl || !countEl) return;

  const filtered = getFilteredMountains();
  countEl.textContent = `Menampilkan ${filtered.length} dari ${MOUNTAINS_DATA.length} destinasi gunung`;

  if (filtered.length === 0) {
    gridEl.innerHTML = '';
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;

  gridEl.innerHTML = filtered
    .map(
      (mountain) => `
      <article class="mountain-card">
        <div class="img-frame ratio-4-3">
          <img
            src="${escapeHtml(mountain.image)}"
            alt="${escapeHtml(mountain.imageAlt)}"
            loading="lazy"
            referrerpolicy="no-referrer"
            onerror="this.style.display='none'; this.parentElement.classList.add('has-fallback');"
          />
          <div class="img-fallback" aria-hidden="true">
            <span>${escapeHtml(mountain.name)}</span>
          </div>
        </div>
        <div class="mountain-card-body">
          <div class="mountain-meta-line">
            <span>${escapeHtml(mountain.province)}</span>
            <span aria-hidden="true">·</span>
            <span class="mountain-meta-elevation tabular-nums">${escapeHtml(mountain.elevationFormatted)}</span>
          </div>
          <h3 class="mountain-card-title">${escapeHtml(mountain.name)}</h3>
          <p class="mountain-card-desc">${escapeHtml(mountain.shortDesc)}</p>
          <button
            type="button"
            class="btn btn-mountain"
            data-open-mountain="${escapeHtml(mountain.id)}"
          >
            Lihat Detail
          </button>
        </div>
      </article>
    `
    )
    .join('');
}

function renderGuideList() {
  const listEl = document.getElementById('guide-list');
  if (!listEl) return;

  listEl.innerHTML = GUIDES_DATA.map((guide, index) => {
    const isActive = guide.id === appState.activeGuideId;
    const numberLabel = String(index + 1).padStart(2, '0');
    return `
      <div class="guide-item ${isActive ? 'is-active' : ''}" role="presentation">
        <div class="guide-item-head">
          <div class="guide-icon-box" aria-hidden="true">
            <img src="${escapeHtml(guide.icon)}" alt="" />
          </div>
          <h3 class="guide-item-title">${numberLabel}. ${escapeHtml(guide.title)}</h3>
        </div>
        <p class="guide-item-desc">${escapeHtml(guide.shortDesc)}</p>
        <div class="guide-item-footer">
          <button
            type="button"
            class="guide-read-btn"
            role="tab"
            aria-selected="${isActive ? 'true' : 'false'}"
            aria-controls="guide-reader"
            data-guide-id="${escapeHtml(guide.id)}"
          >
            ${isActive ? 'Sedang Dibaca' : 'Baca Panduan'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function renderActiveGuideReader() {
  const readerEl = document.getElementById('guide-reader');
  if (!readerEl) return;

  const activeGuide =
    GUIDES_DATA.find((guide) => guide.id === appState.activeGuideId) || GUIDES_DATA[0];

  readerEl.innerHTML = `
    <p class="guide-reader-kicker">${escapeHtml(activeGuide.kicker)}</p>
    <h3 class="guide-reader-title">${escapeHtml(activeGuide.title)}</h3>
    <p class="guide-reader-summary">${escapeHtml(activeGuide.summary)}</p>
    <div class="guide-steps">
      ${activeGuide.steps
        .map(
          (step, idx) => `
          <div class="guide-step">
            <span class="guide-step-num tabular-nums">${String(idx + 1).padStart(2, '0')}</span>
            <div>
              <h4>${escapeHtml(step.title)}</h4>
              <p>${escapeHtml(step.desc)}</p>
            </div>
          </div>
        `
        )
        .join('')}
    </div>
    <div class="guide-safety-note">
      <strong>Catatan Keselamatan:</strong> ${escapeHtml(activeGuide.safetyNote)}
    </div>
  `;
}

function renderGearChecklist() {
  const containerEl = document.getElementById('gear-categories');
  if (!containerEl) return;

  containerEl.innerHTML = GEAR_CATEGORIES_DATA.map((group) => {
    return `
      <div class="gear-category-card">
        <h3 class="gear-category-title">${escapeHtml(group.category)}</h3>
        <div class="gear-items">
          ${group.items
            .map((item) => {
              const isChecked = appState.checkedGearIds.has(item.id);
              return `
                <label class="gear-item-label ${isChecked ? 'is-checked' : ''}" for="gear-${escapeHtml(item.id)}">
                  <input
                    type="checkbox"
                    id="gear-${escapeHtml(item.id)}"
                    class="gear-checkbox"
                    data-gear-id="${escapeHtml(item.id)}"
                    ${isChecked ? 'checked' : ''}
                  />
                  <span class="gear-item-text">
                    <span class="gear-item-name">${escapeHtml(item.name)}</span>
                    <span class="gear-item-note">${escapeHtml(item.note)}</span>
                  </span>
                </label>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }).join('');

  updateGearProgressUI();
}

function updateGearProgressUI() {
  const totalItems = GEAR_CATEGORIES_DATA.reduce((sum, group) => sum + group.items.length, 0);
  const checkedCount = appState.checkedGearIds.size;
  const percentage = totalItems > 0 ? Math.round((checkedCount / totalItems) * 100) : 0;

  const textEl = document.getElementById('gear-progress-text');
  const fillEl = document.getElementById('gear-progress-fill');
  const barEl = document.getElementById('gear-progressbar');

  if (textEl) {
    textEl.textContent = `${checkedCount} dari ${totalItems} perlengkapan siap`;
  }
  if (fillEl) {
    fillEl.style.width = `${percentage}%`;
  }
  if (barEl) {
    barEl.setAttribute('aria-valuenow', String(checkedCount));
    barEl.setAttribute('aria-valuemax', String(totalItems));
  }
}

function renderArticles() {
  const gridEl = document.getElementById('article-grid');
  if (!gridEl) return;

  gridEl.innerHTML = ARTICLES_DATA.map((article, index) => {
    const isFeatured = index === 0;
    return `
      <article class="article-card ${isFeatured ? 'article-card-featured' : ''}">
        <div class="img-frame ratio-4-3">
          <img
            src="${escapeHtml(article.image)}"
            alt="${escapeHtml(article.imageAlt)}"
            loading="lazy"
            referrerpolicy="no-referrer"
            onerror="this.style.display='none'; this.parentElement.classList.add('has-fallback');"
          />
          <div class="img-fallback" aria-hidden="true">
            <span>${escapeHtml(article.category)}</span>
          </div>
        </div>
        <div class="article-card-body">
          <div class="article-meta">
            <span class="article-category">${escapeHtml(article.category)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(article.date)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(article.readTime)}</span>
          </div>
          <h3 class="article-title">${escapeHtml(article.title)}</h3>
          <p class="article-excerpt">${escapeHtml(article.excerpt)}</p>
          <button
            type="button"
            class="article-read-btn"
            data-open-article="${escapeHtml(article.id)}"
          >
            Baca Selengkapnya
          </button>
        </div>
      </article>
    `;
  }).join('');
}

/* ==========================================================================
   5. MODAL DETAIL GUNUNG & MODAL ARTIKEL
   ========================================================================== */

let lastFocusedElement = null;

function openModalElement(modalEl) {
  if (!modalEl) return;
  lastFocusedElement = document.activeElement;
  modalEl.hidden = false;
  document.body.style.overflow = 'hidden';

  const panel = modalEl.querySelector('.modal-panel');
  if (panel) {
    panel.scrollTop = 0;
    panel.focus();
  }
}

function closeModalElement(modalEl) {
  if (!modalEl || modalEl.hidden) return;
  modalEl.hidden = true;
  document.body.style.overflow = '';

  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

function openMountainDetailModal(mountainId) {
  const mountain = MOUNTAINS_DATA.find((item) => item.id === mountainId);
  const modalEl = document.getElementById('mountain-modal');
  const bodyEl = document.getElementById('mountain-modal-body');

  if (!mountain || !modalEl || !bodyEl) return;

  bodyEl.innerHTML = `
    <img
      src="${escapeHtml(mountain.image)}"
      alt="${escapeHtml(mountain.imageAlt)}"
      class="modal-hero-img"
      referrerpolicy="no-referrer"
      onerror="this.style.display='none';"
    />
    <div class="modal-content-inner">
      <div class="modal-meta">
        <span>${escapeHtml(mountain.region)}</span>
        <span aria-hidden="true">·</span>
        <span class="tabular-nums">${escapeHtml(mountain.elevationFormatted)}</span>
      </div>
      <h2 class="modal-title" id="mountain-modal-title">${escapeHtml(mountain.name)}</h2>
      <p class="modal-lead">${escapeHtml(mountain.fullDesc)}</p>

      <div class="modal-detail-grid">
        <div class="modal-detail-box">
          <h4>Karakteristik Gunung</h4>
          <p>${escapeHtml(mountain.characteristics)}</p>
        </div>
        <div class="modal-detail-box">
          <h4>Perkiraan Durasi Pendakian</h4>
          <p>${escapeHtml(mountain.durationNote)}</p>
        </div>
        <div class="modal-detail-box">
          <h4>Informasi Jalur Pendakian</h4>
          <ul>
            ${mountain.trails.map((trail) => `<li>• ${escapeHtml(trail)}</li>`).join('')}
          </ul>
        </div>
        <div class="modal-detail-box">
          <h4>Fasilitas Umum</h4>
          <p>${escapeHtml(mountain.facilities)}</p>
        </div>
      </div>

      <div class="modal-verification-box">
        <h4>Catatan Keselamatan &amp; Konfirmasi Pengelola Resmi</h4>
        <p>${escapeHtml(mountain.safetyNotes)}</p>
        <p style="margin-top: 8px;">
          <strong>Penting:</strong> Informasi status buka-tutup jalur, kuota pendaki, tarif tiket, serta prakiraan cuaca terbaru wajib dikonfirmasi melalui pengelola resmi taman nasional atau basecamp setempat sebelum keberangkatan.
        </p>
      </div>
    </div>
  `;

  openModalElement(modalEl);
}

function openArticleDetailModal(articleId) {
  const article = ARTICLES_DATA.find((item) => item.id === articleId);
  const modalEl = document.getElementById('article-modal');
  const bodyEl = document.getElementById('article-modal-body');

  if (!article || !modalEl || !bodyEl) return;

  bodyEl.innerHTML = `
    <img
      src="${escapeHtml(article.image)}"
      alt="${escapeHtml(article.imageAlt)}"
      class="modal-hero-img"
      referrerpolicy="no-referrer"
      onerror="this.style.display='none';"
    />
    <div class="modal-content-inner">
      <div class="modal-meta">
        <span class="article-category">${escapeHtml(article.category)}</span>
        <span aria-hidden="true">·</span>
        <span>${escapeHtml(article.date)}</span>
        <span aria-hidden="true">·</span>
        <span>${escapeHtml(article.readTime)}</span>
      </div>
      <h2 class="modal-title" id="article-modal-title">${escapeHtml(article.title)}</h2>
      <div class="article-full-body">
        <p><strong>Ringkasan:</strong> ${escapeHtml(article.excerpt)}</p>
        ${article.sections
          .map(
            (section) => `
            <h4>${escapeHtml(section.heading)}</h4>
            <p>${escapeHtml(section.body)}</p>
          `
          )
          .join('')}
      </div>
    </div>
  `;

  openModalElement(modalEl);
}

/* ==========================================================================
   6. NAVIGASI, SCROLL SPY, REVEAL OBSERVER, & BACK TO TOP
   ========================================================================== */

function setupNavigationAndScroll() {
  const headerEl = document.getElementById('site-header');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const backToTopBtn = document.getElementById('back-to-top');

  function setMobileMenuOpen(isOpen) {
    if (!hamburgerBtn || !mobileMenu) return;
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    hamburgerBtn.setAttribute(
      'aria-label',
      isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
    );
    mobileMenu.hidden = !isOpen;
  }

  if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener('click', () => {
      const isCurrentlyOpen = hamburgerBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!isCurrentlyOpen);
    });

    // Tutup menu mobile otomatis saat tautan dipilih
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        setMobileMenuOpen(false);
      });
    });

    // Tutup menu mobile saat layar diperlebar ke desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) {
        setMobileMenuOpen(false);
      }
    });
  }

  function handleScrollState() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (headerEl) {
      headerEl.classList.toggle('is-scrolled', scrollY > 40);
    }

    if (backToTopBtn) {
      backToTopBtn.hidden = scrollY < 420;
    }
  }

  window.addEventListener('scroll', handleScrollState, { passive: true });
  handleScrollState();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Active Navigation via IntersectionObserver
  const trackedSectionIds = ['beranda', 'tentang-kami', 'jelajahi-gunung', 'panduan', 'artikel'];
  const navLinks = document.querySelectorAll('[data-nav]');

  function setActiveNavLink(sectionId) {
    navLinks.forEach((link) => {
      const matches = link.getAttribute('data-nav') === sectionId;
      link.classList.toggle('is-active', matches);
    });
  }

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNavLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0,
      }
    );

    trackedSectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
  }
}

function setupRevealAnimations() {
  const revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealItems.forEach((el) => revealObserver.observe(el));
}

/* ==========================================================================
   7. PENGHUBUNG EVENT LISTENER INTERAKTIF
   ========================================================================== */

function setupCatalogFilters() {
  const searchInput = document.getElementById('mountain-search');
  const provinceSelect = document.getElementById('province-filter');
  const elevationSelect = document.getElementById('elevation-filter');
  const resetBtn = document.getElementById('reset-filters-btn');
  const emptyResetBtn = document.getElementById('empty-reset-btn');
  const mountainGrid = document.getElementById('mountain-grid');

  function resetAllFilters() {
    appState.searchQuery = '';
    appState.selectedProvince = 'all';
    appState.selectedElevation = 'all';

    if (searchInput) searchInput.value = '';
    if (provinceSelect) provinceSelect.value = 'all';
    if (elevationSelect) elevationSelect.value = 'all';

    renderMountainCatalog();
  }

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      appState.searchQuery = event.target.value;
      renderMountainCatalog();
    });
  }

  if (provinceSelect) {
    provinceSelect.addEventListener('change', (event) => {
      appState.selectedProvince = event.target.value;
      renderMountainCatalog();
    });
  }

  if (elevationSelect) {
    elevationSelect.addEventListener('change', (event) => {
      appState.selectedElevation = event.target.value;
      renderMountainCatalog();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetAllFilters);
  }

  if (emptyResetBtn) {
    emptyResetBtn.addEventListener('click', resetAllFilters);
  }

  if (mountainGrid) {
    mountainGrid.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-open-mountain]');
      if (!btn) return;
      const mountainId = btn.getAttribute('data-open-mountain');
      if (mountainId) {
        openMountainDetailModal(mountainId);
      }
    });
  }
}

function setupGuideNavigation() {
  const guideListEl = document.getElementById('guide-list');
  const guideReaderEl = document.getElementById('guide-reader');

  function selectGuide(guideId, shouldScrollToReader) {
    const exists = GUIDES_DATA.some((g) => g.id === guideId);
    if (!exists) return;

    appState.activeGuideId = guideId;
    renderGuideList();
    renderActiveGuideReader();

    if (shouldScrollToReader && guideReaderEl && window.innerWidth < 1024) {
      guideReaderEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  if (guideListEl) {
    guideListEl.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-guide-id]');
      if (!btn) return;
      const guideId = btn.getAttribute('data-guide-id');
      if (guideId) {
        selectGuide(guideId, true);
      }
    });
  }

  // Link panduan dari footer
  document.querySelectorAll('[data-guide-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      const guideId = link.getAttribute('data-guide-jump');
      if (guideId) {
        selectGuide(guideId, false);
      }
    });
  });
}

function setupGearChecklistEvents() {
  const gearContainer = document.getElementById('gear-categories');
  const resetGearBtn = document.getElementById('reset-gear-btn');

  if (gearContainer) {
    gearContainer.addEventListener('change', (event) => {
      const checkbox = event.target.closest('[data-gear-id]');
      if (!checkbox) return;
      const gearId = checkbox.getAttribute('data-gear-id');
      if (!gearId) return;

      if (checkbox.checked) {
        appState.checkedGearIds.add(gearId);
      } else {
        appState.checkedGearIds.delete(gearId);
      }

      const labelEl = checkbox.closest('.gear-item-label');
      if (labelEl) {
        labelEl.classList.toggle('is-checked', checkbox.checked);
      }

      saveGearStateToStorage();
      updateGearProgressUI();
    });
  }

  if (resetGearBtn) {
    resetGearBtn.addEventListener('click', () => {
      appState.checkedGearIds.clear();
      saveGearStateToStorage();
      renderGearChecklist();
    });
  }
}

function setupArticleEvents() {
  const articleGrid = document.getElementById('article-grid');
  if (!articleGrid) return;

  articleGrid.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-open-article]');
    if (!btn) return;
    const articleId = btn.getAttribute('data-open-article');
    if (articleId) {
      openArticleDetailModal(articleId);
    }
  });
}

function setupModalDismissal() {
  const mountainModal = document.getElementById('mountain-modal');
  const mountainClose = document.getElementById('mountain-modal-close');
  const articleModal = document.getElementById('article-modal');
  const articleClose = document.getElementById('article-modal-close');

  if (mountainClose) {
    mountainClose.addEventListener('click', () => closeModalElement(mountainModal));
  }
  if (articleClose) {
    articleClose.addEventListener('click', () => closeModalElement(articleModal));
  }

  [mountainModal, articleModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeModalElement(modal);
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModalElement(mountainModal);
      closeModalElement(articleModal);
    }
  });
}

function setupFooterUtilities() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const socialFeedbackEl = document.getElementById('social-feedback');
  document.querySelectorAll('[data-social]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const platform = link.getAttribute('data-social') || 'Media Sosial';
      if (socialFeedbackEl) {
        socialFeedbackEl.textContent = `Kanal resmi ${platform} Si Petualang sedang dalam tahap pembaruan.`;
      }
    });
  });
}

/* ==========================================================================
   8. INISIALISASI APLIKASI
   ========================================================================== */

function initSiPetualang() {
  loadGearStateFromStorage();

  renderMountainCatalog();
  renderGuideList();
  renderActiveGuideReader();
  renderGearChecklist();
  renderArticles();

  setupNavigationAndScroll();
  setupRevealAnimations();
  setupCatalogFilters();
  setupGuideNavigation();
  setupGearChecklistEvents();
  setupArticleEvents();
  setupModalDismissal();
  setupFooterUtilities();
}

document.addEventListener('DOMContentLoaded', initSiPetualang);
