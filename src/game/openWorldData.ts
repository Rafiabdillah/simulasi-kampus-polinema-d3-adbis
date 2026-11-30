/**
 * Open-World Data, Regions, Tourism Activities, Transport Vehicles,
 * Economy/Inventory, Living NPC Schedules, Weather & Calendar Systems.
 */

export type VehicleId = 'walk' | 'bike' | 'scooter' | 'car' | 'bus';
export type WeatherKind = 'cerah' | 'berawan' | 'hujan';
export type RegionId =
  | 'kampus'
  | 'pasar_malam'
  | 'zoo'
  | 'museum'
  | 'mall_pasar'
  | 'pantai'
  | 'pegunungan';

export interface VehicleDef {
  id: VehicleId;
  name: string;
  icon: string;
  speed: number;
  sprintSpeed: number;
  fareOrFuel: number;
  requiresLicenseOrUnlock?: boolean;
  indoorAllowed: boolean;
  rainProtected: boolean;
  surfaceSound: 'step' | 'bike' | 'scooter' | 'car' | 'bus';
  desc: string;
}

export const VEHICLE_DEFS: Record<VehicleId, VehicleDef> = {
  walk: {
    id: 'walk',
    name: 'Jalan Kaki / Lari',
    icon: '🚶',
    speed: 7.8,
    sprintSpeed: 12.2,
    fareOrFuel: 0,
    indoorAllowed: true,
    rainProtected: false,
    surfaceSound: 'step',
    desc: 'Bebas masuk ke semua ruangan & bangunan. Tahan Shift untuk berlari.',
  },
  bike: {
    id: 'bike',
    name: 'Sepeda Kampus',
    icon: '🚲',
    speed: 13.8,
    sprintSpeed: 17.5,
    fareOrFuel: 0,
    indoorAllowed: false,
    rainProtected: false,
    surfaceSound: 'bike',
    desc: 'Ramah lingkungan & cepat untuk mengelilingi area Kampus Polinema.',
  },
  scooter: {
    id: 'scooter',
    name: 'Sepeda Motor',
    icon: '🛵',
    speed: 22.5,
    sprintSpeed: 28.5,
    fareOrFuel: 2500,
    indoorAllowed: false,
    rainProtected: false,
    surfaceSound: 'scooter',
    desc: 'Lincah menyusuri Jl. Soekarno-Hatta ke Pasar Malam, Kebun Binatang & Mal.',
  },
  car: {
    id: 'car',
    name: 'Mobil Kampus',
    icon: '🚗',
    speed: 30.0,
    sprintSpeed: 37.5,
    fareOrFuel: 5000,
    indoorAllowed: false,
    rainProtected: true,
    surfaceSound: 'car',
    desc: 'Cepat, nyaman, dan kedap hujan untuk perjalanan wisata jauh ke Pantai & Pegunungan.',
  },
  bus: {
    id: 'bus',
    name: 'Bus Wisata Polinema',
    icon: '🚌',
    speed: 25.0,
    sprintSpeed: 31.0,
    fareOrFuel: 5000,
    indoorAllowed: false,
    rainProtected: true,
    surfaceSound: 'bus',
    desc: 'Transportasi umum antar-destinasi wisata & halte kampus dengan tarif hemat Rp5.000.',
  },
};

export interface WorldRegionDef {
  id: RegionId;
  name: string;
  shortName: string;
  icon: string;
  x: number;
  z: number;
  radius: number;
  bgmZone: 'campus' | 'pasar_malam' | 'zoo' | 'museum' | 'beach' | 'mountain';
  distanceLabel: string;
  colorHex: number;
  linkedCourses: string[];
  description: string;
}

