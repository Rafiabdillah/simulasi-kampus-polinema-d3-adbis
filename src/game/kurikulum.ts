/**
 * Data kurikulum D3 Administrasi Bisnis Polinema (Semester 1 s.d. 6).
 *
 * Catatan verifikasi:
 * - Semester 3 memakai tepat 12 mata kuliah (24 SKS) yang sudah ada di game.
 * - Entri Semester 1, 2, 4, 5 (PKL), dan 6 (Laporan Akhir) disusun dari
 *   struktur umum D3 Administrasi Bisnis (sumber sekunder), BUKAN silabus resmi
 *   PDF polinema.ac.id. Semua entri yang belum terverifikasi resmi diberi
 *   penanda `TODO-VERIFIKASI` agar dapat dicek ulang oleh pemilik game.
 */

export type StatusVerifikasi = 'eksisting' | 'TODO-VERIFIKASI';

export interface KurikulumMatkul {
  kode: string;
  id?: string;
  nama: string;
  sks: number;
  jenis: 'teori' | 'praktik' | 'pkl' | 'laporan_akhir';
  verifikasi: StatusVerifikasi;
  catatan?: string;
}

export interface KurikulumSemester {
  semester: number;
  judul: string;
  ringkasan: string;
  isPkl?: boolean;
  isLaporanAkhir?: boolean;
  verifikasi: StatusVerifikasi;
  matkul: KurikulumMatkul[];
}

export const TOTAL_PROGRAM_SEMESTERS = 6;
export const MIN_PKL_SEMESTER = 5;
export const LAPORAN_AKHIR_SEMESTER = 6;

