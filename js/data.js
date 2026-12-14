/**
 * data.js
 * Sumber data terpusat untuk Kamar & Suite, Fasilitas, dan Galeri Faktura Hotel.
 * Seluruh harga, nomor unit, dan narasi bersifat ilustratif untuk proyek akademik fiktif.
 */

export const ROOMS = [
  {
    id: 'deluxe',
    slug: 'deluxe-garden-room',
    name: 'Deluxe Garden Room',
    category: 'kamar',
    categoryLabel: 'Kamar Taman',
    tagline: 'Ketenangan ruang kayu tropis menghadap taman kamboja.',
    shortDesc: 'Ruang istirahat seluas 38 m² dengan balai kayu jati, linen katun sejuk, dan teras taman pribadi.',
    fullDesc: 'Dirancang bagi pelancong solo maupun pasangan yang menginginkan jeda tenang. Perpaduan batu alam pucat, kayu jati hangat, dan bukaan cahaya alami menghadirkan ritme istirahat yang lembut sejak pagi hari.',
    maxGuests: 2,
    area: '38 m²',
    bedType: 'King Bed / Twin',
    rate: 800000,
    roomRange: { first: 1, last: 20 },
    highlights: ['Teras taman privat', 'Rain shower batu alam', 'Sarapan Nusantara untuk 2'],
    amenities: [
      'Tempat tidur King atau Twin dengan linen katun 300-thread',
      'Teras taman dengan kursi santai kayu jati',
      'Kamar mandi rain shower & perlengkapan mandi botani lokal',
      'Kopi seduh Nusantara & teh artisan dalam kamar',
      'Wi-Fi nirkabel berkecepatan tinggi & meja kerja tenang'
    ],
    image: './assets/images/room-deluxe-garden.webp',
    width: 1024,
    height: 680,
    imageAlt: 'Interior Deluxe Garden Room dengan dipan kayu jati, seprai putih, kain motif tradisional, dan taburan bunga kamboja',
    photoLocation: 'Ilustrasi suasana Pemuteran, Bali'
  },
  {
    id: 'suite',
    slug: 'canopy-heritage-suite',
    name: 'Canopy Heritage Suite',
    category: 'suite',
    categoryLabel: 'Suite Warisan',
    tagline: 'Langit-langit anyaman bambu dan ranjang kelambu berukir.',
    shortDesc: 'Suite lapang 56 m² berplafon tinggi dengan ukiran kayu Nusantara, sudut duduk, dan akses taman tropis.',
    fullDesc: 'Menyatukan keteduhan arsitektur tradisional dengan kenyamanan kontemporer. Langit-langit tinggi berlapis anyaman alami menjaga sirkulasi udara tetap sejuk sepanjang hari.',
    maxGuests: 3,
    area: '56 m²',
    bedType: 'Canopy King Bed',
    rate: 1200000,
    roomRange: { first: 21, last: 30 },
    highlights: ['Ranjang kanopi ukiran kayu', 'Ruang duduk terpisah', 'Pemandangan halaman taman'],
    amenities: [
      'Ranjang kanopi kayu jati berukir dengan tirai tipis',
      'Area lounge dengan sofa tenun ikat',
      'Bak rendam teraso dan pancuran terpisah',
      'Minibar pilihan minuman herbal Nusantara',
      'Layanan perapihan kamar senja hari'
    ],
    image: './assets/images/room-canopy-suite.webp',
    width: 1200,
    height: 801,
    imageAlt: 'Suite berlangit-langit anyaman bambu dengan ranjang kanopi kayu putih, ukiran panel kayu, dan pintu geser menuju taman',
    photoLocation: 'Ilustrasi suasana Nusa Dua, Bali'
  },
  {
    id: 'family',
    slug: 'family-sanctuary-villa',
    name: 'Family Sanctuary Villa',
    category: 'vila',
    categoryLabel: 'Vila Keluarga',
    tagline: 'Rumah liburan tropis dengan halaman rumput dan kolam pribadi.',
    shortDesc: 'Vila luas 115 m² berkapasitas hingga 5 tamu, dilengkapi ruang keluarga terbuka dan kolam renang halaman.',
    fullDesc: 'Dirancang agar kebersamaan keluarga terasa lapang tanpa kehilangan privasi. Pintu lipat kayu membuka langsung menuju dek kayu dan taman rumput hijau dengan batu pijakan alami.',
    maxGuests: 5,
    area: '115 m²',
    bedType: '1 King + 2 Single + Daybed',
    rate: 1500000,
    roomRange: { first: 31, last: 40 },
    highlights: ['Halaman taman & kolam privat', 'Ruang makan keluarga', 'Kapasitas hingga 5 tamu'],
    amenities: [
      'Dua kamar tidur terhubung dan ruang keluarga terbuka',
      'Kolam rendam pribadi di tepi taman rumput',
      'Meja makan kayu untuk kebersamaan keluarga',
      'Pantry ringkas dengan kulkas dan pemanas air',
      'Akses prioritas kegiatan alam keluarga'
    ],
    image: './assets/images/room-family-sanctuary.webp',
    width: 1200,
    height: 900,
    imageAlt: 'Vila keluarga beratap limas dengan pintu lipat kayu terbuka, halaman rumput hijau, batu pijakan, dan kolam pribadi',
    photoLocation: 'Ilustrasi suasana Ubud, Bali'
  },
  {
    id: 'pavilion',
    slug: 'pavilion-terrace-suite',
    name: 'Pavilion Terrace Suite',
    category: 'suite',
    categoryLabel: 'Suite Teras',
    tagline: 'Bak rendam di tepi ruang tidur dengan teras menyatu kolam.',
    shortDesc: 'Suite modern tropis 64 m² dengan bathtub berdiri bebas, sekat anyaman kayu, dan teras tepi laguna.',
    fullDesc: 'Setiap detail mengundang ketenangan—dari pencahayaan hangat lampu gantung tempa hingga teras terbuka yang langsung berbatasan dengan perairan laguna yang tenang.',
    maxGuests: 3,
    area: '64 m²',
    bedType: 'King Bed + Lounge Sofa',
    rate: 1950000,
    roomRange: { first: 41, last: 46 },
    highlights: ['Bak rendam modern dalam ruang', 'Teras langsung tepi kolam', 'Sekat kayu anyaman artisan'],
    amenities: [
      'Bathtub berdiri bebas dengan baki kayu jati',
      'Teras privat menghadap kolam laguna',
      'Sekat geser anyaman rotan dan ukiran kayu',
      'Sistem audio nirkabel & pencahayaan temaram',
      'Akses langsung ke area relaksasi kolam utama'
    ],
    image: './assets/images/room-pavilion-terrace.webp',
    width: 1200,
    height: 809,
    imageAlt: 'Suite kontemporer dengan tempat tidur linen krem, bathtub modern, dan pintu terbuka menuju teras kolam laguna',
    photoLocation: 'Ilustrasi suasana Nusa Dua, Bali'
  },
  {
    id: 'pool-villa',
    slug: 'private-pool-villa',
    name: 'Private Pool Villa',
    category: 'vila',
    categoryLabel: 'Vila Kolam Pribadi',
    tagline: 'Arsitektur dua lantai dikelilingi rimbun kamboja dan kolam biru.',
    shortDesc: 'Vila mandiri 140 m² dengan balkon kayu lantai atas, ruang tamu terbuka, dan kolam renang privat penuh.',
    fullDesc: 'Menawarkan ruang privasi penuh bagi tamu yang mencari ketenangan lebih panjang. Balkon lantai dua menyajikan pemandangan tajuk pepohonan tropis sementara kolam pribadi menanti di bawah.',
    maxGuests: 4,
    area: '140 m²',
    bedType: '2 King Bedrooms',
    rate: 2850000,
    roomRange: { first: 47, last: 52 },
    highlights: ['Kolam renang pribadi 8 meter', 'Balkon kayu lantai dua', 'Bale santai tepi kolam'],
    amenities: [
      'Kolam renang privat lengkap dengan kursi berjemur',
      'Dua lantai dengan balkon kayu beratap genteng tradisional',
      'Ruang makan terbuka menghadap taman tropis',
      'Layanan sarapan diantarkan ke vila',
      'Asisten tamu khusus selama masa menginap'
    ],
    image: './assets/images/room-private-pool-villa.webp',
    width: 1024,
    height: 686,
    imageAlt: 'Vila tropis dua lantai beratap tradisional Bali dengan kolam renang biru pribadi dan taman rimbun',
    photoLocation: 'Ilustrasi suasana Bali'
  },
  {
    id: 'presidential',
    slug: 'faktura-residence-villa',
    name: 'Faktura Residence Villa',
    category: 'vila',
    categoryLabel: 'Vila Utama',
    tagline: 'Pavilion ikonik beratap tinggi dengan kolam pantul saat senja.',
    shortDesc: 'Vila unggulan 210 m² dengan arsitektur pavilion megah, kolam pantul tanpa tepi, dan layanan kurasi perjalanan.',
    fullDesc: 'Puncak pengalaman menginap di Faktura Hotel. Ketika senja turun, cahaya hangat dari ruang tamu pavilion memantul sempurna di permukaan kolam tanpa tepi yang menghadap cakrawala.',
    maxGuests: 6,
    area: '210 m²',
    bedType: '2 Master Suites + Lounge',
    rate: 4200000,
    roomRange: { first: 53, last: 55 },
    highlights: ['Kolam pantul tanpa tepi', 'Pavilion tamu beratap tinggi', 'Kurasi tur destinasi pribadi'],
    amenities: [
      'Dua master suite terpisah dengan kamar mandi semi-terbuka',
      'Kolam infinity pribadi dengan dek santai batu alam',
      'Pavilion ruang makan & lounge berplafon tinggi',
      'Sesi relaksasi spa di dalam vila (ilustratif)',
      'Konsultasi rencana perjalanan Nusantara pribadi'
    ],
    image: './assets/images/room-presidential-villa.webp',
    width: 1024,
    height: 680,
    imageAlt: 'Pavilion vila mewah saat senja dengan cahaya hangat yang memantul di kolam renang tanpa tepi',
    photoLocation: 'Ilustrasi suasana Pemuteran, Bali'
  }
];