export const WORLD_REGIONS: WorldRegionDef[] = [
  {
    id: 'kampus',
    name: 'Kampus Utama Polinema',
    shortName: 'Kampus Polinema',
    icon: '🏛️',
    x: 0,
    z: 0,
    radius: 78,
    bgmZone: 'campus',
    distanceLabel: 'Pusat Dunia (0m)',
    colorHex: 0x0e8f9c,
    linkedCourses: ['eng', 'sdm', 'man', 'eth', 'pri', 'mkt', 'lap', 'web', 'tax', 'evt', 'civ', 'rit'],
    description: 'Gedung AA, Blok AE/AB/AC, Grapol, Graha Pustaka, BIZHUB, Student Center, Masjid An-Nur, Kantin & Lapangan Olahraga.',
  },
  {
    id: 'pasar_malam',
    name: 'Pasar Malam Raya Malang',
    shortName: 'Pasar Malam',
    icon: '🎡',
    x: -185,
    z: 165,
    radius: 56,
    bgmZone: 'pasar_malam',
    distanceLabel: '±225m Barat Daya',
    colorHex: 0xf97316,
    linkedCourses: ['mkt', 'rit', 'lap', 'tax'],
    description: 'Bianglala raksasa, Komidi Putar, Lempar Gelang, Pancing Hadiah, stan kuliner & simulasi laba UMKM malam.',
  },
  {
    id: 'zoo',
    name: 'Polinema Safari Zoo & Konservasi',
    shortName: 'Kebun Binatang',
    icon: '🦁',
    x: 185,
    z: 165,
    radius: 58,
    bgmZone: 'zoo',
    distanceLabel: '±225m Tenggara',
    colorHex: 0x16a34a,
    linkedCourses: ['eth', 'evt', 'pri', 'eng'],
    description: '5 zona satwa (Gajah, Jerapah, Singa, Panda, Flamingo), edukasi rantai makanan, pemberian pakan & konservasi.',
  },
  {
    id: 'museum',
    name: 'Museum Sejarah & Sains Malang',
    shortName: 'Museum Sains',
    icon: '🏺',
    x: -215,
    z: -135,
    radius: 50,
    bgmZone: 'museum',
    distanceLabel: '±255m Barat Laut',
    colorHex: 0x6366f1,
    linkedCourses: ['civ', 'web', 'eth', 'lap'],
    description: 'Galeri sejarah ekonomi Nusantara, arsip administrasi modern, pameran database & sains terapan yang dapat dimasuki.',
  },
  {
    id: 'mall_pasar',
    name: 'Mal Dinoyo, Bioskop & Pasar Tradisional',
    shortName: 'Mal & Pasar',
    icon: '🛍️',
    x: 215,
    z: -135,
    radius: 54,
    bgmZone: 'campus',
    distanceLabel: '±255m Timur Laut',
    colorHex: 0xec4899,
    linkedCourses: ['rit', 'mkt', 'man', 'tax'],
    description: 'Pusat perbelanjaan modern, Bioskop Vokasi untuk hiburan, serta Pasar Tradisional praktik tawar-menawar & akuntansi kas.',
  },
  {
    id: 'pantai',
    name: 'Pantai Tropis Selatan & Kafe Pesisir',
    shortName: 'Pantai Tropis',
    icon: '🏖️',
    x: 0,
    z: 265,
    radius: 58,
    bgmZone: 'beach',
    distanceLabel: '±218m Selatan',
    colorHex: 0x0ea5e9,
    linkedCourses: ['eng', 'man', 'evt', 'eth'],
    description: 'Garis pantai tropis berombak, Kafe Pesisir, praktik layanan hospitality wisatawan mancanegara & aksi bersih pesisir.',
  },
  {
    id: 'pegunungan',
    name: 'Pegunungan Arjuno & Taman Rekreasi Alam',
    shortName: 'Pegunungan',
    icon: '⛰️',
    x: 0,
    z: -245,
    radius: 60,
    bgmZone: 'mountain',
    distanceLabel: '±245m Utara',
    colorHex: 0x0f766e,
    linkedCourses: ['evt', 'sdm', 'pri', 'civ'],
    description: 'Hutan pinus sejuk, menara pandang, wahana taman hiburan alam & simulasi manajemen acara wisata luar ruang.',
  },
];

export interface RoadSegmentDef {
  x: number;
  z: number;
  w: number;
  d: number;
  label?: string;
}

export const HIGHWAY_NETWORK: RoadSegmentDef[] = [
  // East-West Jl. Soekarno-Hatta Extended
  { x: 0, z: 53.8, w: 460, d: 9.0, label: 'Jl. Soekarno-Hatta Raya' },
  // North-South Main Arterial (Pegunungan <-> Kampus <-> Pantai)
  { x: 0, z: 162, w: 9.0, d: 215, label: 'Tol Wisata Selatan (Ke Pantai)' },
  { x: 0, z: -162, w: 9.0, d: 180, label: 'Jalur Wisata Utara (Ke Pegunungan)' },
  // South East-West Wisata Arterial (Pasar Malam <-> Hub Selatan <-> Safari Zoo)
  { x: 0, z: 165, w: 390, d: 8.6, label: 'Boulevard Wisata Selatan' },
  // North East-West Budaya & Niaga Arterial (Museum <-> Hub Utara <-> Mal & Pasar)
  { x: 0, z: -135, w: 445, d: 8.6, label: 'Boulevard Sains & Niaga Utara' },
  // Western & Eastern Outer Connectors
  { x: -185, z: 110, w: 8.4, d: 118, label: 'Simpang Barat Pasar Malam' },
  { x: 185, z: 110, w: 8.4, d: 118, label: 'Simpang Timur Safari Zoo' },
  { x: -215, z: -40, w: 8.4, d: 196, label: 'Lingkar Barat Museum' },
  { x: 215, z: -40, w: 8.4, d: 196, label: 'Lingkar Timur Mal Dinoyo' },
];

export interface ShopItemDef {
  id: string;
  name: string;
  icon: string;
  category: 'food' | 'drink' | 'feed' | 'ticket' | 'book' | 'souvenir';
  price: number;
  energyGain: number;
  moodGain: number;
  reputationGain?: number;
  vendorZone: string;
  desc: string;
}

