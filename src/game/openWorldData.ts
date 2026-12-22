/**
 * Open-World Data, Regions, Tourism Activities, Transport Vehicles,
 * Economy/Inventory, Living NPC Schedules, Weather & Calendar Systems.
 */
import { defaultBusinessAcademyState, type BusinessAcademyState } from './businessAcademy.ts';
import { defaultBusinessVentureState, type BusinessVentureState } from './businessVenture.ts';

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

export const WORLD_SCALE_1_1 = 1.75;

export const VEHICLE_DEFS: Record<VehicleId, VehicleDef> = {
  walk: {
    id: 'walk',
    name: 'Jalan Kaki / Lari',
    icon: '🚶',
    speed: 5.2,
    sprintSpeed: 9.5,
    fareOrFuel: 0,
    indoorAllowed: true,
    rainProtected: false,
    surfaceSound: 'step',
    desc: 'Skala 1:1 nyata — bebas masuk ke semua ruangan & bangunan. Tahan Shift untuk berlari.',
  },
  bike: {
    id: 'bike',
    name: 'Sepeda Kampus',
    icon: '🚲',
    speed: 14.5,
    sprintSpeed: 19.0,
    fareOrFuel: 0,
    indoorAllowed: false,
    rainProtected: false,
    surfaceSound: 'bike',
    desc: 'Ramah lingkungan & gesit untuk mengelilingi Kampus Polinema 476m × 300m.',
  },
  scooter: {
    id: 'scooter',
    name: 'Sepeda Motor',
    icon: '🛵',
    speed: 24.0,
    sprintSpeed: 31.0,
    fareOrFuel: 2500,
    indoorAllowed: false,
    rainProtected: false,
    surfaceSound: 'scooter',
    desc: 'Lincah menyusuri Jl. Soekarno-Hatta 4-lajur ke Pasar Malam, Kebun Binatang & Mal.',
  },
  car: {
    id: 'car',
    name: 'Mobil Kampus',
    icon: '🚗',
    speed: 36.0,
    sprintSpeed: 46.0,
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
    speed: 28.0,
    sprintSpeed: 36.0,
    fareOrFuel: 5000,
    indoorAllowed: false,
    rainProtected: true,
    surfaceSound: 'bus',
    desc: 'Bus pariwisata 9,6m antar-destinasi wisata & halte kampus dengan tarif hemat Rp5.000.',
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
    radius: 242,
    bgmZone: 'campus',
    distanceLabel: 'Pusat Dunia (476m × 300m)',
    colorHex: 0x0e8f9c,
    linkedCourses: ['eng', 'sdm', 'man', 'eth', 'pri', 'mkt', 'lap', 'web', 'tax', 'evt', 'civ', 'rit'],
    description: 'Kampus Polinema skala nyata 1:1: AA–AW, Grapol, JTI Tower, Teknik Sipil, Mesin, Elektro, Kimia, Aula Pertamina, Poliklinik, Sekber UKM & Open Theater, Rusunawa, Graha Pustaka & Masjid An-Nur.',
  },
  {
    id: 'pasar_malam',
    name: 'Pasar Malam Raya Malang',
    shortName: 'Pasar Malam',
    icon: '🎡',
    x: -324,
    z: 289,
    radius: 98,
    bgmZone: 'pasar_malam',
    distanceLabel: '±394m Barat Daya',
    colorHex: 0xf97316,
    linkedCourses: ['mkt', 'rit', 'lap', 'tax'],
    description: 'Bianglala raksasa, Komidi Putar, Lempar Gelang, Pancing Hadiah, stan kuliner & simulasi laba UMKM malam.',
  },
  {
    id: 'zoo',
    name: 'Polinema Safari Zoo & Konservasi',
    shortName: 'Kebun Binatang',
    icon: '🦁',
    x: 324,
    z: 289,
    radius: 102,
    bgmZone: 'zoo',
    distanceLabel: '±394m Tenggara',
    colorHex: 0x16a34a,
    linkedCourses: ['eth', 'evt', 'pri', 'eng'],
    description: '5 zona satwa (Gajah, Jerapah, Singa, Panda, Flamingo), edukasi rantai makanan, pemberian pakan & konservasi.',
  },
  {
    id: 'museum',
    name: 'Museum Sejarah & Sains Malang',
    shortName: 'Museum Sains',
    icon: '🏺',
    x: -376,
    z: -268,
    radius: 88,
    bgmZone: 'museum',
    distanceLabel: '±462m Barat Laut',
    colorHex: 0x6366f1,
    linkedCourses: ['civ', 'web', 'eth', 'lap'],
    description: 'Galeri sejarah ekonomi Nusantara, arsip administrasi modern, pameran database & sains terapan yang dapat dimasuki.',
  },
  {
    id: 'mall_pasar',
    name: 'Mal Dinoyo, Bioskop & Pasar Tradisional',
    shortName: 'Mal & Pasar',
    icon: '🛍️',
    x: 376,
    z: -268,
    radius: 95,
    bgmZone: 'campus',
    distanceLabel: '±462m Timur Laut',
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
    z: 464,
    radius: 102,
    bgmZone: 'beach',
    distanceLabel: '±382m Selatan',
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
    z: -429,
    radius: 105,
    bgmZone: 'mountain',
    distanceLabel: '±429m Utara',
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
  // East-West Jl. Soekarno-Hatta Extended (4-lane 15.6m arterial)
  { x: 0, z: 94.2, w: 770, d: 15.6, label: 'Jl. Soekarno-Hatta Raya' },
  // North-South Main Arterial (Pegunungan <-> Gerbang Utara Polinema <-> Kampus <-> Pantai)
  { x: 0, z: 254, w: 15.6, d: 318, label: 'Tol Wisata Selatan (Ke Pantai)' },
  { x: 0, z: -299, w: 15.6, d: 168, label: 'Jalur Wisata Utara (Ke Pegunungan)' },
  // South East-West Wisata Arterial (Pasar Malam <-> Hub Selatan <-> Safari Zoo)
  { x: 0, z: 289, w: 634, d: 15.0, label: 'Boulevard Wisata Selatan' },
  // North East-West Budaya & Niaga Arterial (Museum <-> Hub Utara <-> Mal & Pasar)
  { x: 0, z: -236, w: 766, d: 15.0, label: 'Boulevard Sains & Niaga Utara' },
  // Western & Eastern Outer Connectors
  { x: -324, z: 191, w: 14.6, d: 196, label: 'Simpang Barat Pasar Malam' },
  { x: 324, z: 191, w: 14.6, d: 196, label: 'Simpang Timur Safari Zoo' },
  { x: -376, z: -71, w: 14.6, d: 332, label: 'Lingkar Barat Museum' },
  { x: 376, z: -71, w: 14.6, d: 332, label: 'Lingkar Timur Mal Dinoyo' },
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
    xOffset: -38.5,
    zOffset: -24.5,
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
    xOffset: 38.5,
    zOffset: -24.5,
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
    xOffset: -38.5,
    zOffset: 28,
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
    xOffset: 38.5,
    zOffset: 28,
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
    zOffset: 3.5,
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
  businessAcademy?: BusinessAcademyState;
  businessVenture?: BusinessVentureState;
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
    businessAcademy: defaultBusinessAcademyState(),
    businessVenture: defaultBusinessVentureState(),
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
  { id: 'outpost_suhat_barat', name: 'Warung Kopi Suhat Barat', subtitle: 'Jajanan & Es Teh', x: -206.5, z: 109, color: 0xf97316, actionKind: 'tas' },
  { id: 'outpost_suhat_timur', name: 'Kios UMKM Alumni Timur', subtitle: 'Snack & Pakan Zoo', x: 206.5, z: 109, color: 0x10b981, actionKind: 'tas' },
  { id: 'outpost_selatan', name: 'Rest Area Jl. Pesisir', subtitle: 'Halte & Minuman Segar', x: 19.25, z: 271, color: 0x0ea5e9, actionKind: 'wisata', regionId: 'pantai' },
  { id: 'outpost_utara', name: 'Pos Panorama Arjuno', subtitle: 'Istirahat Pendaki & Shuttle', x: -19.25, z: -254, color: 0x14b8a6, actionKind: 'wisata', regionId: 'pegunungan' },
];

export interface TrashBinSpot {
  id: string;
  label: string;
  x: number;
  z: number;
}

export const TRASH_BIN_SPOTS: TrashBinSpot[] = [
  { id: 'bin_plaza_barat', label: 'Tong Pilah Sampah Plaza Barat', x: -8.75, z: 33.4 },
  { id: 'bin_plaza_timur', label: 'Tong Pilah Sampah Plaza Timur', x: 14.35, z: 33.4 },
  { id: 'bin_danau', label: 'Tong Pilah Sampah Danau Cinta', x: 21.35, z: -90.0 },
  { id: 'bin_pantai', label: 'Tong Pilah Sampah Pantai Selatan', x: -24.5, z: 474.25 },
];

export interface RukoSpotDef {
  id: string;
  name: string;
  x: number;
  z: number;
  accentHex: number;
  wallHex: number;
  floors: 2 | 3;
}

export const OVERWORLD_RUKO_SPOTS: RukoSpotDef[] = [
  { id: 'ruko_w1', name: 'Ruko Fotokopi & Print Suhat', x: -276.5, z: 116.4, accentHex: 0x0e8f9c, wallHex: 0xf8fafc, floors: 2 },
  { id: 'ruko_w2', name: 'Kos Mahasiswa & Laundry Express', x: -250.25, z: 116.4, accentHex: 0xf97316, wallHex: 0xfef3c7, floors: 3 },
  { id: 'ruko_w3', name: 'Kafe Susu & Kedai Roti Suhat', x: -154.0, z: 116.4, accentHex: 0x2563eb, wallHex: 0xf1f5f9, floors: 2 },
  { id: 'ruko_w4', name: 'Minimarket & ATM Center Suhat', x: -127.75, z: 116.4, accentHex: 0xdc2626, wallHex: 0xffffff, floors: 2 },
  { id: 'ruko_e1', name: 'Apotek & Klinik Mahasiswa', x: 127.75, z: 116.4, accentHex: 0x16a34a, wallHex: 0xf0fdf4, floors: 2 },
  { id: 'ruko_e2', name: 'Warkop & Coworking Space 24J', x: 154.0, z: 116.4, accentHex: 0xea580c, wallHex: 0xfff7ed, floors: 3 },
  { id: 'ruko_e3', name: 'Kos Putri Graha Melati', x: 250.25, z: 116.4, accentHex: 0x9333ea, wallHex: 0xfaf5ff, floors: 3 },
  { id: 'ruko_e4', name: 'Toko Buku & ATK Polinema', x: 276.5, z: 116.4, accentHex: 0x0284c7, wallHex: 0xf0f9ff, floors: 2 },
];

export interface WorldBoundsDef {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export const WORLD_BOUNDS: WorldBoundsDef = {
  minX: -504,
  maxX: 504,
  minZ: -490,
  maxZ: 504,
};

export function clampToWorldBounds(x: number, z: number): { x: number; z: number; clamped: boolean } {
  const cx = Math.max(WORLD_BOUNDS.minX, Math.min(WORLD_BOUNDS.maxX, x));
  const cz = Math.max(WORLD_BOUNDS.minZ, Math.min(WORLD_BOUNDS.maxZ, z));
  return { x: cx, z: cz, clamped: cx !== x || cz !== z };
}

export interface NeighborhoodBlockDef {
  id: string;
  kind: 'kos_cluster' | 'sawah_teras' | 'taman_kota' | 'rest_plaza';
  name: string;
  x: number;
  z: number;
  w: number;
  d: number;
  accentHex: number;
}

export const NEIGHBORHOOD_BLOCKS: NeighborhoodBlockDef[] = [
  { id: 'nb_sumbersari_nw', kind: 'kos_cluster', name: 'Kampung Kos Sumbersari Barat', x: -301, z: -119, w: 77, d: 59.5, accentHex: 0x0e8f9c },
  { id: 'nb_blimbing_ne', kind: 'kos_cluster', name: 'Klaster Hunian Griya Polinema', x: 301, z: -119, w: 77, d: 59.5, accentHex: 0xf97316 },
  { id: 'nb_jatimulyo_sw', kind: 'kos_cluster', name: 'Permukiman Mahasiswa Jatimulyo', x: -196, z: 157.5, w: 77, d: 49, accentHex: 0x2563eb },
  { id: 'nb_tlogomas_se', kind: 'kos_cluster', name: 'Kawasan Kuliner & Kos Timur', x: 196, z: 157.5, w: 77, d: 49, accentHex: 0x10b981 },
  { id: 'nb_sawah_nw', kind: 'sawah_teras', name: 'Sawah Terasering Karangploso Barat', x: -206.5, z: -339.5, w: 94.5, d: 63, accentHex: 0x65a30d },
  { id: 'nb_sawah_ne', kind: 'sawah_teras', name: 'Lahan Agrowisata & Sawah Timur', x: 206.5, z: -339.5, w: 94.5, d: 63, accentHex: 0x84cc16 },
  { id: 'nb_taman_sw', kind: 'taman_kota', name: 'Taman Hutan Kota Sungai Brantas', x: -168, z: 374.5, w: 73.5, d: 56, accentHex: 0x16a34a },
  { id: 'nb_rest_se', kind: 'rest_plaza', name: 'Sentra Oleh-Oleh Malang Selatan', x: 168, z: 374.5, w: 73.5, d: 56, accentHex: 0x0ea5e9 },
];

export interface DestinationVisitorDef {
  id: string;
  regionId: RegionId;
  name: string;
  role: string;
  quote: string;
  gender: 'male' | 'female';
  shirt: number;
  pants: number;
  style: string;
  outfit: 'casual' | 'varsity' | 'almamater' | 'blazer';
  cx: number;
  cz: number;
  rx: number;
  rz: number;
  speed: number;
  phase: number;
}

export const DESTINATION_VISITORS: DestinationVisitorDef[] = [
  // Pasar Malam Raya (-324, 289)
  { id: 'vis_pm_1', regionId: 'pasar_malam', name: 'Dina (Pengunjung Pasar Malam)', role: 'Wisatawan Lokal', quote: 'Lampu bianglalanya cantik banget malam ini! Mau coba lempar gelang?', gender: 'female', shirt: 0xec4899, pants: 0x1e293b, style: 'ponytail', outfit: 'casual', cx: -334.5, cz: 296, rx: 15.75, rz: 10.5, speed: 0.34, phase: 0.2 },
  { id: 'vis_pm_2', regionId: 'pasar_malam', name: 'Bagas (Penikmat Kuliner)', role: 'Mahasiswa Malang', quote: 'Bakso Malang di stan barat kuahnya gurih banget, cocok pas hujan!', gender: 'male', shirt: 0xf97316, pants: 0x334155, style: 'fade', outfit: 'varsity', cx: -352, cz: 303, rx: 8.75, rz: 7, speed: 0.38, phase: 1.4 },
  { id: 'vis_pm_3', regionId: 'pasar_malam', name: 'Nia & Keluarga', role: 'Pengunjung Wahana', quote: 'Komidi putarnya seru! Jangan lupa tukarkan kupon wahana di kasir.', gender: 'female', shirt: 0xfbbf24, pants: 0x1e293b, style: 'hijab_orange', outfit: 'casual', cx: -306.5, cz: 278.5, rx: 10.5, rz: 12.25, speed: 0.30, phase: 2.8 },
  { id: 'vis_pm_4', regionId: 'pasar_malam', name: 'Fajar (Fotografer Malam)', role: 'Komunitas Foto', quote: 'Kalau sore ke malam, lampion di sekeliling plaza pasar malam ini menyala terang!', gender: 'male', shirt: 0x0e8f9c, pants: 0x0f172a, style: 'parted', outfit: 'casual', cx: -320.5, cz: 261, rx: 14, rz: 8.75, speed: 0.28, phase: 4.1 },

  // Polinema Safari Zoo (324, 289)
  { id: 'vis_zoo_1', regionId: 'zoo', name: 'Ibu Sari (Pengunjung Zoo)', role: 'Keluarga Wisata', quote: 'Anak-anak paling suka lihat jerapah dan flamingo di kolam tengah.', gender: 'female', shirt: 0x16a34a, pants: 0x1e293b, style: 'hijab_teal', outfit: 'casual', cx: 310, cz: 285.5, rx: 12.25, rz: 10.5, speed: 0.30, phase: 0.6 },
  { id: 'vis_zoo_2', regionId: 'zoo', name: 'Adi (Relawan Satwa)', role: 'Edukator Biologi', quote: 'Pastikan kasih pakan wortel ke herbivora saja ya, jangan lempar makanan ke kandang singa.', gender: 'male', shirt: 0x84cc16, pants: 0x334155, style: 'short', outfit: 'casual', cx: 341.5, cz: 292.5, rx: 10.5, rz: 14, speed: 0.32, phase: 2.1 },
  { id: 'vis_zoo_3', regionId: 'zoo', name: 'Tika (Mahasiswi Riset)', role: 'Pengamat Ekosistem', quote: 'Kuis ekologi Zoo bisa nambah reputasi sekaligus pengetahuan rantai makanan!', gender: 'female', shirt: 0x0ea5e9, pants: 0x1e293b, style: 'wavy', outfit: 'almamater', cx: 320.5, cz: 327.5, rx: 17.5, rz: 7, speed: 0.26, phase: 3.7 },
  { id: 'vis_zoo_4', regionId: 'zoo', name: 'Bimo (Pelajar SMA)', role: 'Peserta Studi Wisata', quote: 'Gajahnya besar banget dan panda-nya lucu lagi makan bambu!', gender: 'male', shirt: 0xf59e0b, pants: 0x1e293b, style: 'fade', outfit: 'casual', cx: 334.5, cz: 257.5, rx: 14, rz: 8.75, speed: 0.34, phase: 5.0 },

  // Museum Sejarah & Sains (-376, -268)
  { id: 'vis_mus_1', regionId: 'museum', name: 'Reno (Peneliti Arsip)', role: 'Pengunjung Museum', quote: 'Di dalam museum ada replika kapal Phinisi dan kuis sejarah ekonomi Nusantara!', gender: 'male', shirt: 0x6366f1, pants: 0x1e293b, style: 'parted', outfit: 'blazer', cx: -386.5, cz: -247, rx: 12.25, rz: 6.1, speed: 0.28, phase: 0.9 },
  { id: 'vis_mus_2', regionId: 'museum', name: 'Lestari (Mahasiswi Sejarah)', role: 'Peserta Kunjungan', quote: 'Pilar depan museum ini megah banget, masuk ke dalam untuk tes wawasanmu!', gender: 'female', shirt: 0x4f46e5, pants: 0x334155, style: 'bun', outfit: 'almamater', cx: -362, cz: -249, rx: 10.5, rz: 7, speed: 0.31, phase: 2.5 },
  { id: 'vis_mus_3', regionId: 'museum', name: 'Pak Anton (Dosen Tamu)', role: 'Akademisi', quote: 'Museum ini menghubungkan sejarah administrasi niaga dengan sistem informasi modern.', gender: 'male', shirt: 0x1e293b, pants: 0x0f172a, style: 'short', outfit: 'blazer', cx: -376, cz: -240, rx: 15.75, rz: 5.25, speed: 0.24, phase: 4.4 },

  // Mal Dinoyo & Pasar Tradisional (376, -268)
  { id: 'vis_mal_1', regionId: 'mall_pasar', name: 'Siska (Pembeli Mal)', role: 'Pengunjung Mal Dinoyo', quote: 'Di dalam Mal ada Bioskop Vokasi untuk memulihkan mood setelah ujian!', gender: 'female', shirt: 0xec4899, pants: 0x1e293b, style: 'ponytail', outfit: 'casual', cx: 385, cz: -249, rx: 10.5, rz: 7, speed: 0.34, phase: 0.4 },
  { id: 'vis_mal_2', regionId: 'mall_pasar', name: 'Pak Budi (Pembeli Pasar)', role: 'Warga Dinoyo', quote: 'Belanja di Pasar Tradisional butuh keahlian hitung diskon dan tawar-menawar tunai.', gender: 'male', shirt: 0xf59e0b, pants: 0x334155, style: 'short', outfit: 'casual', cx: 352, cz: -263, rx: 7, rz: 12.25, speed: 0.29, phase: 1.9 },
  { id: 'vis_mal_3', regionId: 'mall_pasar', name: 'Maya (Penggemar Film)', role: 'Mahasiswi Vokasi', quote: 'Suvenir khas Malang di Mal cocok banget buat hadiah teman mabar!', gender: 'female', shirt: 0x38bdf8, pants: 0x1e293b, style: 'wavy', outfit: 'casual', cx: 365.5, cz: -245, rx: 12.25, rz: 7, speed: 0.33, phase: 3.3 },
  { id: 'vis_mal_4', regionId: 'mall_pasar', name: 'Hendra (Kurir Niaga)', role: 'Mitra Pengantaran', quote: 'Dari sini gampang kirim stok barang lewat Boulevard Utara ke kampus atau museum.', gender: 'male', shirt: 0x10b981, pants: 0x1e293b, style: 'fade', outfit: 'casual', cx: 395.5, cz: -254, rx: 8.75, rz: 10.5, speed: 0.35, phase: 4.8 },

  // Pantai Tropis Selatan (0, 464)
  { id: 'vis_pnt_1', regionId: 'pantai', name: 'Alex (Foreign Tourist)', role: 'International Visitor', quote: 'Malang southern coast is gorgeous! Could you recommend fresh coconut at the beach cafe?', gender: 'male', shirt: 0x0ea5e9, pants: 0xfef3c7, style: 'parted', outfit: 'casual', cx: -14, cz: 479.5, rx: 14, rz: 7, speed: 0.30, phase: 0.8 },
  { id: 'vis_pnt_2', regionId: 'pantai', name: 'Rara (Relawan Bersih Pantai)', role: 'Komunitas Hijau', quote: 'Ayo pilah sampah plastik pesisir di pos barat agar laut selatan tetap jernih!', gender: 'female', shirt: 0x10b981, pants: 0x334155, style: 'hijab_teal', outfit: 'casual', cx: -31.5, cz: 471, rx: 10.5, rz: 8.75, speed: 0.32, phase: 2.2 },
  { id: 'vis_pnt_3', regionId: 'pantai', name: 'Sophie (Travel Blogger)', role: 'Tourism Guest', quote: 'Walking along the wooden pier toward the lighthouse gives an amazing ocean breeze!', gender: 'female', shirt: 0xf97316, pants: 0xfef3c7, style: 'wavy', outfit: 'casual', cx: 21, cz: 474.5, rx: 15.75, rz: 7, speed: 0.28, phase: 3.9 },
  { id: 'vis_pnt_4', regionId: 'pantai', name: 'Damar (Peselancar Lokal)', role: 'Penjaga Pantai', quote: 'Ombak selatan bisa dipakai berenang sampai garis pelampung kuning, tetap hati-hati ya!', gender: 'male', shirt: 0x0284c7, pants: 0x0f172a, style: 'fade', outfit: 'casual', cx: 45.5, cz: 481.5, rx: 12.25, rz: 8.75, speed: 0.35, phase: 5.1 },

  // Pegunungan Arjuno (0, -429)
  { id: 'vis_gng_1', regionId: 'pegunungan', name: 'Yoga (Pendaki Arjuno)', role: 'Komunitas Alam', quote: 'Menara pandang di barat punya pemandangan hutan pinus tertinggi di peta!', gender: 'male', shirt: 0x0f766e, pants: 0x334155, style: 'short', outfit: 'casual', cx: -14, cz: -432.5, rx: 10.5, rz: 10.5, speed: 0.30, phase: 0.5 },
  { id: 'vis_gng_2', regionId: 'pegunungan', name: 'Nadia W. (Panitia Outbound)', role: 'Event Organizer', quote: 'Wahana coaster di timur sekarang punya tanjakan bukit curam yang memacu adrenalin!', gender: 'female', shirt: 0xfbbf24, pants: 0x1e293b, style: 'ponytail', outfit: 'varsity', cx: 14, cz: -418.5, rx: 8.75, rz: 8.75, speed: 0.33, phase: 2.4 },
  { id: 'vis_gng_3', regionId: 'pegunungan', name: 'Kevin (Peserta Kemah)', role: 'Mahasiswa Polinema', quote: 'Paling enak minum wedang ronde hangat sambil lihat kabut pinus di puncak utara.', gender: 'male', shirt: 0xd97706, pants: 0x1e293b, style: 'fade', outfit: 'casual', cx: 3.5, cz: -401, rx: 12.25, rz: 7, speed: 0.27, phase: 4.0 },
];

export interface CoasterSample {
  x: number;
  y: number;
  z: number;
  pitch: number;
  yaw: number;
  bank: number;
  slopeDy: number;
}

/**
 * Sample true 3D undulating roller-coaster track at Pegunungan Arjuno (center around x=24.5, z=-443).
 * Features genuine 1:1 theme-park hills (y = 3.4m .. 14.3m), swooping drops, and banked turns.
 */
export function sampleCoasterTrack3D(tRaw: number): CoasterSample {
  const t = ((tRaw % 1) + 1) % 1;
  const cx = 24.5;
  const cz = -443;
  const posAt = (u: number) => {
    const a = u * Math.PI * 2;
    const x = cx + Math.cos(a) * 27.1 + Math.sin(a * 2) * 4.9;
    const z = cz + Math.sin(a) * 23.6;
    const hill1 = Math.max(0, Math.sin(a + 0.35)) * 8.6;
    const hill2 = Math.max(0, Math.sin(a * 2 - 0.8)) * 3.2;
    const y = 3.4 + hill1 + hill2;
    return { x, y, z };
  };
  const p = posAt(t);
  const eps = 0.004;
  const pNext = posAt(t + eps);
  const dx = pNext.x - p.x;
  const dy = pNext.y - p.y;
  const dz = pNext.z - p.z;
  const horiz = Math.max(0.001, Math.hypot(dx, dz));
  const yaw = Math.atan2(dx, dz);
  const pitch = -Math.atan2(dy, horiz);
  const pPrev = posAt(t - eps);
  const yawPrev = Math.atan2(p.x - pPrev.x, p.z - pPrev.z);
  const dYaw = Math.atan2(Math.sin(yaw - yawPrev), Math.cos(yaw - yawPrev));
  const bank = Math.max(-0.34, Math.min(0.34, -dYaw * 4.5));
  return { x: p.x, y: p.y, z: p.z, pitch, yaw, bank, slopeDy: dy / horiz };
}

export function computeTerrainHeightAt(x: number, z: number): number {
  // Raised Campus Plaza slab (1:1 scale)
  if (Math.abs(x) <= 22.0 && z >= 11.2 && z <= 62.3) {
    return 0.10;
  }

  // Sungai Brantas (continuous across entire world |x| <= 516, z around 203) & Jembatan Batu (|x| <= 10.85)
  if (z >= 190.4 && z <= 215.6 && Math.abs(x) <= 516) {
    if (Math.abs(x) <= 10.85) {
      const t = Math.abs(z - 203) / 12.6;
      return t >= 1 ? 0 : 1.08 * (0.5 + 0.5 * Math.cos(t * Math.PI));
    }
    if (z >= 196.0 && z <= 210.0 && Math.abs(x) >= 11.9) {
      const edge = Math.min(1, Math.abs(z - 203) < 3.85 ? 1 : (7.0 - Math.abs(z - 203)) / 3.15);
      return -0.90 * Math.max(0, edge);
    }
    // Natural sloping embankment rim outside channel
    const bankDist = Math.abs(z - 203) - 7.0;
    if (bankDist > 0 && bankDist < 5.6 && Math.abs(x) > 13.1) {
      return 0.38 * (1 - bankDist / 5.6);
    }
  }

  // Pantai Tropis Selatan stepped dune berm -> beach slope -> deeper swimming seabed
  if (z >= 410) {
    const ax = Math.abs(x);
    const sideTaper = ax <= 101.5 ? 1 : (ax >= 129.5 ? 0 : (1 - (ax - 101.5) / 28));
    if (z <= 441) {
      const up = (z - 410) / 31;
      return 0.48 * up * sideTaper;
    }
    if (z <= 486.5) {
      const dn = (z - 441) / 45.5;
      return 0.48 * (1 - dn) * sideTaper;
    }
    return Math.max(-1.60, -(z - 486.5) * 0.048);
  }

  // Pegunungan Arjuno Utara stepped foothills & undulating wings (keep central road corridor |x|<=14.8 smooth & drivable)
  if (z <= -371) {
    const northRatio = Math.min(1, (-371 - z) / 119);
    if (Math.abs(x) <= 14.8) {
      return 0.58 * northRatio;
    }
    const wing = Math.min(1, (Math.abs(x) - 14.8) / 63);
    const wave = 0.48 * Math.sin(x * 0.046) * Math.cos(z * 0.052);
    return 0.58 * northRatio + wing * northRatio * 4.3 + Math.max(0, wave) * northRatio;
  }

  // Gentle perimeter foothills along far East/West world edges (keeps highways flat)
  if (Math.abs(x) > 451 && Math.abs(z - 94.2) > 17.5 && Math.abs(z + 236) > 17.5 && Math.abs(z - 203) > 17.5) {
    const edgeRatio = Math.min(1, (Math.abs(x) - 451) / 53);
    return edgeRatio * (2.1 + 0.7 * Math.sin(z * 0.052));
  }

  return 0;
}

export function isInWadingWater(x: number, z: number): { inWater: boolean; depth: number; zone: 'none' | 'pantai' | 'danau' | 'kolam' } {
  // Pantai Tropis Selatan ocean edge (wider bay |x| <= 245)
  if (z >= 486.5 && Math.abs(x) <= 245) {
    const depth = Math.min(1, (z - 486.5) / 19);
    return { inWater: true, depth, zone: 'pantai' };
  }
  // Sungai Brantas continuous channel across full world width (avoiding bridge span |x| <= 11.9)
  if (z >= 196.3 && z <= 209.7 && Math.abs(x) > 11.9 && Math.abs(x) <= 511) {
    const centerDist = Math.abs(z - 203) / 6.65;
    return { inWater: true, depth: Math.max(0.18, (1 - centerDist) * 0.85), zone: 'kolam' };
  }
  // Danau Cinta shallow rim
  const lx = (x - 35) / 23.45;
  const lz = (z + 105) / 16.1;
  const lr = Math.hypot(lx, lz);
  if (lr < 1.0 && Math.abs(z + 105) > 2.1) {
    return { inWater: true, depth: Math.min(1, (1 - lr) * 1.4), zone: 'danau' };
  }
  return { inWater: false, depth: 0, zone: 'none' };
}

export type PolinemaQuarterId =
  | 'pusat_niaga'
  | 'rekayasa_barat'
  | 'rekayasa_timur'
  | 'komunitas_hunian';

export interface PolinemaQuarterDef {
  id: PolinemaQuarterId;
  name: string;
  subtitle: string;
  accentHex: number;
  pavingHex: number;
}

export const POLINEMA_CAMPUS_QUARTERS: PolinemaQuarterDef[] = [
  { id: 'pusat_niaga', name: 'Poros Utama & Administrasi Niaga', subtitle: 'Gedung AA, Blok AB–AF, Grapol, Pustaka & Pusat Info', accentHex: 0x0e8f9c, pavingHex: 0xe6e0d2 },
  { id: 'rekayasa_barat', name: 'Sayap Barat: JTI, Sipil & Mesin', subtitle: 'Gedung JTI Tower, Teknik Sipil, Bengkel Mesin & Sekber UKM', accentHex: 0x2563eb, pavingHex: 0xdbeafe },
  { id: 'rekayasa_timur', name: 'Sayap Timur: Elektro, Kimia & Pertamina', subtitle: 'Gedung Teknik Elektro, Teknik Kimia, Arsip & Aula Pertamina', accentHex: 0xf59e0b, pavingHex: 0xfef3c7 },
  { id: 'komunitas_hunian', name: 'Poros Utara: Rusunawa, Lapangan & Gerbang Utara', subtitle: 'Asrama Rusunawa, Lapangan Upacara, Danau Cinta & Gerbang Utara', accentHex: 0x10b981, pavingHex: 0xd1fae5 },
];

export type EngineeringLabId = 'it_jti' | 'ts_sipil' | 'tm_mesin' | 'te_elektro' | 'tk_kimia';

export interface PolinemaFacilityDef {
  id: string;
  code: string;
  name: string;
  shortName: string;
  quarterId: PolinemaQuarterId;
  x: number;
  z: number;
  hw: number;
  hd: number;
  h: number;
  portalX: number;
  portalZ: number;
  interiorId: string;
  accentHex: number;
  wallHex: number;
  roofHex: number;
  engineeringLabId?: EngineeringLabId;
  functionSummary: string;
}

export const POLINEMA_FACILITY_BUILDINGS: PolinemaFacilityDef[] = [
  {
    id: 'aw_pusatinfo',
    code: 'AW',
    name: 'Pusat Informasi & Pos Terpadu Polinema (AW)',
    shortName: 'Pusat Info AW',
    quarterId: 'pusat_niaga',
    x: -27.1,
    z: 56.9,
    hw: 5.4,
    hd: 4.4,
    h: 5.6,
    portalX: -27.1,
    portalZ: 49.9,
    interiorId: 'pusatinfo_int',
    accentHex: 0x0284c7,
    wallHex: 0xf8fafc,
    roofHex: 0x0f3b4c,
    functionSummary: 'Meja layanan mahasiswa baru, peta kampus interaktif & informasi jadwal shuttle Polinema.',
  },
  {
    id: 'ar_poliklinik',
    code: 'AR',
    name: 'Poliklinik Kesehatan Polinema (AR)',
    shortName: 'Poliklinik AR',
    quarterId: 'pusat_niaga',
    x: 119,
    z: 67.4,
    hw: 11.4,
    hd: 8.4,
    h: 9.1,
    portalX: 105.4,
    portalZ: 67.4,
    interiorId: 'poliklinik_int',
    accentHex: 0xef4444,
    wallHex: 0xffffff,
    roofHex: 0xdc2626,
    functionSummary: 'Klinik kampus 24 jam dengan pemeriksaan medis, istirahat pulih energi 100%, & kotak P3K.',
  },
  {
    id: 'at_percetakan',
    code: 'AT',
    name: 'Percetakan & Penerbitan Polinema (AT)',
    shortName: 'Percetakan AT',
    quarterId: 'pusat_niaga',
    x: 73.5,
    z: -84,
    hw: 10.85,
    hd: 8.4,
    h: 9.45,
    portalX: 73.5,
    portalZ: -72.6,
    interiorId: 'percetakan_int',
    accentHex: 0x0e8f9c,
    wallHex: 0xf1f5f9,
    roofHex: 0x1e293b,
    functionSummary: 'Pusat cetak modul, jilid laporan akhir, plotter arsitektur & percetakan offset kampus.',
  },
  {
    id: 'au_arsip',
    code: 'AU',
    name: 'Gedung Arsip & Dokumentasi (AU)',
    shortName: 'Gedung Arsip AU',
    quarterId: 'rekayasa_timur',
    x: 112,
    z: -84,
    hw: 11.2,
    hd: 8.4,
    h: 10.15,
    portalX: 112,
    portalZ: -72.1,
    interiorId: 'arsip_int',
    accentHex: 0x7c3aed,
    wallHex: 0xf5f3ff,
    roofHex: 0x312e81,
    functionSummary: 'Ruang arsip akademik, verifikasi transkrip riwayat kuliah & rak dokumen resmi Polinema.',
  },
  {
    id: 'jti_tower',
    code: 'JTI',
    name: 'Gedung JTI Tower — Teknologi Informasi',
    shortName: 'JTI Tower',
    quarterId: 'rekayasa_barat',
    x: -171.5,
    z: -77,
    hw: 16.6,
    hd: 11.4,
    h: 25.4,
    portalX: -150.85,
    portalZ: -77,
    interiorId: 'jti_int',
    accentHex: 0x2563eb,
    wallHex: 0xe2e8f0,
    roofHex: 0x1e3a8a,
    engineeringLabId: 'it_jti',
    functionSummary: 'Menara Jurusan Teknologi Informasi: ruang server, lab coding, & simulator Big-O/throughput.',
  },
  {
    id: 'ts_sipil',
    code: 'TS',
    name: 'Gedung Teknik Sipil & Uji Struktur',
    shortName: 'Teknik Sipil',
    quarterId: 'rekayasa_barat',
    x: -171.5,
    z: -147,
    hw: 16.6,
    hd: 11.4,
    h: 17.15,
    portalX: -150.85,
    portalZ: -147,
    interiorId: 'sipil_int',
    accentHex: 0xd97706,
    wallHex: 0xfef3c7,
    roofHex: 0x92400e,
    engineeringLabId: 'ts_sipil',
    functionSummary: 'Studio gambar struktur jembatan rangka, lab beton & simulator lentur balok Teknik Sipil.',
  },
  {
    id: 'tm_mesin',
    code: 'TM',
    name: 'Gedung & Bengkel Teknik Mesin',
    shortName: 'Teknik Mesin',
    quarterId: 'rekayasa_barat',
    x: -171.5,
    z: 38.5,
    hw: 17.5,
    hd: 12.25,
    h: 16.1,
    portalX: -149.8,
    portalZ: 38.5,
    interiorId: 'mesin_int',
    accentHex: 0x475569,
    wallHex: 0xe2e8f0,
    roofHex: 0x0f172a,
    engineeringLabId: 'tm_mesin',
    functionSummary: 'Workshop CNC, gantry crane, mesin dyno & simulator rasio roda gigi dan torsi Teknik Mesin.',
  },
  {
    id: 'as_sekber',
    code: 'AS/AV',
    name: 'Sekber UKM (AS) & Open Theater (AV)',
    shortName: 'Sekber UKM AS',
    quarterId: 'rekayasa_barat',
    x: -112,
    z: -98,
    hw: 14.35,
    hd: 9.6,
    h: 10.85,
    portalX: -112,
    portalZ: -84.9,
    interiorId: 'sekber_int',
    accentHex: 0xec4899,
    wallHex: 0xfdf2f8,
    roofHex: 0x831843,
    functionSummary: 'Markas UKM olahraga, musik, robotika & Open Theater seni mahasiswa Polinema.',
  },
  {
    id: 'te_elektro',
    code: 'AG–AN',
    name: 'Gedung Teknik Elektro & Otomasi (AG–AK, AN)',
    shortName: 'Teknik Elektro',
    quarterId: 'rekayasa_timur',
    x: 171.5,
    z: -77,
    hw: 16.6,
    hd: 11.4,
    h: 18.55,
    portalX: 150.85,
    portalZ: -77,
    interiorId: 'elektro_int',
    accentHex: 0xeab308,
    wallHex: 0xf8fafc,
    roofHex: 0x1e293b,
    engineeringLabId: 'te_elektro',
    functionSummary: 'Laboratorium osiloskop, panel surya atap, robotika kontrol & simulator daya listrik.',
  },
  {
    id: 'tk_kimia',
    code: 'AO–AQ',
    name: 'Gedung Teknik Kimia & Bioproses (AO–AQ)',
    shortName: 'Teknik Kimia',
    quarterId: 'rekayasa_timur',
    x: 171.5,
    z: -147,
    hw: 16.6,
    hd: 11.4,
    h: 17.85,
    portalX: 150.85,
    portalZ: -147,
    interiorId: 'kimia_int',
    accentHex: 0x14b8a6,
    wallHex: 0xf0fdfa,
    roofHex: 0x115e59,
    engineeringLabId: 'tk_kimia',
    functionSummary: 'Silo reaktor bersih, lemari asam titrasi & simulator pH/molaritas Teknik Kimia.',
  },
  {
    id: 'am_pertamina',
    code: 'AM',
    name: 'Aula Pertamina Polinema (AM)',
    shortName: 'Aula Pertamina',
    quarterId: 'rekayasa_timur',
    x: 171.5,
    z: 31.5,
    hw: 18.4,
    hd: 14.0,
    h: 18.9,
    portalX: 149.1,
    portalZ: 31.5,
    interiorId: 'pertamina_int',
    accentHex: 0xdc2626,
    wallHex: 0xf8fafc,
    roofHex: 0x0f172a,
    functionSummary: 'Auditorium lengkung berkapasitas besar untuk wisuda, kuliah tamu, seminar & konser kampus.',
  },
  {
    id: 'rusunawa',
    code: 'RSN',
    name: 'Asrama Mahasiswa Rusunawa Polinema',
    shortName: 'Rusunawa',
    quarterId: 'komunitas_hunian',
    x: 49,
    z: -175,
    hw: 20.1,
    hd: 11.4,
    h: 19.6,
    portalX: 49,
    portalZ: -160.1,
    interiorId: 'rusunawa_int',
    accentHex: 0xf97316,
    wallHex: 0xfff7ed,
    roofHex: 0xc2410c,
    functionSummary: 'Asrama mahasiswa 4 lantai: kamar tingkat, dapur bersama, ruang belajar & istirahat penuh.',
  },
];

export interface EnterableBuildingDef {
  id: string;
  interiorId: string;
  name: string;
  zone: 'kampus' | 'suhat_ruko' | 'permukiman' | 'wisata';
  functionTag: string;
}

export const ENTERABLE_BUILDING_CATALOG: EnterableBuildingDef[] = [
  // Core original campus buildings
  { id: 'aa', interiorId: 'aa_int', name: 'Gedung Pusat AA', zone: 'kampus', functionTag: 'Rektorat & Administrasi' },
  { id: 'grapol', interiorId: 'grapol_int', name: 'Graha Polinema', zone: 'kampus', functionTag: 'Aula Besar & Wisuda' },
  { id: 'perpus', interiorId: 'perpus_int', name: 'Graha Pustaka', zone: 'kampus', functionTag: 'Perpustakaan & Riset' },
  { id: 'kantin', interiorId: 'kantin_int', name: 'Kantin & Kopma', zone: 'kampus', functionTag: 'Kuliner & Koperasi' },
  { id: 'masjid', interiorId: 'masjid_int', name: 'Masjid An-Nur', zone: 'kampus', functionTag: 'Ibadah & Ketenangan' },
  { id: 'bizhub', interiorId: 'bizhub_int', name: 'BIZHUB Inkubator', zone: 'kampus', functionTag: 'Start-Up & Pitching' },
  { id: 'gedung_bisnis', interiorId: 'bisnis_int', name: 'Gedung Bisnis & Akademi Wirausaha Polinema', zone: 'kampus', functionTag: '6 Tahap · 25 Modul Bisnis & Workbench' },
  { id: 'sc', interiorId: 'sc_int', name: 'Student Center', zone: 'kampus', functionTag: 'HIMA & Bimbingan' },
  { id: 'dosen', interiorId: 'dosen_int', name: 'Ruang Dosen', zone: 'kampus', functionTag: 'Konsultasi Akademik' },
  { id: 'toilet', interiorId: 'toilet_int', name: 'Toilet Umum Kampus', zone: 'kampus', functionTag: 'Sanitasi & Segar' },
  { id: 'futsal', interiorId: 'futsal_int', name: 'Sport Center Futsal', zone: 'kampus', functionTag: 'Olahraga Indoor' },
  { id: 'kos', interiorId: 'kos_int', name: 'Kamar Kos Mahasiswa', zone: 'kampus', functionTag: 'Hunian & Tidur' },
  // 12 Expanded Polinema facilities
  ...POLINEMA_FACILITY_BUILDINGS.map((b) => ({
    id: b.id,
    interiorId: b.interiorId,
    name: b.name,
    zone: 'kampus' as const,
    functionTag: b.shortName,
  })),
  // All 8 Ruko Suhat
  { id: 'ruko_w1', interiorId: 'ruko_fotokopi_int', name: 'Ruko Fotokopi & Print Suhat', zone: 'suhat_ruko', functionTag: 'Cetak & Jilid Kilat' },
  { id: 'ruko_w2', interiorId: 'ruko_kos_int', name: 'Kos Mahasiswa & Laundry Express', zone: 'suhat_ruko', functionTag: 'Laundry & Istirahat' },
  { id: 'ruko_w3', interiorId: 'ruko_kafe_int', name: 'Kafe Susu & Kedai Roti Suhat', zone: 'suhat_ruko', functionTag: 'Kafe Susu & Roti' },
  { id: 'ruko_w4', interiorId: 'ruko_minimarket_int', name: 'Minimarket & ATM Center Suhat', zone: 'suhat_ruko', functionTag: 'Belanja & ATM' },
  { id: 'ruko_e1', interiorId: 'ruko_apotek_int', name: 'Apotek & Klinik Mahasiswa', zone: 'suhat_ruko', functionTag: 'Vitamin & Medis' },
  { id: 'ruko_e2', interiorId: 'ruko_warkop_int', name: 'Warkop & Coworking Space 24J', zone: 'suhat_ruko', functionTag: 'Coworking & Kopi' },
  { id: 'ruko_e3', interiorId: 'ruko_kosputri_int', name: 'Kos Putri Graha Melati', zone: 'suhat_ruko', functionTag: 'Hunian Putri & Ruang Tamu' },
  { id: 'ruko_e4', interiorId: 'ruko_tokobuku_int', name: 'Toko Buku & ATK Polinema', zone: 'suhat_ruko', functionTag: 'Buku & Alat Tulis' },
  // Neighborhood & Tourism buildings
  { id: 'balai_kos', interiorId: 'balai_kos_int', name: 'Balai Warga & Lounge Kampung Kos', zone: 'permukiman', functionTag: 'Balai Warga & Laundry' },
  { id: 'museum', interiorId: 'museum_int', name: 'Museum Sejarah & Sains Malang', zone: 'wisata', functionTag: 'Galeri Sejarah' },
  { id: 'mall', interiorId: 'mall_int', name: 'Mal Dinoyo & Bioskop Vokasi', zone: 'wisata', functionTag: 'Mal & Bioskop' },
  { id: 'zoo_center', interiorId: 'zoo_center_int', name: 'Pusat Konservasi & Klinik Satwa Zoo', zone: 'wisata', functionTag: 'Klinik & Riset Satwa' },
  { id: 'ranger_arjuno', interiorId: 'ranger_arjuno_int', name: 'Pondok Ranger & Pos Pendakian Arjuno', zone: 'wisata', functionTag: 'Pos Alam & Wedang' },
  { id: 'galeri_selatan', interiorId: 'galeri_selatan_int', name: 'Sentra Oleh-Oleh Malang Selatan', zone: 'wisata', functionTag: 'Galeri UMKM Pesisir' },
];

export interface CampusNpcScheduleDef {
  id: string;
  name: string;
  role: string;
  quote: string;
  quarterId: PolinemaQuarterId;
  gender: 'male' | 'female';
  shirt: number;
  pants: number;
  style: string;
  outfit: 'almamater' | 'varsity' | 'blazer' | 'casual';
  cx: number;
  cz: number;
  rx: number;
  rz: number;
  speed: number;
  phase: number;
}

export const CAMPUS_NPC_SCHEDULES: CampusNpcScheduleDef[] = [
  { id: 'pnpc_jti_1', name: 'Raka Pratama (JTI)', role: 'Mahasiswa Teknik Informatika', quote: 'Lagi nguji throughput API di Lab JTI Tower — mampir ke dalam buat simulasi server!', quarterId: 'rekayasa_barat', gender: 'male', shirt: 0x2563eb, pants: 0x0f172a, style: 'fade', outfit: 'almamater', cx: -143.5, cz: -77, rx: 7, rz: 17.5, speed: 0.34, phase: 0.2 },
  { id: 'pnpc_jti_2', name: 'Nadine S. (JTI)', role: 'Asisten Lab Basis Data', quote: 'Gedung JTI Tower punya 7 lantai kaca. Di dalam ada rak server & kuis algoritma.', quarterId: 'rekayasa_barat', gender: 'female', shirt: 0x1d4ed8, pants: 0x1e293b, style: 'ponytail', outfit: 'casual', cx: -147, cz: -52.5, rx: 5.25, rz: 14, speed: 0.30, phase: 1.5 },
  { id: 'pnpc_jti_3', name: 'Pak Arif (Dosen JTI)', role: 'Dosen Rekayasa Perangkat Lunak', quote: 'Kompleksitas algoritma O(n log n) jauh lebih hemat waktu saat data membesar.', quarterId: 'rekayasa_barat', gender: 'male', shirt: 0x1e3a8a, pants: 0x0f172a, style: 'parted', outfit: 'blazer', cx: -150.5, cz: -98, rx: 5.25, rz: 8.75, speed: 0.25, phase: 2.9 },
  { id: 'pnpc_sipil_1', name: 'Bima (Teknik Sipil)', role: 'Asisten Uji Struktur', quote: 'Lihat taman jembatan rangka di depan Sipil! Di dalam ada simulator momen lentur balok.', quarterId: 'rekayasa_barat', gender: 'male', shirt: 0xd97706, pants: 0x334155, style: 'short', outfit: 'varsity', cx: -143.5, cz: -147, rx: 7, rz: 14, speed: 0.32, phase: 0.8 },
  { id: 'pnpc_sipil_2', name: 'Laras (Teknik Sipil)', role: 'Mahasiswi Konstruksi Jalan & Jembatan', quote: 'Mutu beton K-300 wajib diuji slump dan kuat tekannya sebelum pengecoran!', quarterId: 'rekayasa_barat', gender: 'female', shirt: 0xf59e0b, pants: 0x1e293b, style: 'hijab_orange', outfit: 'almamater', cx: -133, cz: -126, rx: 10.5, rz: 10.5, speed: 0.29, phase: 3.4 },
  { id: 'pnpc_mesin_1', name: 'Teguh (Teknik Mesin)', role: 'Teknisi Bengkel CNC', quote: 'Gantry crane di halaman Bengkel Mesin siap angkat blok mesin. Ayo masuk lihat dyno!', quarterId: 'rekayasa_barat', gender: 'male', shirt: 0x475569, pants: 0x0f172a, style: 'fade', outfit: 'casual', cx: -143.5, cz: 38.5, rx: 7, rz: 15.75, speed: 0.33, phase: 1.1 },
  { id: 'pnpc_mesin_2', name: 'Dewi (Teknik Mesin)', role: 'Tim Mobil Hemat Energi', quote: 'Rasio gigi reduksi menentukan besar torsi awal saat menanjak.', quarterId: 'rekayasa_barat', gender: 'female', shirt: 0x334155, pants: 0x1e293b, style: 'bun', outfit: 'varsity', cx: -140, cz: 17.5, rx: 8.75, rz: 10.5, speed: 0.31, phase: 4.1 },
  { id: 'pnpc_sekber_1', name: 'Aldi (Ketua BEM)', role: 'Pengurus Sekber UKM AS', quote: 'Sekber AS dan Open Theater AV ramai tiap sore dengan latihan band dan teater!', quarterId: 'rekayasa_barat', gender: 'male', shirt: 0xec4899, pants: 0x1e293b, style: 'fade', outfit: 'varsity', cx: -112, cz: -75.25, rx: 12.25, rz: 7, speed: 0.35, phase: 0.6 },
  { id: 'pnpc_sekber_2', name: 'Cinta (UKM Seni)', role: 'Komunitas Tari & Musik', quote: 'Masuk ke Sekber AS untuk melihat ruang latihan band, studio foto & lemari piala.', quarterId: 'rekayasa_barat', gender: 'female', shirt: 0xdb2777, pants: 0x0f172a, style: 'wavy', outfit: 'casual', cx: -91, cz: -91, rx: 8.75, rz: 8.75, speed: 0.30, phase: 2.3 },
  { id: 'pnpc_elektro_1', name: 'Fikri (Teknik Elektro)', role: 'Anggota Tim Robotika', quote: 'Menara antena Elektro dan panel surya aktif menyuplai daya bersih kampus timur!', quarterId: 'rekayasa_timur', gender: 'male', shirt: 0xeab308, pants: 0x0f172a, style: 'parted', outfit: 'almamater', cx: 143.5, cz: -77, rx: 7, rz: 15.75, speed: 0.33, phase: 0.4 },
  { id: 'pnpc_elektro_2', name: 'Mira (Teknik Elektro)', role: 'Asisten Lab Elektronika Daya', quote: 'Di dalam Gedung AG–AN ada meja osiloskop dan simulasi Hukum Ohm & energi surya.', quarterId: 'rekayasa_timur', gender: 'female', shirt: 0xca8a04, pants: 0x1e293b, style: 'hijab_teal', outfit: 'almamater', cx: 143.5, cz: -52.5, rx: 7, rz: 12.25, speed: 0.28, phase: 3.1 },
  { id: 'pnpc_kimia_1', name: 'Surya (Teknik Kimia)', role: 'Peneliti Bioproses', quote: 'Silo distilasi di Gedung Kimia AO–AQ membantu praktikum neraca massa & pH reaksi.', quarterId: 'rekayasa_timur', gender: 'male', shirt: 0x14b8a6, pants: 0x1e293b, style: 'short', outfit: 'almamater', cx: 143.5, cz: -147, rx: 7, rz: 14, speed: 0.31, phase: 1.9 },
  { id: 'pnpc_kimia_2', name: 'Ayu (Teknik Kimia)', role: 'Asisten Lab Titrasi', quote: 'Selalu pakai jas lab dan cek pH larutan di lemari asam dalam Gedung Kimia!', quarterId: 'rekayasa_timur', gender: 'female', shirt: 0x0d9488, pants: 0x0f172a, style: 'ponytail', outfit: 'casual', cx: 129.5, cz: -126, rx: 10.5, rz: 10.5, speed: 0.27, phase: 4.7 },
  { id: 'pnpc_pertamina_1', name: 'Hana (MC Kampus)', role: 'Panitia Seminar Aula Pertamina', quote: 'Aula Pertamina AM atapnya melengkung ikonik! Masuk ke dalam untuk ikut kuliah umum.', quarterId: 'rekayasa_timur', gender: 'female', shirt: 0xdc2626, pants: 0x1e293b, style: 'bun', outfit: 'blazer', cx: 141.75, cz: 31.5, rx: 7, rz: 15.75, speed: 0.30, phase: 2.0 },
  { id: 'pnpc_pertamina_2', name: 'Yoga R. (Event Crew)', role: 'Logistik Auditorium AM', quote: 'Parkir timur dekat Aula Pertamina juga ada jalur ke Poliklinik AR dan Suhat.', quarterId: 'rekayasa_timur', gender: 'male', shirt: 0xb91c1c, pants: 0x0f172a, style: 'fade', outfit: 'varsity', cx: 138.25, cz: 10.5, rx: 7, rz: 10.5, speed: 0.34, phase: 5.2 },
  { id: 'pnpc_poliklinik', name: 'dr. Rina (Poliklinik AR)', role: 'Dokter Kampus Polinema', quote: 'Energi atau mood menipis? Masuk ke Poliklinik AR untuk pemeriksaan gratis & vitamin!', quarterId: 'pusat_niaga', gender: 'female', shirt: 0xffffff, pants: 0x0ea5e9, style: 'hijab_teal', outfit: 'blazer', cx: 101.5, cz: 63, rx: 7, rz: 7, speed: 0.25, phase: 0.9 },
  { id: 'pnpc_cetak', name: 'Mas Agung (Percetakan AT)', role: 'Operator Cetak & Jilid', quote: 'Laporan praktikum atau skripsi butuh jilid cepat? Masuk ke Percetakan AT sebelah timur Danau.', quarterId: 'pusat_niaga', gender: 'male', shirt: 0x0e8f9c, pants: 0x1e293b, style: 'short', outfit: 'casual', cx: 73.5, cz: -66.5, rx: 8.75, rz: 7, speed: 0.28, phase: 3.6 },
  { id: 'pnpc_arsip', name: 'Bu Lestari (Arsip AU)', role: 'Arsiparis Akademik', quote: 'Semua dokumen akreditasi dan ijazah tersimpan rapi di ruang arsip tahan lembap AU.', quarterId: 'rekayasa_timur', gender: 'female', shirt: 0x7c3aed, pants: 0x1e293b, style: 'bun', outfit: 'blazer', cx: 112, cz: -66.5, rx: 7, rz: 7, speed: 0.24, phase: 1.4 },
  { id: 'pnpc_info', name: 'Kak Tari (Pusat Info AW)', role: 'Duta Kampus Polinema', quote: 'Selamat datang di Polinema! Masuk ke Pos AW untuk peta gedung, jadwal shuttle & panduan.', quarterId: 'pusat_niaga', gender: 'female', shirt: 0x0284c7, pants: 0x0f172a, style: 'ponytail', outfit: 'almamater', cx: -27.1, cz: 45.5, rx: 6.1, rz: 5.25, speed: 0.28, phase: 2.2 },
  { id: 'pnpc_rusun_1', name: 'Farhan (Penghuni Rusunawa)', role: 'Mahasiswa Bidikmisi', quote: 'Rusunawa utara paling nyaman! Dekat Lapangan Upacara, Danau Cinta & Gerbang Utara.', quarterId: 'komunitas_hunian', gender: 'male', shirt: 0xf97316, pants: 0x1e293b, style: 'fade', outfit: 'casual', cx: 49, cz: -154, rx: 12.25, rz: 7, speed: 0.32, phase: 0.7 },
  { id: 'pnpc_rusun_2', name: 'Putri A. (Rusunawa)', role: 'Koordinator Lantai 2', quote: 'Di dalam Rusunawa ada ruang belajar bersama, kasur nyaman & pantry mahasiswa.', quarterId: 'komunitas_hunian', gender: 'female', shirt: 0xea580c, pants: 0x334155, style: 'hijab_orange', outfit: 'casual', cx: 24.5, cz: -164.5, rx: 10.5, rz: 8.75, speed: 0.29, phase: 4.5 },
  { id: 'pnpc_upacara', name: 'Damar (Resimen Mahasiswa)', role: 'Petugas Lapangan Upacara', quote: 'Lapangan Upacara Utara punya lintasan parkour dan akses langsung ke Gerbang Utara.', quarterId: 'komunitas_hunian', gender: 'male', shirt: 0x10b981, pants: 0x0f172a, style: 'short', outfit: 'varsity', cx: -49, cz: -154, rx: 15.75, rz: 8.75, speed: 0.35, phase: 1.8 },
  { id: 'pnpc_spine_1', name: 'Nadia K. (Adbis)', role: 'Mahasiswa Administrasi Bisnis', quote: 'Taman topiary dan bangku pergola gaya kampus modern bikin betah diskusi kelompok di luar.', quarterId: 'pusat_niaga', gender: 'female', shirt: 0x0e8f9c, pants: 0x1e293b, style: 'wavy', outfit: 'almamater', cx: 10.5, cz: -66.5, rx: 8.75, rz: 15.75, speed: 0.30, phase: 2.6 },
  { id: 'pnpc_spine_2', name: 'Galih (Akuntansi)', role: 'Mahasiswa D4 Keuangan', quote: 'Semua gedung di Polinema sekarang punya interior fungsional yang bisa dimasuki langsung!', quarterId: 'komunitas_hunian', gender: 'male', shirt: 0x2563eb, pants: 0x1e293b, style: 'parted', outfit: 'almamater', cx: -10.5, cz: -133, rx: 8.75, rz: 17.5, speed: 0.31, phase: 3.9 },
];

export interface TwoPointPropCluster {
  id: string;
  kind: 'hedge' | 'topiary' | 'flowerbed' | 'pergola' | 'vending' | 'ukm_booth' | 'picnic';
  x: number;
  z: number;
  rotY?: number;
  len?: number;
}

export const TWO_POINT_PROP_CLUSTERS: TwoPointPropCluster[] = [
  // Boxwood hedge alleys along North Spine & Quarter courtyard lawns (clear of paved boulevards & portals)
  { id: 'tp_h1', kind: 'hedge', x: -11.9, z: -52.5, rotY: 0, len: 15.75 },
  { id: 'tp_h2', kind: 'hedge', x: 11.9, z: -52.5, rotY: 0, len: 15.75 },
  { id: 'tp_h3', kind: 'hedge', x: -11.9, z: -122.5, rotY: 0, len: 21 },
  { id: 'tp_h4', kind: 'hedge', x: 11.9, z: -122.5, rotY: 0, len: 21 },
  { id: 'tp_h5', kind: 'hedge', x: -128.6, z: -57.75, rotY: 0, len: 14 },
  { id: 'tp_h6', kind: 'hedge', x: 128.6, z: -57.75, rotY: 0, len: 14 },
  { id: 'tp_h7', kind: 'hedge', x: -128.6, z: -127.75, rotY: 0, len: 14 },
  { id: 'tp_h8', kind: 'hedge', x: 128.6, z: -127.75, rotY: 0, len: 14 },
  { id: 'tp_h9', kind: 'hedge', x: -128.6, z: -96.25, rotY: 0, len: 14 },
  { id: 'tp_h10', kind: 'hedge', x: 128.6, z: -96.25, rotY: 0, len: 14 },
  { id: 'tp_h11', kind: 'hedge', x: -128.6, z: 17.5, rotY: 0, len: 14 },
  { id: 'tp_h12', kind: 'hedge', x: 128.6, z: 14, rotY: 0, len: 14 },
  // Sculpted Two-Point style topiaries framing pathways & courtyards
  { id: 'tp_t1', kind: 'topiary', x: -14, z: -28 },
  { id: 'tp_t2', kind: 'topiary', x: 14, z: -28 },
  { id: 'tp_t3', kind: 'topiary', x: -14, z: -203 },
  { id: 'tp_t4', kind: 'topiary', x: 14, z: -203 },
  { id: 'tp_t5', kind: 'topiary', x: -147, z: -63 },
  { id: 'tp_t6', kind: 'topiary', x: -147, z: -91 },
  { id: 'tp_t7', kind: 'topiary', x: 147, z: -63 },
  { id: 'tp_t8', kind: 'topiary', x: 147, z: -91 },
  { id: 'tp_t9', kind: 'topiary', x: -147, z: -133 },
  { id: 'tp_t10', kind: 'topiary', x: 147, z: -133 },
  { id: 'tp_t11', kind: 'topiary', x: 31.5, z: -157.5 },
  { id: 'tp_t12', kind: 'topiary', x: -21, z: -157.5 },
  { id: 'tp_t13', kind: 'topiary', x: -147, z: 24.5 },
  { id: 'tp_t14', kind: 'topiary', x: 147, z: 17.5 },
  { id: 'tp_t15', kind: 'topiary', x: -140.9, z: 105.35 },
  { id: 'tp_t16', kind: 'topiary', x: 140.9, z: 105.35 },
  // Flower beds
  { id: 'tp_f1', kind: 'flowerbed', x: -21, z: -67.4 },
  { id: 'tp_f2', kind: 'flowerbed', x: 21, z: -67.4 },
  { id: 'tp_f3', kind: 'flowerbed', x: -87.5, z: -65.6 },
  { id: 'tp_f4', kind: 'flowerbed', x: 87.5, z: -38.5 },
  { id: 'tp_f5', kind: 'flowerbed', x: -126, z: 14 },
  { id: 'tp_f6', kind: 'flowerbed', x: 126, z: 7 },
  { id: 'tp_f7', kind: 'flowerbed', x: -126, z: -112 },
  { id: 'tp_f8', kind: 'flowerbed', x: 126, z: -112 },
  { id: 'tp_f9', kind: 'flowerbed', x: 73.5, z: -161 },
  { id: 'tp_f10', kind: 'flowerbed', x: -79.6, z: -159.25 },
  // Wooden Pergola Study Lounges (positioned off roads & portal sightlines)
  { id: 'tp_p1', kind: 'pergola', x: -24.5, z: -98.9, rotY: 0 },
  { id: 'tp_p2', kind: 'pergola', x: -80.5, z: -56, rotY: Math.PI / 2 },
  { id: 'tp_p3', kind: 'pergola', x: 91, z: -24.5, rotY: Math.PI / 2 },
  { id: 'tp_p4', kind: 'pergola', x: 17.5, z: -163.6, rotY: 0 },
  { id: 'tp_p5', kind: 'pergola', x: -122.5, z: -35, rotY: Math.PI / 2 },
  { id: 'tp_p6', kind: 'pergola', x: 122.5, z: -35, rotY: Math.PI / 2 },
  // Picnic table sets
  { id: 'tp_pic1', kind: 'picnic', x: -24.5, z: -112 },
  { id: 'tp_pic2', kind: 'picnic', x: 91, z: -49 },
  { id: 'tp_pic3', kind: 'picnic', x: -126, z: -21 },
  { id: 'tp_pic4', kind: 'picnic', x: 126, z: -21 },
  { id: 'tp_pic5', kind: 'picnic', x: -24.5, z: -155.75 },
  { id: 'tp_pic6', kind: 'picnic', x: 71.75, z: -154.9 },
  { id: 'tp_pic7', kind: 'picnic', x: -196, z: -77 },
  { id: 'tp_pic8', kind: 'picnic', x: 196, z: -77 },
  // Campus Vending Machines
  { id: 'tp_v1', kind: 'vending', x: -149.6, z: -59.5, rotY: Math.PI / 2 },
  { id: 'tp_v2', kind: 'vending', x: 149.6, z: -59.5, rotY: -Math.PI / 2 },
  { id: 'tp_v3', kind: 'vending', x: 28.9, z: -157.5, rotY: 0 },
  { id: 'tp_v4', kind: 'vending', x: -96.25, z: -85.75, rotY: 0 },
  { id: 'tp_v5', kind: 'vending', x: -140.9, z: 109.55, rotY: Math.PI },
  { id: 'tp_v6', kind: 'vending', x: 140.9, z: 109.55, rotY: Math.PI },
  // Student UKM Pop-Up Booths (clear of Boulevard Lintang Tengah z=-77 & Sekber footprint)
  { id: 'tp_ukm1', kind: 'ukm_booth', x: -98, z: -67.4, rotY: Math.PI },
  { id: 'tp_ukm2', kind: 'ukm_booth', x: -122.5, z: -67.4, rotY: Math.PI },
  { id: 'tp_ukm3', kind: 'ukm_booth', x: -14.9, z: -67.4, rotY: Math.PI / 2 },
  { id: 'tp_ukm4', kind: 'ukm_booth', x: 14.9, z: -67.4, rotY: -Math.PI / 2 },
];

export interface CourseInteriorTheme {
  id: string;
  title: string;
  accentHex: number;
  wallHex: number;
  propKind:
    | 'podium_globe'
    | 'hr_board'
    | 'mandarin_scroll'
    | 'court_gavel'
    | 'mirror_stage'
    | 'brand_display'
    | 'ledger_kiosk'
    | 'server_rack'
    | 'tax_counter'
    | 'event_truss'
    | 'garuda_pillar'
    | 'retail_gondola';
  tagline: string;
}

export const COURSE_INTERIOR_THEMES: Record<string, CourseInteriorTheme> = {
  eng: {
    id: 'eng',
    title: 'Global Business Comm Studio',
    accentHex: 0x0ea5e9,
    wallHex: 0xeff6ff,
    propKind: 'podium_globe',
    tagline: 'Meja diplomasi ekspor, globe internasional & proyektor negosiasi.',
  },
  sdm: {
    id: 'sdm',
    title: 'HRD & Payroll Assessment Room',
    accentHex: 0x0284c7,
    wallHex: 0xf0f9ff,
    propKind: 'hr_board',
    tagline: 'Papan matriks KPI karyawan, ruang interview & rekap slip lembur.',
  },
  man: {
    id: 'man',
    title: 'Mandarin Business Pavilion',
    accentHex: 0xdc2626,
    wallHex: 0xfef2f2,
    propKind: 'mandarin_scroll',
    tagline: 'Gulungan kaligrafi bisnis niaga, lentera merah & papan kurs RMB.',
  },
  eth: {
    id: 'eth',
    title: 'Moot Court & Hukum Bisnis',
    accentHex: 0x7c3aed,
    wallHex: 0xf5f3ff,
    propKind: 'court_gavel',
    tagline: 'Podium hakim, palu sidang kontrak Pasal 1320 & arsip akta legal.',
  },
  pri: {
    id: 'pri',
    title: 'Executive Grooming & Soft-Skill Studio',
    accentHex: 0xec4899,
    wallHex: 0xfdf2f8,
    propKind: 'mirror_stage',
    tagline: 'Cermin presentasi, podium ekspresi & matriks prioritas Kuadran II.',
  },
  mkt: {
    id: 'mkt',
    title: 'Creative Marketing & Branding Agency',
    accentHex: 0xf59e0b,
    wallHex: 0xfffbeb,
    propKind: 'brand_display',
    tagline: 'Rak display kemasan produk 4P, layar funnel iklan & meja kampanye.',
  },
  lap: {
    id: 'lap',
    title: 'Audit & Financial Reporting Lab',
    accentHex: 0x16a34a,
    wallHex: 0xf0fdf4,
    propKind: 'ledger_kiosk',
    tagline: 'Meja neraca dua kolom, terminal kasir audit & grafik titik impas BEP.',
  },
  web: {
    id: 'web',
    title: 'Web Database & Server Studio',
    accentHex: 0x2563eb,
    wallHex: 0xeef2ff,
    propKind: 'server_rack',
    tagline: 'Rak server LED berkedip, skema ERD relasi PK-FK & terminal SQL.',
  },
  tax: {
    id: 'tax',
    title: 'Klinik Pajak & Simulasi e-Faktur',
    accentHex: 0xd97706,
    wallHex: 0xfefce8,
    propKind: 'tax_counter',
    tagline: 'Loket layanan SPT, kalkulator PMK 131/2024 (11/12) & brankas arsip.',
  },
  evt: {
    id: 'evt',
    title: 'MICE & Event Command Center',
    accentHex: 0x06b6d4,
    wallHex: 0xecfeff,
    propKind: 'event_truss',
    tagline: 'Miniatur panggung truss lampu sorot, mixer audio & papan rundown.',
  },
  civ: {
    id: 'civ',
    title: 'Ruang Tata Kelola & Kebijakan Publik',
    accentHex: 0x0f766e,
    wallHex: 0xf0fdfa,
    propKind: 'garuda_pillar',
    tagline: 'Pilar transparansi publik, tiang bendera merah-putih & loket TKDN.',
  },
  rit: {
    id: 'rit',
    title: 'Smart Retail & Mini-Market Lab',
    accentHex: 0xe11d48,
    wallHex: 0xfff1f2,
    propKind: 'retail_gondola',
    tagline: 'Rak gondola FEFO bertingkat, mesin kasir POS barcode & planogram.',
  },
};

export interface RoadsideVignetteDef {
  id: string;
  name: string;
  kind: 'halte' | 'gazebo' | 'grove' | 'signpost';
  x: number;
  z: number;
  rotY: number;
  signText: string;
  fact: string;
}

export const ROADSIDE_VIGNETTES: RoadsideVignetteDef[] = [
  { id: 'vig_suhat_w', name: 'Halte Suhat Barat', kind: 'halte', x: -254, z: 119, rotY: 0, signText: 'SUHAT BARAT · 190m KE PASAR MALAM', fact: 'Koridor kuliner mahasiswa Suhat yang ramai setiap sore.' },
  { id: 'vig_suhat_e', name: 'Taman Suhat Timur', kind: 'gazebo', x: 254, z: 119, rotY: Math.PI, signText: 'SUHAT TIMUR · KE SAFARI ZOO', fact: 'Titik temu komunitas mahasiswa & tempat neduh pengendara.' },
  { id: 'vig_sel_1', name: 'Gardu Brantas Selatan', kind: 'signpost', x: -30, z: 252, rotY: Math.PI / 2, signText: 'SUNGAI BRANTAS ↑ 49m · PANTAI ↓ 210m', fact: 'Penanda jalur strategis lintas Jembatan Brantas.' },
  { id: 'vig_sel_2', name: 'Pos Pesepeda Pantai', kind: 'halte', x: 30, z: 341, rotY: -Math.PI / 2, signText: 'PANTAI SELATAN 123m ↓', fact: 'Persinggahan pesepeda menuju pesisir selatan Malang.' },
  { id: 'vig_bou_s_w', name: 'Rimbun Trembesi Barat', kind: 'grove', x: -166, z: 315, rotY: 0.4, signText: 'JALUR HIJAU BOULEVARD SELATAN', fact: 'Peneduh alami sepanjang jalan wisata selatan.' },
  { id: 'vig_bou_s_e', name: 'Rimbun Trembesi Timur', kind: 'grove', x: 166, z: 315, rotY: -0.4, signText: 'KORIDOR MENUJU ZOO 158m →', fact: 'Rindang pepohonan trembesi di jalur selatan timur.' },
  { id: 'vig_utara_1', name: 'Gerbang Agrowisata Arjuno', kind: 'gazebo', x: -30, z: -284, rotY: Math.PI / 2, signText: 'PUNCAK ARJUNO ↑ 145m', fact: 'Udara mulai sejuk menanjak ke kawasan hutan pinus.' },
  { id: 'vig_bou_n_w', name: 'Gazebo Sawah Karangploso', kind: 'gazebo', x: -201, z: -264, rotY: 0, signText: '← MUSEUM SAINS 175m', fact: 'Tempat istirahat petani & mahasiswa riset agribisnis.' },
  { id: 'vig_bou_n_e', name: 'Taman Singo Niaga', kind: 'grove', x: 201, z: -264, rotY: Math.PI, signText: 'MAL DINOYO & PASAR 175m →', fact: 'Taman penghubung koridor kampus dan sentra ritel Dinoyo.' },
  { id: 'vig_lingkar_w', name: 'Rest Area Lingkar Barat', kind: 'halte', x: -406, z: -74, rotY: Math.PI / 2, signText: 'LINGKAR BARAT · MUSEUM ↔ SUHAT', fact: 'Jalur alternatif bebas macet sisi barat kota Malang.' },
  { id: 'vig_lingkar_e', name: 'Rest Area Lingkar Timur', kind: 'halte', x: 406, z: -74, rotY: -Math.PI / 2, signText: 'LINGKAR TIMUR · MAL ↔ SUHAT', fact: 'Persinggahan kurir niaga dari Pasar Dinoyo menuju kampus.' },
  { id: 'vig_simpang_e', name: 'Halte Simpang Safari Zoo', kind: 'signpost', x: 354, z: 161, rotY: -Math.PI / 2, signText: 'POLINEMA SAFARI ZOO ↓ 128m', fact: 'Gerbang jalur wisata konservasi satwa Polinema.' },
];

export interface RukoKioskOption {
  label: string;
  cost: number;
  energyGain: number;
  moodGain: number;
  repGain: number;
  msg: string;
}

export interface RukoKioskOffer {
  id: string;
  title: string;
  speaker: string;
  prompt: string;
  options: RukoKioskOption[];
}

export const RUKO_KIOSK_OFFERS: Record<string, RukoKioskOffer> = {
  ruko_kiosk_ruko_w1: {
    id: 'ruko_kiosk_ruko_w1',
    title: 'Kopi Suhat 24 Jam · Mas Dion',
    speaker: 'Barista Suhat',
    prompt: 'Selamat datang di Kopi Suhat! Mau pesan racikan kopi apa untuk menemani tugas kuliahmu?',
    options: [
      { label: '☕ Kopi Susu Gula Aren (Rp12.000 · +25 Energi, +8 Mood)', cost: 12000, energyGain: 25, moodGain: 8, repGain: 1, msg: 'Kopi Susu Gula Aren dinikmati hangat! Energi +25, Mood +8.' },
      { label: '🧊 Cold Brew Double Shot (Rp18.000 · +38 Energi, +10 Mood)', cost: 18000, energyGain: 38, moodGain: 10, repGain: 2, msg: 'Fokus langsung naik dengan Cold Brew Suhat! Energi +38, Mood +10.' },
      { label: '💬 Diskusi Tren Bisnis Kopi Vokasi (Gratis · +2 Reputasi)', cost: 0, energyGain: 0, moodGain: 5, repGain: 2, msg: 'Obrolan HPP & margin kedai kopi bersama Mas Dion menambah +2 Reputasi!' },
    ],
  },
  ruko_kiosk_ruko_w2: {
    id: 'ruko_kiosk_ruko_w2',
    title: 'Print & Fotokopi Express · Mbak Yuni',
    speaker: 'Pengelola Percetakan',
    prompt: 'Butuh cetak laporan praktikum, jilid mika, atau cek format dokumen bisnis?',
    options: [
      { label: '🖨️ Cetak & Jilid Laporan Rapi (Rp6.000 · +12 Energi/Siap, +4 Rep)', cost: 6000, energyGain: 6, moodGain: 8, repGain: 4, msg: 'Laporan terjilid mika rapi tanpa antre! +4 Reputasi Akademik.' },
      { label: '📄 Laminasi Kartu & Arsip SPJ (Rp4.000 · +2 Reputasi)', cost: 4000, energyGain: 2, moodGain: 5, repGain: 2, msg: 'Berkas arsip terlaminasi aman anti-air hujan Malang!' },
      { label: '💡 Tips Layout Dokumen Bisnis (Gratis · +3 Mood)', cost: 0, energyGain: 0, moodGain: 3, repGain: 1, msg: 'Mbak Yuni berbagi tips margin halaman & font standar surat resmi.' },
    ],
  },
  ruko_kiosk_ruko_w3: {
    id: 'ruko_kiosk_ruko_w3',
    title: 'Warung Bakso Malang · Cak Karman',
    speaker: 'Cak Karman',
    prompt: 'Kuah panas Bakso Malang baru matang! Pilih porsi favoritmu:',
    options: [
      { label: '🍜 Bakso Urat + Siomay Komplit (Rp15.000 · +38 Energi, +12 Mood)', cost: 15000, energyGain: 38, moodGain: 12, repGain: 1, msg: 'Bakso Malang komplit bikin kenyang maksimal! Energi +38, Mood +12.' },
      { label: '🥣 Porsi Hemat Bakso Halus (Rp10.000 · +24 Energi, +7 Mood)', cost: 10000, energyGain: 24, moodGain: 7, repGain: 1, msg: 'Kuah hangat pas buat isi tenaga kuliah sore! Energi +24.' },
      { label: '🧮 Audit Catatan Kas Harian Warung (Gratis · +3 Reputasi)', cost: 0, energyGain: 0, moodGain: 4, repGain: 3, msg: 'Kamu membantu Cak Karman merapikan buku kas harian UMKM! +3 Reputasi.' },
    ],
  },
  ruko_kiosk_ruko_w4: {
    id: 'ruko_kiosk_ruko_w4',
    title: 'Toko Buku & ATK Vokasi · Pak Rahman',
    speaker: 'Pak Rahman',
    prompt: 'Cari buku catatan audit, kalkulator pajak, atau perlengkapan presentasi?',
    options: [
      { label: '📒 Beli Paket ATK & Map Proyek (Rp10.000 · +12 Mood, +3 Rep)', cost: 10000, energyGain: 4, moodGain: 12, repGain: 3, msg: 'Map & alat tulis lengkap siap untuk sidang kasus! +3 Reputasi.' },
      { label: '📘 Buku Saku Rumus Akuntansi (Rp16.000 · +15 Mood, +5 Rep)', cost: 16000, energyGain: 0, moodGain: 15, repGain: 5, msg: 'Catatan cepat rasio keuangan & jurnal penyesuaian siap dibaca!' },
      { label: '🗂️ Cek Inventaris Rak FEFO ATK (Gratis · +2 Reputasi)', cost: 0, energyGain: 0, moodGain: 5, repGain: 2, msg: 'Penataan label stok rak di Toko ATK makin rapi! +2 Reputasi.' },
    ],
  },
  ruko_kiosk_ruko_e1: {
    id: 'ruko_kiosk_ruko_e1',
    title: 'Klinik & Apotek Kampus Timur · Apt. Sinta',
    speaker: 'Apoteker Sinta',
    prompt: 'Jaga kebugaran mahasiswa saat cuaca Malang berubah! Pilih layanan kesehatan:',
    options: [
      { label: '💊 Paket Vitamin & Elektrolit (Rp14.000 · +32 Energi, +10 Mood)', cost: 14000, energyGain: 32, moodGain: 10, repGain: 2, msg: 'Stamina pulih segar berkat vitamin & elektrolit! Energi +32.' },
      { label: '🩹 Kotak P3K Mini Lapangan (Rp9.000 · +15 Energi, +6 Mood)', cost: 9000, energyGain: 15, moodGain: 6, repGain: 2, msg: 'Perlengkapan P3K siap menemani perjalanan wisata ke pantai/gunung!' },
      { label: '🩺 Cek Tekanan Darah Gratis (Gratis · +5 Energi, +4 Mood)', cost: 0, energyGain: 5, moodGain: 4, repGain: 1, msg: 'Tekanan darahmu 118/78 mmHg — kondisi prima untuk praktikum!' },
    ],
  },
  ruko_kiosk_ruko_e2: {
    id: 'ruko_kiosk_ruko_e2',
    title: 'Boba & Es Krim Suhat · Kak Bella',
    speaker: 'Kak Bella',
    prompt: 'Siang panas di Suhat? Segarkan mood dengan minuman manis kekinian!',
    options: [
      { label: '🧋 Brown Sugar Boba Milk (Rp13.000 · +20 Energi, +18 Mood)', cost: 13000, energyGain: 20, moodGain: 18, repGain: 1, msg: 'Manis boba dingin bikin stres tugas langsung cair! Mood +18.' },
      { label: '🍦 Matcha Gelato Cone (Rp11.000 · +14 Energi, +16 Mood)', cost: 11000, energyGain: 14, moodGain: 16, repGain: 1, msg: 'Matcha dingin nikmat di Jalan Suhat! Mood +16.' },
      { label: '📱 Beri Masukan Promo Social Media (Gratis · +3 Reputasi)', cost: 0, energyGain: 0, moodGain: 5, repGain: 3, msg: 'Ide konten TikTok & bundel mahasiswa darimu diapresiasi! +3 Reputasi.' },
    ],
  },
  ruko_kiosk_ruko_e3: {
    id: 'ruko_kiosk_ruko_e3',
    title: 'Laundry Kilat Mahasiswa · Ibu Rina',
    speaker: 'Ibu Rina',
    prompt: 'Almamater biru dongker & jas kuliah perlu disiapkan rapi untuk acara besok?',
    options: [
      { label: '🧺 Laundry Kilat Setrika Uap (Rp9.000 · +18 Mood, +3 Reputasi)', cost: 9000, energyGain: 6, moodGain: 18, repGain: 3, msg: 'Jas almamater wangi & rapi siap tampil presentasi! +3 Reputasi.' },
      { label: '🧴 Pewangi Pakaian Saku (Rp5.000 · +10 Mood)', cost: 5000, energyGain: 0, moodGain: 10, repGain: 1, msg: 'Penampilan tetap segar sepanjang hari di kampus! Mood +10.' },
      { label: '📋 Bantu Cek Nota Pelanggan (Gratis · +2 Reputasi)', cost: 0, energyGain: 0, moodGain: 4, repGain: 2, msg: 'Ketelitian administrasi nota laundrymu dipuji Ibu Rina! +2 Reputasi.' },
    ],
  },
  ruko_kiosk_ruko_e4: {
    id: 'ruko_kiosk_ruko_e4',
    title: 'Galeri Batik & Kado Malang · Mas Arif',
    speaker: 'Mas Arif',
    prompt: 'Cari suvenir khas Malangan atau kenang-kenangan untuk teman & dosen?',
    options: [
      { label: '🧣 Syal Batik Malangan (Rp22.000 · +20 Mood, +6 Reputasi)', cost: 22000, energyGain: 0, moodGain: 20, repGain: 6, msg: 'Batik Malangan elegan menambah wibawa & +6 Reputasi!' },
      { label: '🎁 Gantungan Topeng Malangan (Rp12.000 · +12 Mood, +3 Rep)', cost: 12000, energyGain: 0, moodGain: 12, repGain: 3, msg: 'Suvenir Topeng Malangan lucu terpasang di tas kuliahmu!' },
      { label: '🖼️ Pelajari Kurasi Produk UMKM (Gratis · +2 Reputasi)', cost: 0, energyGain: 0, moodGain: 6, repGain: 2, msg: 'Wawasan pengemasan & ekspor kerajinan lokal bertambah! +2 Reputasi.' },
    ],
  },
};