export const ROOM_BY_SLUG = Object.fromEntries(ROOMS.map((room) => [room.slug, room]));

export const FACILITIES = [
  {
    id: 'kuliner',
    number: '01',
    title: 'Restoran & Kuliner Nusantara',
    shortDesc: 'Sajian pagi berbahan segar lokal dan jamuan rempah Nusantara di ruang makan terbuka.',
    fullDesc: 'Dari kopi seduh pagi dari dataran tinggi Jawa Barat hingga sajian rempah khas Bali dan Lombok, dapur Faktura memuliakan hasil bumi lokal dengan teknik penyajian hangat dan bersahaja.',
    hours: '06.30 – 22.00 WITA',
    highlights: ['Bahan musiman petani lokal', 'Kopi single-origin Nusantara', 'Teras makan menghadap taman'],
    image: './assets/images/facility-dining-nusantara.webp',
    width: 1024,
    height: 683,
    alt: 'Sajian kopi pagi dan minuman tropis segar di meja restoran dengan latar pepohonan Bali'
  },
  {
    id: 'kolam',
    number: '02',
    title: 'Kolam Renang & Relaksasi',
    shortDesc: 'Kolam infinity berbingkai dek kayu jati yang menyatu dengan cakrawala tropis.',
    fullDesc: 'Dirancang sebagai ruang tenang untuk berenang perlahan di pagi hari atau membaca buku di bawah payung kanvas. Suara gemericik air menjaga suasana tetap damai sepanjang hari.',
    hours: '06.00 – 20.00 WITA',
    highlights: ['Air mineral berfiltrasi lembut', 'Dek kayu jati & daybed', 'Kamar bilas dan handuk hangat'],
    image: './assets/images/facility-infinity-pool.webp',
    width: 1200,
    height: 800,
    alt: 'Kolam renang infinity bertepi batu gelap dengan dek kayu jati dan pemandangan laut tropis'
  },
  {
    id: 'spa',
    number: '03',
    title: 'Spa & Wellness',
    shortDesc: 'Ritual pemulihan tubuh dengan minyak atsiri rempah, lulur alami, dan bunga segar.',
    fullDesc: 'Di dalam bilik perawatan beratap alang-alang, terapis memadukan teknik pijat relaksasi tradisional Indonesia dengan aroma kamboja, serai, dan jahe hangat untuk memulihkan energi.',
    hours: '09.00 – 21.00 WITA',
    highlights: ['Ramuan botani & bunga segar', 'Bilik perawatan privat', 'Area teh jahe pasca-perawatan'],
    image: './assets/images/facility-spa-wellness.webp',
    width: 1200,
    height: 800,
    alt: 'Bunga kamboja dan kembang sepatu segar mengapung dalam mangkuk kaca berisi air jernih untuk ritual spa Bali'
  },
  {
    id: 'eksplorasi',
    number: '04',
    title: 'Eksplorasi Destinasi',
    shortDesc: 'Kurasi perjalanan tenang menyusuri Ubud, dataran tinggi Bandung, pesisir Lombok, hingga Labuan Bajo.',
    fullDesc: 'Tim concierge membantu menyusun rencana perjalanan berkecepatan lambat—mulai dari jalan pagi di perkebunan teh, kunjungan arsitektur keraton Yogyakarta, hingga pelayaran senja di kepulauan timur.',
    hours: '07.00 – 19.00 WITA (Konsultasi Tamu)',
    highlights: ['Rute wisata budaya & alam', 'Pemandu lokal berpengetahuan', 'Penjadwalan fleksibel sesuai tamu'],
    image: './assets/images/facility-destination-labuan-bajo.webp',
    width: 1200,
    height: 794,
    alt: 'Pemandangan senja keemasan di teluk Labuan Bajo dengan perahu phinisi dan perbukitan pulau'
  }
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-hero-pool',
    title: 'Cermin Lembah di Pagi Hari',
    category: 'kolam',
    categoryLabel: 'Kolam & Lanskap',
    location: 'Ubud, Bali',
    caption: 'Kabut pagi perlahan terangkat dari lembah hijau sementara permukaan kolam memantulkan langit fajar.',
    credit: 'Sean McGrath (Wikimedia Commons, CC BY 2.0)',
    image: './assets/images/hero-ubud-resort.webp',
    width: 1920,
    height: 1282,
    alt: 'Kolam renang infinity di Ubud yang memantulkan pepohonan dan langit pagi di atas lembah hijau'
  },
  {
    id: 'gal-pavilion-ubud',
    title: 'Pavilion Terbuka & Gong Penyambutan',
    category: 'arsitektur',
    categoryLabel: 'Arsitektur',
    location: 'Ubud, Bali',
    caption: 'Lobi terbuka yang membiarkan angin tropis mengalir bebas di antara ukiran batu dan instrumen tradisional.',
    credit: 'Michelle Maria (Wikimedia Commons, CC BY 3.0)',
    image: './assets/images/intro-ubud-pavilion.webp',
    width: 1200,
    height: 780,
    alt: 'Pavilion lobi terbuka bergaya Bali dengan pilar batu pucat, gong tradisional, dan taman tropis'
  },
  {
    id: 'gal-canopy-suite',
    title: 'Keteduhan Anyaman Bambu',
    category: 'kamar',
    categoryLabel: 'Kamar & Vila',
    location: 'Nusa Dua, Bali',
    caption: 'Sentuhan kriya kayu dan plafon anyaman menciptakan suasana beristirahat yang hangat sekaligus lega.',
    credit: 'Paradisus Bali (Wikimedia Commons, CC BY-SA 4.0)',
    image: './assets/images/room-canopy-suite.webp',
    width: 1200,
    height: 801,
    alt: 'Interior kamar suite dengan tempat tidur kanopi berukir kayu dan pintu geser menuju taman hijau'
  },
  {
    id: 'gal-bandung-tea',
    title: 'Hamparan Hijau Dataran Tinggi',
    category: 'destinasi',
    categoryLabel: 'Destinasi Nusantara',
    location: 'Bandung Selatan, Jawa Barat',
    caption: 'Inspirasi kesegaran udara pegunungan dan hijaunya kebun teh yang mengiringi ritme pagi yang sejuk.',
    credit: 'DANIEL JULIE (Wikimedia Commons, CC BY 2.0)',
    image: './assets/images/intro-bandung-highlands.webp',
    width: 1200,
    height: 751,
    alt: 'Perbukitan perkebunan teh hijau di Bandung Selatan dengan deretan pohon pinus dan jalan setapak'
  },
  {
    id: 'gal-lombok-sunset',
    title: 'Senja Tenang di Pesisir Lombok',
    category: 'destinasi',
    categoryLabel: 'Destinasi Nusantara',
    location: 'Gili Trawangan, Lombok, NTB',
    caption: 'Cakrawala keemasan di atas perairan tenang pesisir Nusa Tenggara Barat menjelang malam.',
    credit: 'Wokshots (Wikimedia Commons, CC BY-SA 4.0)',
    image: './assets/images/intro-lombok-coast.webp',
    width: 1200,
    height: 800,
    alt: 'Matahari terbenam di pesisir Gili Trawangan Lombok dengan pantulan cahaya emas di laut tenang'
  },
  {
    id: 'gal-labuan-bajo',
    title: 'Pelayaran Senja Labuan Bajo',
    category: 'destinasi',
    categoryLabel: 'Destinasi Nusantara',
    location: 'Labuan Bajo, Nusa Tenggara Timur',
    caption: 'Deretan perahu phinisi berlabuh di teluk berkabut jingga—inspirasi program eksplorasi kepulauan timur.',
    credit: 'Arnas Goldberg (Wikimedia Commons, CC BY 3.0)',
    image: './assets/images/facility-destination-labuan-bajo.webp',
    width: 1200,
    height: 794,
    alt: 'Pemandangan matahari terbenam di teluk Labuan Bajo Flores dengan siluet pulau dan perahu phinisi'
  },
  {
    id: 'gal-terrace-pond',
    title: 'Sudut Teh di Tepi Kolam Teratai',
    category: 'arsitektur',
    categoryLabel: 'Arsitektur',
    location: 'Ubud, Bali',
    caption: 'Dua kursi kayu jati menghadap kolam teratai berhias arca batu berlumut dan gemericik air.',
    credit: 'Michelle Maria (Wikimedia Commons, CC BY 3.0)',
    image: './assets/images/gallery-ubud-terrace.webp',
    width: 1200,
    height: 784,
    alt: 'Sepasang kursi kayu jati di tepi kolam teratai dan dinding batu berukir di taman Ubud'
  },
  {
    id: 'gal-jogja-courtyard',
    title: 'Halaman Batu Warisan Yogyakarta',
    category: 'destinasi',
    categoryLabel: 'Destinasi Nusantara',
    location: 'Taman Sari, Yogyakarta',
    caption: 'Batu pijakan di atas rumput hijau menuju bangunan lengkung bersejarah yang menginspirasi detail halaman hotel.',
    credit: 'Jakub Hałun (Wikimedia Commons, CC BY-SA 4.0)',
    image: './assets/images/intro-yogyakarta-heritage.webp',
    width: 1200,
    height: 1356,
    alt: 'Bangunan heritage berlengkung di Taman Sari Yogyakarta dengan jalur batu pijakan dan pot terakota'
  },
  {
    id: 'gal-pavilion-lagoon',
    title: 'Teras Pribadi Menghadap Laguna',
    category: 'kamar',
    categoryLabel: 'Kamar & Vila',
    location: 'Nusa Dua, Bali',
    caption: 'Batas antara ruang tidur dan luar ruang melebur lembut melalui teras tepi air.',
    credit: 'Paradisus Bali (Wikimedia Commons, CC BY-SA 4.0)',
    image: './assets/images/room-pavilion-terrace.webp',
    width: 1200,
    height: 809,
    alt: 'Kamar suite modern dengan bathtub dan akses teras langsung menuju kolam laguna biru'
  },
  {
    id: 'gal-bali-gate',
    title: 'Gerbang Pahat & Kamboja Putih',
    category: 'arsitektur',
    categoryLabel: 'Arsitektur',
    location: 'Ubud, Bali',
    caption: 'Detail pahatan batu padas dan kayu berukir yang menaungi langkah pertama memasuki kawasan tropis.',
    credit: 'Michael Gunther (Wikimedia Commons, CC BY-SA 4.0)',
    image: './assets/images/gallery-bali-architecture.webp',
    width: 1200,
    height: 1357,
    alt: 'Gerbang tradisional Bali berukir batu dan pintu kayu berlapis emas diapit pohon kamboja'
  },
  {
    id: 'gal-twilight-villa',
    title: 'Refleksi Senja di Pavilion Utama',
    category: 'kolam',
    categoryLabel: 'Kolam & Lanskap',
    location: 'Pemuteran, Bali',
    caption: 'Siluet atap pavilion dan pepohonan tropis terpantul jernih pada kolam pantul saat langit meredup biru.',
    credit: 'Jeda Villa Bali (Flickr/Openverse, CC BY 2.0)',
    image: './assets/images/room-presidential-villa.webp',
    width: 1024,
    height: 680,
    alt: 'Vila beratap tinggi saat senja dengan pantulan lampu hangat pada permukaan kolam'
  },
  {
    id: 'gal-spa-flowers',
    title: 'Ketenangan Ritual Botani',
    category: 'kolam',
    categoryLabel: 'Kolam & Lanskap',
    location: 'Ubud, Bali',
    caption: 'Kamboja kuning-putih dan kembang sepatu segar menemani awal sesi perawatan spa tradisional.',
    credit: 'mckaysavage (Wikimedia Commons, CC BY 2.0)',
    image: './assets/images/facility-spa-wellness.webp',
    width: 1200,
    height: 800,
    alt: 'Bunga kamboja dan kembang sepatu mengambang di mangkuk air kaca untuk ritual spa'
  }
];

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount);
}