export const SHOP_ITEMS: ShopItemDef[] = [
  { id: 'nasi_goreng', name: 'Nasi Goreng Kampus', icon: '🍛', category: 'food', price: 15000, energyGain: 35, moodGain: 8, vendorZone: 'kantin', desc: 'Pulihkan +35 Energi dan semangat belajar.' },
  { id: 'es_kopi', name: 'Es Kopi Susu Polinema', icon: '☕', category: 'drink', price: 20000, energyGain: 40, moodGain: 12, vendorZone: 'kantin', desc: 'Pulihkan +40 Energi untuk lembur tugas & praktikum.' },
  { id: 'bakso_malang', name: 'Bakso Malang Komplit', icon: '🍜', category: 'food', price: 18000, energyGain: 38, moodGain: 14, vendorZone: 'pasar_malam', desc: 'Kuliner khas Malang hangat di stan Pasar Malam (+38 Energi).' },
  { id: 'es_teh_jumbo', name: 'Es Teh Manis Jumbo', icon: '🧋', category: 'drink', price: 8000, energyGain: 18, moodGain: 10, vendorZone: 'pasar_malam', desc: 'Minuman segar hemat di Pasar Malam (+18 Energi).' },
  { id: 'kelapa_muda', name: 'Es Kelapa Muda Pantai', icon: '🥥', category: 'drink', price: 14000, energyGain: 28, moodGain: 16, vendorZone: 'pantai', desc: 'Segar di Kafe Pesisir Pantai Tropis (+28 Energi).' },
  { id: 'wedang_ronde', name: 'Wedang Ronde Hangat', icon: '🍵', category: 'drink', price: 12000, energyGain: 26, moodGain: 15, vendorZone: 'pegunungan', desc: 'Menghangatkan badan di udara sejuk Pegunungan Arjuno.' },
  { id: 'pakan_herbivora', name: 'Paket Wortel & Rumput Segar', icon: '🥕', category: 'feed', price: 10000, energyGain: 0, moodGain: 10, reputationGain: 4, vendorZone: 'zoo', desc: 'Pakan aman resmi untuk Gajah, Jerapah, atau Panda di Kebun Binatang.' },
  { id: 'pakan_ikan', name: 'Pakan Ikan & Udang Tropis', icon: '🐟', category: 'feed', price: 10000, energyGain: 0, moodGain: 10, reputationGain: 4, vendorZone: 'zoo', desc: 'Pakan khusus unggas air seperti Flamingo.' },
  { id: 'kupon_pasar', name: 'Kupon Wahana Pasar Malam', icon: '🎟️', category: 'ticket', price: 12000, energyGain: 5, moodGain: 20, vendorZone: 'pasar_malam', desc: 'Berlaku untuk Bianglala, Komidi Putar, atau arena ketangkasan.' },
  { id: 'tiket_bioskop', name: 'Tiket Bioskop Dinoyo', icon: '🎬', category: 'ticket', price: 35000, energyGain: 25, moodGain: 30, vendorZone: 'mall_pasar', desc: 'Menonton film edukasi/hiburan (+25 Energi & +30 Mood).' },
  { id: 'buku_pintar', name: 'Buku Saku Bisnis & Pajak', icon: '📘', category: 'book', price: 25000, energyGain: 0, moodGain: 12, reputationGain: 6, vendorZone: 'perpus', desc: 'Menambah kesiapan kuis dan wawasan praktik administrasi bisnis.' },
  { id: 'suvenir_malang', name: 'Gantungan Kunci Singo Edan', icon: '🎁', category: 'souvenir', price: 22000, energyGain: 0, moodGain: 15, reputationGain: 5, vendorZone: 'mall_pasar', desc: 'Hadiah istimewa untuk menambah keakraban NPC atau pasangan online.' },
];

export interface ZooAnimalDef {
  id: string;
  name: string;
  latinName: string;
  icon: string;
  habitat: string;
  diet: 'herbivora' | 'karnivora' | 'omnivora';
  acceptedFeedId: string;
  xOffset: number;
  zOffset: number;
  trophicLevel: string;
  conservationStatus: string;
  ecologyFact: string;
  quizQuestion: string;
  quizOptions: [string, string, string, string];
  quizAnswer: number;
  quizExplanation: string;
}