export const KURIKULUM_SEMESTER: KurikulumSemester[] = [
  {
    semester: 1,
    judul: 'Semester 1 — Fondasi Administrasi & Umum',
    ringkasan: 'Pengantar administrasi bisnis, komunikasi dasar, dan aplikasi perkantoran.',
    verifikasi: 'TODO-VERIFIKASI',
    matkul: [
      { kode: 'TODO-VERIFIKASI-S1-01', nama: 'Pendidikan Agama', sks: 2, jenis: 'teori', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi kode & SKS resmi D3 AB Polinema.' },
      { kode: 'TODO-VERIFIKASI-S1-02', nama: 'Pendidikan Pancasila', sks: 2, jenis: 'teori', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi kode & SKS resmi D3 AB Polinema.' },
      { kode: 'TODO-VERIFIKASI-S1-03', nama: 'Bahasa Indonesia', sks: 2, jenis: 'teori', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi kode & SKS resmi D3 AB Polinema.' },
      { kode: 'TODO-VERIFIKASI-S1-04', nama: 'Pengantar Administrasi Bisnis', sks: 3, jenis: 'teori', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
      { kode: 'TODO-VERIFIKASI-S1-05', nama: 'Pengantar Manajemen', sks: 3, jenis: 'teori', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
      { kode: 'TODO-VERIFIKASI-S1-06', nama: 'Pengantar Akuntansi', sks: 3, jenis: 'praktik', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
      { kode: 'TODO-VERIFIKASI-S1-07', nama: 'Aplikasi Komputer Perkantoran', sks: 3, jenis: 'praktik', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
    ],
  },
  {
    semester: 2,
    judul: 'Semester 2 — Operasional Perkantoran & Bisnis Dasar',
    ringkasan: 'Pengelolaan arsip, korespondensi, matematika bisnis, dan dasar hukum.',
    verifikasi: 'TODO-VERIFIKASI',
    matkul: [
      { kode: 'TODO-VERIFIKASI-S2-01', nama: 'Manajemen Perkantoran', sks: 3, jenis: 'praktik', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi kode & SKS resmi.' },
      { kode: 'TODO-VERIFIKASI-S2-02', nama: 'Korespondensi Bisnis Bahasa Indonesia', sks: 2, jenis: 'praktik', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
      { kode: 'TODO-VERIFIKASI-S2-03', nama: 'Manajemen Kearsipan', sks: 3, jenis: 'praktik', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
      { kode: 'TODO-VERIFIKASI-S2-04', nama: 'Matematika & Statistika Bisnis', sks: 3, jenis: 'teori', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
      { kode: 'TODO-VERIFIKASI-S2-05', nama: 'Ekonomi Mikro & Makro', sks: 3, jenis: 'teori', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
      { kode: 'TODO-VERIFIKASI-S2-06', nama: 'Etika Profesi & Layanan Pelanggan', sks: 2, jenis: 'teori', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
      { kode: 'TODO-VERIFIKASI-S2-07', nama: 'Komunikasi Bisnis', sks: 2, jenis: 'praktik', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
    ],
  },
  {
    semester: 3,
    judul: 'Semester 3 — Inti Administrasi Bisnis (Kurikulum Eksisting)',
    ringkasan: '12 mata kuliah (24 SKS) inti yang sudah ada dalam simulasi Kampus Quest.',
    verifikasi: 'eksisting',
    matkul: [
      { kode: 'SEM3-ENG', id: 'eng', nama: 'English for Business Writing', sks: 2, jenis: 'praktik', verifikasi: 'eksisting' },
      { kode: 'SEM3-SDM', id: 'sdm', nama: 'Administrasi SDM', sks: 2, jenis: 'teori', verifikasi: 'eksisting' },
      { kode: 'SEM3-MAN', id: 'man', nama: 'Bahasa Mandarin 1', sks: 2, jenis: 'praktik', verifikasi: 'eksisting' },
      { kode: 'SEM3-ETH', id: 'eth', nama: 'Etika & Hukum Bisnis', sks: 2, jenis: 'teori', verifikasi: 'eksisting' },
      { kode: 'SEM3-PRI', id: 'pri', nama: 'Etika Kepribadian', sks: 2, jenis: 'teori', verifikasi: 'eksisting' },
      { kode: 'SEM3-MKT', id: 'mkt', nama: 'Pemasaran Digital', sks: 2, jenis: 'praktik', verifikasi: 'eksisting' },
      { kode: 'SEM3-LAP', id: 'lap', nama: 'Penyusunan Laporan Bisnis', sks: 2, jenis: 'praktik', verifikasi: 'eksisting' },
      { kode: 'SEM3-WEB', id: 'web', nama: 'Pemrograman Web', sks: 2, jenis: 'praktik', verifikasi: 'eksisting' },
      { kode: 'SEM3-TAX', id: 'tax', nama: 'Perpajakan', sks: 2, jenis: 'praktik', verifikasi: 'eksisting' },
      { kode: 'SEM3-EVT', id: 'evt', nama: 'Perencanaan Event', sks: 2, jenis: 'praktik', verifikasi: 'eksisting' },
      { kode: 'SEM3-CIV', id: 'civ', nama: 'Kewarganegaraan', sks: 2, jenis: 'teori', verifikasi: 'eksisting' },
      { kode: 'SEM3-RIT', id: 'rit', nama: 'Manajemen Ritel', sks: 2, jenis: 'praktik', verifikasi: 'eksisting' },
    ],
  },
  {
    semester: 4,
    judul: 'Semester 4 — Keuangan Terapan, Operasi & Kewirausahaan',
    ringkasan: 'Pendalaman keuangan, sistem informasi bisnis, dan kesiapan praktik industri.',
    verifikasi: 'TODO-VERIFIKASI',
    matkul: [
      { kode: 'TODO-VERIFIKASI-S4-01', nama: 'Manajemen Keuangan Bisnis', sks: 3, jenis: 'praktik', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
      { kode: 'TODO-VERIFIKASI-S4-02', nama: 'Sistem Informasi Manajemen', sks: 3, jenis: 'praktik', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
      { kode: 'TODO-VERIFIKASI-S4-03', nama: 'Manajemen Operasional & Logistik', sks: 3, jenis: 'teori', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
      { kode: 'TODO-VERIFIKASI-S4-04', nama: 'Kewirausahaan & Rencana Bisnis', sks: 3, jenis: 'praktik', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
      { kode: 'TODO-VERIFIKASI-S4-05', nama: 'Metodologi Penulisan Ilmiah', sks: 2, jenis: 'teori', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
      { kode: 'TODO-VERIFIKASI-S4-06', nama: 'Negosiasi & Komunikasi Lanjutan', sks: 2, jenis: 'praktik', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
      { kode: 'TODO-VERIFIKASI-S4-07', nama: 'E-Commerce & Administrasi Digital', sks: 2, jenis: 'praktik', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi.' },
    ],
  },
  {
    semester: 5,
    judul: 'Semester 5 — Praktik Kerja Lapangan (PKL / Magang Industri)',
    ringkasan: 'Pelaksanaan magang industri wajib sebelum menyusun Laporan Akhir dan Sidang.',
    isPkl: true,
    verifikasi: 'TODO-VERIFIKASI',
    matkul: [
      { kode: 'TODO-VERIFIKASI-S5-01', nama: 'Praktik Kerja Lapangan (PKL)', sks: 8, jenis: 'pkl', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi beban SKS & semester resmi PKL D3 AB Polinema.' },
      { kode: 'TODO-VERIFIKASI-S5-02', nama: 'Laporan & Seminar PKL', sks: 4, jenis: 'pkl', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi beban SKS & ketentuan resmi.' },
      { kode: 'TODO-VERIFIKASI-S5-03', nama: 'Kapita Selekta Administrasi Bisnis', sks: 4, jenis: 'praktik', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi apakah ada matkul pendamping PKL.' },
    ],
  },
  {
    semester: 6,
    judul: 'Semester 6 — Laporan Akhir & Sidang Komprehensif',
    ringkasan: 'Penyusunan Laporan Akhir (LA), uji kompetensi, dan Sidang Komprehensif menuju Wisuda.',
    isLaporanAkhir: true,
    verifikasi: 'TODO-VERIFIKASI',
    matkul: [
      { kode: 'TODO-VERIFIKASI-S6-01', nama: 'Laporan Akhir (Tugas Akhir D3)', sks: 6, jenis: 'laporan_akhir', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi nama & SKS resmi LA D3 AB Polinema.' },
      { kode: 'TODO-VERIFIKASI-S6-02', nama: 'Ujian Komprehensif / Sidang Akhir', sks: 2, jenis: 'laporan_akhir', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi SKS & bobot resmi.' },
      { kode: 'TODO-VERIFIKASI-S6-03', nama: 'Pilihan Keahlian Administrasi Bisnis', sks: 4, jenis: 'praktik', verifikasi: 'TODO-VERIFIKASI', catatan: 'Perlu verifikasi daftar mata kuliah pilihan resmi.' },
    ],
  },
];

export function getSemesterCurriculum(semNo: number): KurikulumSemester {
  const clamped = Math.max(1, Math.min(TOTAL_PROGRAM_SEMESTERS, Math.round(semNo || 1)));
  return KURIKULUM_SEMESTER[clamped - 1];
}

export function getSemesterTotalSks(semNo: number): number {
  return getSemesterCurriculum(semNo).matkul.reduce((sum, m) => sum + m.sks, 0);
}

export function getProgramTotalSks(): number {
  return KURIKULUM_SEMESTER.reduce((sum, s) => sum + getSemesterTotalSks(s.semester), 0);
}

export function listTodoVerifikasi(): Array<{ semester: number; kode: string; nama: string; sks: number; catatan: string }> {
  const out: Array<{ semester: number; kode: string; nama: string; sks: number; catatan: string }> = [];
  for (const s of KURIKULUM_SEMESTER) {
    for (const m of s.matkul) {
      if (m.verifikasi === 'TODO-VERIFIKASI') {
        out.push({
          semester: s.semester,
          kode: m.kode,
          nama: m.nama,
          sks: m.sks,
          catatan: m.catatan || 'Belum diverifikasi dari silabus resmi Polinema.',
        });
      }
    }
  }
  return out;
}