export const ZOO_ANIMALS: ZooAnimalDef[] = [
  {
    id: 'gajah',
    name: 'Gajah Sumatera',
    latinName: 'Elephas maximus sumatranus',
    icon: '🐘',
    habitat: 'Sabana & Hutan Dataran Rendah',
    diet: 'herbivora',
    acceptedFeedId: 'pakan_herbivora',
    xOffset: -22,
    zOffset: -14,
    trophicLevel: 'Konsumen Primer (Herbivora)',
    conservationStatus: 'Kritis (Critically Endangered)',
    ecologyFact: 'Gajah berperan sebagai "arsitek ekosistem" karena menyebarkan biji tanaman hutan melalui kotorannya dan membuka jalur cahaya matahari.',
    quizQuestion: 'Dalam rantai makanan ekosistem hutan tropis, mengapa Gajah Sumatera diklasifikasikan sebagai Konsumen Primer sekaligus spesies payung (umbrella species)?',
    quizOptions: [
      'Karena memakan daging rusa dan menjaga populasi predator',
      'Karena memakan tumbuhan (produsen) serta melindungi habitat luas yang juga menopang ratusan spesies lain',
      'Karena menguraikan bangkai dan daun lapuk menjadi humus',
      'Karena mampu berfotosintesis seperti tumbuhan hijau',
    ],
    quizAnswer: 1,
    quizExplanation: 'Gajah adalah herbivora (konsumen tingkat I) yang membutuhkan wilayah jelajah luas, sehingga melestarikan habitat gajah otomatis melindungi keanekaragaman hayati di dalamnya.',
  },
  {
    id: 'jerapah',
    name: 'Jerapah Sabana',
    latinName: 'Giraffa camelopardalis',
    icon: '🦒',
    habitat: 'Padang Sabana & Pohon Akasia',
    diet: 'herbivora',
    acceptedFeedId: 'pakan_herbivora',
    xOffset: 22,
    zOffset: -14,
    trophicLevel: 'Konsumen Primer (Browser Kanopi)',
    conservationStatus: 'Rentan (Vulnerable)',
    ecologyFact: 'Leher panjang jerapah memungkinkan ia memakan pucuk daun akasia setinggi 5 meter tanpa bersaing langsung dengan zebra atau antelop di permukaan tanah.',
    quizQuestion: 'Adaptasi leher panjang jerapah untuk memakan pucuk pohon akasia di sabana merupakan contoh nyata konsep ekologi berupa…',
    quizOptions: [
      'Pembagian relung ekologi (niche partitioning) untuk mengurangi kompetisi pakan',
      'Parasitisme terhadap pohon akasia',
      'Rantai makanan detritivora di tanah',
      'Kepunahan massal akibat seleksi alam buatan',
    ],
    quizAnswer: 0,
    quizExplanation: 'Dengan mengambil pakan di kanopi tinggi, jerapah berbagi sumber daya sabana secara efisien dengan herbivora pemakan rumput rendah (niche partitioning).',
  },
  {
    id: 'singa',
    name: 'Singa Afrika (Zona Kaca Aman)',
    latinName: 'Panthera leo',
    icon: '🦁',
    habitat: 'Sabana Terbuka (Kandang Pengaman)',
    diet: 'karnivora',
    acceptedFeedId: 'none_keeper_only',
    xOffset: -22,
    zOffset: 16,
    trophicLevel: 'Predator Puncak (Apex Predator)',
    conservationStatus: 'Rentan (Vulnerable)',
    ecologyFact: 'Sebagai predator puncak, singa menjaga keseimbangan populasi herbivora agar padang rumput tidak habis dimakan berlebihan (overgrazing). Pengunjung DILARANG memberi makan langsung demi keselamatan.',
    quizQuestion: 'Apa dampak ekologis utama jika seluruh predator puncak seperti singa menghilang dari ekosistem padang rumput?',
    quizOptions: [
      'Populasi tumbuhan rumput meningkat tanpa batas',
      'Populasi herbivora melonjak tak terkendali lalu merusak vegetasi (trophic cascade)',
      'Suhu atmosfer turun drastis sepanjang tahun',
      'Air danau berubah menjadi asin secara permanen',
    ],
    quizAnswer: 1,
    quizExplanation: 'Hilangnya predator puncak memicu trofik kaskade: populasi herbivora meledak, rumput habis dimakan, dan ekosistem mengalami degradasi.',
  },
  {
    id: 'panda',
    name: 'Panda Bambu',
    latinName: 'Ailuropoda melanoleuca',
    icon: '🐼',
    habitat: 'Hutan Bambu Pegunungan Sejuk',
    diet: 'herbivora',
    acceptedFeedId: 'pakan_herbivora',
    xOffset: 22,
    zOffset: 16,
    trophicLevel: 'Konsumen Primer Spesialis',
    conservationStatus: 'Rentan (Berhasil Membaik Berkat Konservasi)',
    ecologyFact: '99% makanan panda berupa bambu yang rendah kalori, sehingga panda harus makan hingga 12 jam sehari dan beristirahat panjang untuk menghemat energi.',
    quizQuestion: 'Mengapa konservasi Panda sangat bergantung pada pelestarian koridor hutan bambu alami daripada membiakkan di kandang sempit saja?',
    quizOptions: [
      'Karena panda membutuhkan pasokan bambu segar melimpah dan ruang kawin alami agar populasi liar lestari',
      'Karena panda hanya bisa berburu ikan laut dalam',
      'Karena bambu bersifat beracun bila ditanam di pegunungan',
      'Karena panda merupakan hewan pengurai tanah',
    ],
    quizAnswer: 0,
    quizExplanation: 'Sebagai pemakan spesialis bambu, fragmentasi hutan bambu langsung mengancam ketersediaan pangan dan keragaman genetik panda.',
  },
  {
    id: 'flamingo',
    name: 'Flamingo Lagunan',
    latinName: 'Phoenicopterus roseus',
    icon: '🦩',
    habitat: 'Danau Dangkal & Lahan Basah',
    diet: 'omnivora',
    acceptedFeedId: 'pakan_ikan',
    xOffset: 0,
    zOffset: 2,
    trophicLevel: 'Konsumen Sekunder (Filter Feeder)',
    conservationStatus: 'Risiko Rendah (Butuh Lahan Basah Bersih)',
    ecologyFact: 'Warna merah muda bulu flamingo berasal dari pigmen karotenoid pada udang kecil dan alga biru-hijau yang disaring dengan paruh melengkungnya.',
    quizQuestion: 'Paruh flamingo yang melengkung dengan lamela penyaring membantunya bertahan hidup di danau dangkal dengan cara…',
    quizOptions: [
      'Menyaring udang renik, plankton, dan larva dari air serta lumpur dangkal',
      'Memecah batu karang menjadi pasir pantai',
      'Mengoyak daging mamalia besar di padang pasir',
      'Menghisap nektar dari puncak pohon kelapa tinggi',
    ],
    quizAnswer: 0,
    quizExplanation: 'Flamingo adalah filter feeder: air berlumpur disedot lalu disaring lamela paruh untuk menangkap udang kecil kaya karotenoid.',
  },
];

export interface PasarMalamCase {
  id: string;
  stallName: string;
  scenario: string;
  modalPerPorsi: number;
  hargaJualPerPorsi: number;
  terjual: number;
  biayaSewaLapak: number;
  expectedNetProfit: number;
  explanation: string;
}

export function generatePasarMalamCase(rng: () => number = Math.random): PasarMalamCase {
  const rInt = (a: number, b: number) => a + Math.floor(rng() * (b - a + 1));
  const templates = [
    { name: 'Stan Bakso Bakar Polinema', modal: 7000, jual: 12000, sewa: 60000 },
    { name: 'Stan Es Teh Jumbo Viral', modal: 3000, jual: 8000, sewa: 45000 },
    { name: 'Stan Tahu Crispy & Sosis', modal: 6000, jual: 10000, sewa: 50000 },
    { name: 'Stan Martabak Mini Pasar Malam', modal: 8000, jual: 15000, sewa: 70000 },
  ];
  const pick = templates[rInt(0, templates.length - 1)];
  const qty = rInt(18, 40);
  const net = (pick.jual - pick.modal) * qty - pick.sewa;
  return {
    id: `pm-${Date.now()}-${qty}`,
    stallName: pick.name,
    scenario: `Modal Rp${pick.modal.toLocaleString('id-ID')}/porsi, jual Rp${pick.jual.toLocaleString('id-ID')}/porsi, terjual ${qty} porsi, sewa lapak Rp${pick.sewa.toLocaleString('id-ID')}.`,
    modalPerPorsi: pick.modal,
    hargaJualPerPorsi: pick.jual,
    terjual: qty,
    biayaSewaLapak: pick.sewa,
    expectedNetProfit: net,
    explanation: `Margin per porsi = ${pick.jual} - ${pick.modal} = ${pick.jual - pick.modal}. Laba kotor = ${qty} × ${pick.jual - pick.modal} = ${(pick.jual - pick.modal) * qty}. Dikurangi sewa lapak ${pick.sewa}, Laba Bersih = ${net}.`,
  };
}

export interface WorldQuestSide {
  id: string;
  title: string;
  regionId: RegionId;
  giverNpc: string;
  category: 'kampus' | 'ekonomi' | 'ekologi' | 'budaya' | 'sosial';
  stepsDesc: string;
  rewardMoney: number;
  rewardRep: number;
  rewardXp: number;
}

export const SIDE_QUESTS: WorldQuestSide[] = [
  {
    id: 'sq_kantin_audit',
    title: 'Audit Kas & Stok Kopma',
    regionId: 'kampus',
    giverNpc: 'Bu Siti (Kantin)',
    category: 'kampus',
    stepsDesc: 'Masuk Kantin & Kopma, pesan camilan atau selesaikan Rush Order Kantin.',
    rewardMoney: 25000,
    rewardRep: 8,
    rewardXp: 25,
  },
  {
    id: 'sq_pasar_malam_profit',
    title: 'Konsultan Laba Pasar Malam',
    regionId: 'pasar_malam',
    giverNpc: 'Bang Jaka (Pedagang Pasar Malam)',
    category: 'ekonomi',
    stepsDesc: 'Kunjungi Pasar Malam Raya, hitung laba bersih stan UMKM, dan coba 1 wahana/permainan.',
    rewardMoney: 45000,
    rewardRep: 12,
    rewardXp: 40,
  },
  {
    id: 'sq_zoo_konservasi',
    title: 'Relawan Pakan & Ekosistem Zoo',
    regionId: 'zoo',
    giverNpc: 'Pak Tarno (Zookeeper)',
    category: 'ekologi',
    stepsDesc: 'Kunjungi Polinema Safari Zoo, beri makan satwa dengan pakan tepat, dan jawab kuis ekosistem.',
    rewardMoney: 40000,
    rewardRep: 14,
    rewardXp: 40,
  },
  {
    id: 'sq_museum_riset',
    title: 'Kurator Arsip Museum Malang',
    regionId: 'museum',
    giverNpc: 'Bu Rini (Kurator Museum)',
    category: 'budaya',
    stepsDesc: 'Masuk ke Museum Sejarah & Sains Malang dan pelajari 1 galeri interaktif.',
    rewardMoney: 35000,
    rewardRep: 10,
    rewardXp: 35,
  },
  {
    id: 'sq_mall_ritel',
    title: 'Analis Harga Pasar & Bioskop',
    regionId: 'mall_pasar',
    giverNpc: 'Bu Ratna (Pedagang Pasar Dinoyo)',
    category: 'ekonomi',
    stepsDesc: 'Kunjungi Pasar Tradisional / Mal Dinoyo dan selesaikan simulasi diskon/transaksi ritel.',
    rewardMoney: 35000,
    rewardRep: 10,
    rewardXp: 35,
  },
  {
    id: 'sq_pantai_ecotour',
    title: 'Hospitality & Aksi Bersih Pantai',
    regionId: 'pantai',
    giverNpc: 'Kak Deo (Kafe Pesisir)',
    category: 'ekologi',
    stepsDesc: 'Berkunjung ke Pantai Tropis Selatan, bersihkan sampah pesisir atau layani turis asing.',
    rewardMoney: 40000,
    rewardRep: 12,
    rewardXp: 35,
  },
  {
    id: 'sq_gunung_event',
    title: 'Survei Outbound Pegunungan Arjuno',
    regionId: 'pegunungan',
    giverNpc: 'Mas Riko (Ranger Taman Alam)',
    category: 'sosial',
    stepsDesc: 'Naik menuju Pegunungan Arjuno Utara dan selesaikan tantangan logistik acara alam.',
    rewardMoney: 45000,
    rewardRep: 12,
    rewardXp: 40,
  },
];

export const DAYS_OF_WEEK = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'] as const;

export function getWeatherFromSeed(dayIdx: number, todIdx: number): { kind: WeatherKind; label: string; icon: string } {
  const slot = (Math.abs(dayIdx) * 3 + Math.abs(todIdx)) % 7;
  if (slot === 2 || slot === 5) return { kind: 'berawan', label: 'Berawan Sejuk', icon: '⛅' };
  if (slot === 6) return { kind: 'hujan', label: 'Hujan Malang', icon: '🌧️' };
  return { kind: 'cerah', label: 'Cerah Segar', icon: '☀️' };
}

export function getNpcRoutineText(roleKey: string, todIdx: number, dayIdx: number): string {
  const day = DAYS_OF_WEEK[((dayIdx % 7) + 7) % 7];
  const isWeekend = day === 'Sabtu' || day === 'Minggu';
  if (roleKey === 'pasar_malam') {
    return todIdx === 2
      ? `Jam ramai Pasar Malam (${day})! Semua lampu wahana menyala penuh.`
      : `Pedagang sedang menyiapkan stok untuk keramaian malam hari (${day}).`;
  }
  if (roleKey === 'zoo') {
    return todIdx === 0
      ? `Jadwal pagi (${day}): pemberian sarapan satwa herbivora & cek kebersihan kandang.`
      : todIdx === 1
      ? `Sesi edukasi sore (${day}): tur ekosistem & pengamatan perilaku satwa.`
      : `Malam tenang di Safari Zoo (${day}): satwa beristirahat dengan lampu pengaman.`;
  }
  if (roleKey === 'dosen') {
    return isWeekend
      ? `Akhir pekan (${day}): konsultasi ringan riset lapangan & kunjungan wisata edukasi.`
      : todIdx === 0
      ? `Jam perkuliahan pagi (${day}): sesi materi teori dan studi kasus kelas.`
      : todIdx === 1
      ? `Sore hari (${day}): bimbingan tugas kelompok dan praktikum Lab.`
      : `Malam (${day}): rekap presensi Siakad dan evaluasi modul.`;
  }
  return `Aktivitas ${day} berjalan lancar — jelajahi kampus dan wisata sekitar!`;
}

export interface WorldEconomyState {
  inventory: Record<string, number>;
  vehicle: VehicleId;
  unlockedVehicles: VehicleId[];
  questsDone: string[];
  npcAffinity: Record<string, number>;
  reputation: number;
  dayIndex: number;
  weatherOverride: WeatherKind | null;
  dailyStats: {
    steps: number;
    studied: number;
    earned: number;
    spent: number;
    animalsFed: number;
    ridesPlayed: number;
  };
}

export function defaultWorldEconomy(): WorldEconomyState {
  return {
    inventory: {
      nasi_goreng: 1,
      pakan_herbivora: 1,
      kupon_pasar: 1,
    },
    vehicle: 'walk',
    unlockedVehicles: ['walk', 'bike', 'scooter', 'car', 'bus'],
    questsDone: [],
    npcAffinity: {},
    reputation: 15,
    dayIndex: 0,
    weatherOverride: null,
    dailyStats: {
      steps: 0,
      studied: 0,
      earned: 0,
      spent: 0,
      animalsFed: 0,
      ridesPlayed: 0,
    },
  };
}

export function buyShopItem(
  money: number,
  world: WorldEconomyState,
  itemId: string,
  qty = 1,
): { ok: true; money: number; item: ShopItemDef; world: WorldEconomyState } | { ok: false; error: string } {
  const item = SHOP_ITEMS.find((x) => x.id === itemId);
  if (!item) return { ok: false, error: 'Barang tidak tersedia di katalog.' };
  const n = Math.max(1, Math.min(10, Math.floor(qty)));
  const totalCost = item.price * n;
  if (money < totalCost) {
    return { ok: false, error: `Saldo tidak cukup (butuh Rp${totalCost.toLocaleString('id-ID')}).` };
  }
  const nextInv = { ...(world.inventory || {}) };
  nextInv[item.id] = (nextInv[item.id] || 0) + n;
  return {
    ok: true,
    money: money - totalCost,
    item,
    world: {
      ...world,
      inventory: nextInv,
      reputation: (world.reputation || 0) + (item.reputationGain || 0) * n,
      dailyStats: {
        ...world.dailyStats,
        spent: (world.dailyStats?.spent || 0) + totalCost,
      },
    },
  };
}

export function useShopItem(
  energy: number,
  energyMax: number,
  world: WorldEconomyState,
  itemId: string,
): { ok: true; energy: number; item: ShopItemDef; world: WorldEconomyState } | { ok: false; error: string } {
  const item = SHOP_ITEMS.find((x) => x.id === itemId);
  if (!item) return { ok: false, error: 'Item tidak ditemukan.' };
  const owned = world.inventory?.[item.id] || 0;
  if (owned <= 0) return { ok: false, error: `Stok ${item.name} habis di tasmu.` };
  const nextInv = { ...(world.inventory || {}) };
  if (owned <= 1) delete nextInv[item.id];
  else nextInv[item.id] = owned - 1;
  const nextEnergy = Math.min(energyMax, energy + item.energyGain);
  return {
    ok: true,
    energy: nextEnergy,
    item,
    world: {
      ...world,
      inventory: nextInv,
      reputation: (world.reputation || 0) + (item.reputationGain || 1),
    },
  };
}

export function feedZooAnimal(
  animalId: string,
  world: WorldEconomyState,
): { ok: true; animal: ZooAnimalDef; world: WorldEconomyState; message: string } | { ok: false; error: string } {
  const animal = ZOO_ANIMALS.find((a) => a.id === animalId);
  if (!animal) return { ok: false, error: 'Satwa tidak ditemukan.' };
  if (animal.diet === 'karnivora' || animal.acceptedFeedId === 'none_keeper_only') {
    return {
      ok: false,
      error: `${animal.name} adalah ${animal.diet}. Demi keselamatan pengunjung & satwa, pakan karnivora hanya ditangani Zookeeper!`,
    };
  }
  const count = world.inventory?.[animal.acceptedFeedId] || 0;
  if (count <= 0) {
    const feedItem = SHOP_ITEMS.find((s) => s.id === animal.acceptedFeedId);
    return {
      ok: false,
      error: `Kamu butuh "${feedItem?.name || animal.acceptedFeedId}" di tas untuk memberi makan ${animal.name}.`,
    };
  }
  const nextInv = { ...(world.inventory || {}) };
  if (count <= 1) delete nextInv[animal.acceptedFeedId];
  else nextInv[animal.acceptedFeedId] = count - 1;
  return {
    ok: true,
    animal,
    message: `${animal.name} lahap menyantap pakan alaminya! (+6 Reputasi Konservasi)`,
    world: {
      ...world,
      inventory: nextInv,
      reputation: (world.reputation || 0) + 6,
      dailyStats: {
        ...world.dailyStats,
        animalsFed: (world.dailyStats?.animalsFed || 0) + 1,
      },
    },
  };
}

export interface RoadsideEncounter {
  id: string;
  title: string;
  text: string;
  moneyDelta: number;
  energyDelta: number;
  repDelta: number;
  giveItemId?: string;
}

export function generateRoadsideEncounter(vehicleId: VehicleId, rng: () => number = Math.random): RoadsideEncounter {
  const list: RoadsideEncounter[] = [
    {
      id: 'enc_turis',
      title: 'Turis Asing Bertanya Arah (Praktik Bahasa Inggris)',
      text: 'Seorang wisatawan asing di simpang Soekarno-Hatta bertanya rute menuju Kebun Binatang & Kampus Polinema. Kamu membantu menjelaskannya dengan ramah!',
      moneyDelta: 15000,
      energyDelta: -3,
      repDelta: 5,
    },
    {
      id: 'enc_umkm',
      title: 'Promo UMKM Mahasiswa di Jalan Raya',
      text: 'Alumni Adbis Polinema membuka gerobak camilan dan memberi tester gratis untukmu sebagai sesama mahasiswa.',
      moneyDelta: 0,
      energyDelta: 10,
      repDelta: 3,
      giveItemId: 'es_teh_jumbo',
    },
    {
      id: 'enc_kucing',
      title: 'Menolong Kucing Kampus Menyeberang',
      text: 'Kamu berhenti sejenak membantu seekor kucing kecil menyeberang jalan raya dengan aman. Pengendara lain tersenyum mengacungkan jempol.',
      moneyDelta: 0,
      energyDelta: -2,
      repDelta: 6,
    },
    {
      id: 'enc_kupon',
      title: 'Promotor Pasar Malam Membagikan Kupon',
      text: 'Tim promosi Pasar Malam Raya membagikan kupon wahana hemat di perempatan wisata!',
      moneyDelta: 0,
      energyDelta: 0,
      repDelta: 2,
      giveItemId: 'kupon_pasar',
    },
  ];
  if (vehicleId === 'car' || vehicleId === 'bus') {
    list.push({
      id: 'enc_carpool',
      title: 'Berbagi Tumpangan Teman Kampus',
      text: 'Teman satu jurusan ikut menumpang searah menuju area wisata dan mentraktir uang bensin ringan.',
      moneyDelta: 12000,
      energyDelta: -2,
      repDelta: 5,
    });
  }
  return list[Math.floor(rng() * list.length) % list.length];
}

export interface HeroAvatarPreset {
  id: 'male_varsity' | 'female_hoodie';
  gender: 'male' | 'female';
  style: string;
  hairColor: number;
  outfit: 'almamater' | 'varsity' | 'blazer' | 'casual';
  skin: number;
  bag: number;
  acc: string;
  glasses: boolean;
}

export const HERO_AVATAR_PRESETS: Record<'male' | 'female', HeroAvatarPreset> = {
  male: {
    id: 'male_varsity',
    gender: 'male',
    style: 'fade',
    hairColor: 0x181c24,
    outfit: 'varsity',
    skin: 0xe5af84,
    bag: 0x222834,
    acc: 'none',
    glasses: false,
  },
  female: {
    id: 'female_hoodie',
    gender: 'female',
    style: 'ponytail',
    hairColor: 0x3b241d,
    outfit: 'casual',
    skin: 0xf1c9a5,
    bag: 0x222834,
    acc: 'none',
    glasses: false,
  },
};

export function getHeroAvatarPreset(gender: 'male' | 'female'): HeroAvatarPreset {
  return gender === 'female' ? { ...HERO_AVATAR_PRESETS.female } : { ...HERO_AVATAR_PRESETS.male };
}

export interface RoadsideOutpost {
  id: string;
  name: string;
  subtitle: string;
  x: number;
  z: number;
  color: number;
  actionKind: 'tas' | 'shuttle' | 'bin' | 'wisata';
  regionId?: RegionId;
}

export const ROADSIDE_OUTPOSTS: RoadsideOutpost[] = [
  { id: 'outpost_suhat_barat', name: 'Warung Kopi Suhat Barat', subtitle: 'Jajanan & Es Teh', x: -118, z: 62, color: 0xf97316, actionKind: 'tas' },
  { id: 'outpost_suhat_timur', name: 'Kios UMKM Alumni Timur', subtitle: 'Snack & Pakan Zoo', x: 118, z: 62, color: 0x10b981, actionKind: 'tas' },
  { id: 'outpost_selatan', name: 'Rest Area Jl. Pesisir', subtitle: 'Halte & Minuman Segar', x: 11, z: 162, color: 0x0ea5e9, actionKind: 'wisata', regionId: 'pantai' },
  { id: 'outpost_utara', name: 'Pos Panorama Arjuno', subtitle: 'Istirahat Pendaki & Shuttle', x: -11, z: -138, color: 0x14b8a6, actionKind: 'wisata', regionId: 'pegunungan' },
];

export interface TrashBinSpot {
  id: string;
  label: string;
  x: number;
  z: number;
}

export const TRASH_BIN_SPOTS: TrashBinSpot[] = [
  { id: 'bin_plaza_barat', label: 'Tong Pilah Sampah Plaza Barat', x: -5.0, z: 19.1 },
  { id: 'bin_plaza_timur', label: 'Tong Pilah Sampah Plaza Timur', x: 8.2, z: 19.1 },
  { id: 'bin_danau', label: 'Tong Pilah Sampah Danau Cinta', x: 12.2, z: -51.4 },
  { id: 'bin_pantai', label: 'Tong Pilah Sampah Pantai Selatan', x: -14, z: 271 },
];

export function isInWadingWater(x: number, z: number): { inWater: boolean; depth: number; zone: 'none' | 'pantai' | 'danau' | 'kolam' } {
  // Pantai Tropis Selatan ocean edge (z >= 278 && |x| <= 75)
  if (z >= 278 && Math.abs(x) <= 75) {
    const depth = Math.min(1, (z - 278) / 14);
    return { inWater: true, depth, zone: 'pantai' };
  }
  // Danau Cinta shallow rim
  const lx = (x - 20) / 13.4;
  const lz = (z + 60) / 9.2;
  const lr = Math.hypot(lx, lz);
  if (lr < 1.0 && Math.abs(z + 60) > 1.2) {
    return { inWater: true, depth: Math.min(1, (1 - lr) * 1.4), zone: 'danau' };
  }
  return { inWater: false, depth: 0, zone: 'none' };
}


