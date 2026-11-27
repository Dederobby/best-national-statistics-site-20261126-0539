// DataNusa — semua angka di bawah ini angka nyata, dicek langsung dari rilis
// resmi Badan Pusat Statistik (BPS) dan Kementerian Keuangan pada 28 Nov 2026.
// Setiap angka membawa sumber dan tahunnya; halaman Sumber Data menampilkan
// daftar lengkapnya. Tidak ada satu pun angka karangan di situs ini.

// ---- Kependudukan: jumlah penduduk pertengahan tahun (juta jiwa) ----
// Sumber: BPS, Proyeksi Penduduk Indonesia 2020-2050 (Proyeksi Interim).
// 2020-2023 realisasi proyeksi; 2024-2026 proyeksi.
const POPULATION = [
  { year: 2020, value: 270.2 },
  { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
  { year: 2025, value: 284.4 },
  { year: 2026, value: 287.2 },
];
// Laju pertumbuhan penduduk (% per tahun). 2024-2026 dari BPS; 2021-2023
// dihitung dari total di atas (dihitung dari total BPS).
const POP_GROWTH = [
  { year: 2021, value: 0.93 },
  { year: 2022, value: 1.14 },
  { year: 2023, value: 1.05 },
  { year: 2024, value: 1.04 },
  { year: 2025, value: 1.01 },
  { year: 2026, value: 0.97 },
];
// Provinsi terpadat 2024: Jawa Barat 50.345.200 jiwa (BPS, 2024).

// ---- Ekonomi: pertumbuhan PDB (% y-on-y, harga konstan) ----
// Sumber: BPS, Berita Resmi Statistik Pertumbuhan Ekonomi.
const GDP_GROWTH = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];
// PDB atas dasar harga berlaku (Rp triliun) dan PDB per kapita.
// Sumber: BPS, rilis PDB Triwulan IV-2024 (5 Feb 2025) dan 2025 (5 Feb 2026).
const GDP_LEVEL = {
  2024: { nominal: 22139.0, perCapitaRp: 78.6, perCapitaUsd: 4960.3 },
  2025: { nominal: 23821.1, perCapitaRp: 83.7, perCapitaUsd: 5083.4 },
};

// ---- Harga: inflasi Desember year-on-year (%) ----
// Sumber: BPS, Berita Resmi Statistik Perkembangan Indeks Harga Konsumen.
const INFLATION = [
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
  { year: 2025, value: 2.92 },
];

// ---- Perdagangan luar negeri (US$ miliar) ----
// Sumber: BPS, diolah Pusat Data dan Sistem Informasi Kementerian
// Perdagangan; siaran pers Kemenkeu 16 Jan 2025.
const TRADE = [
  { year: 2021, ekspor: 231.61, impor: 196.27, surplus: 35.34 },
  { year: 2022, ekspor: 291.9, impor: 237.44, surplus: 54.46 },
  { year: 2023, ekspor: 258.82, impor: 221.93, surplus: 36.89 },
  { year: 2024, ekspor: 264.7, impor: 233.66, surplus: 31.04 },
];

// ---- Kemiskinan (% penduduk) dan ketimpangan ----
// Sumber: BPS, Berita Resmi Statistik Profil Kemiskinan di Indonesia
// (Susenas). September 2024: capaian terendah sejak BPS pertama kali
// mengumumkan angka kemiskinan pada 1960.
const POVERTY = [
  { label: 'Mar 2023', value: 9.36, people: 25.9 },
  { label: 'Mar 2024', value: 9.03, people: 25.22 },
  { label: 'Sep 2024', value: 8.57, people: 24.06 },
];
const GINI = [
  { label: 'Mar 2023', value: 0.388 },
  { label: 'Mar 2024', value: 0.379 },
  { label: 'Sep 2024', value: 0.381 },
];

// ---- Ketenagakerjaan: Tingkat Pengangguran Terbuka, Agustus (%) ----
// Sumber: BPS, Berita Resmi Statistik Keadaan Ketenagakerjaan (Sakernas).
const TPT = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];
// Agustus 2024: 7,47 juta penganggur; 144,64 juta bekerja;
// TPAK 70,63%; rata-rata upah buruh Rp3,27 juta/bulan (BPS, 2024).

// ---- Pembangunan manusia ----
// Sumber: BPS, Berita Resmi Statistik Indeks Pembangunan Manusia.
const IPM = [
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
  { year: 2025, value: 75.9 },
  { year: 2026, value: 76.59 },
];
// 2024: angka harapan hidup 74,15 tahun; harapan lama sekolah 13,21 tahun;
// rata-rata lama sekolah 8,85 tahun (2023: 8,77 tahun) — BPS, 2024.

// Daftar sumber lengkap untuk halaman Sumber Data.
const SOURCE_LIST = [
  { indicator: 'Jumlah penduduk & laju pertumbuhan', source: 'BPS — Proyeksi Penduduk Indonesia 2020–2050 (Proyeksi Interim)', year: '2024–2026', note: 'Total pertengahan tahun; 2024: 281.603.800 jiwa.' },
  { indicator: 'Pertumbuhan ekonomi (PDB)', source: 'BPS — Berita Resmi Statistik Pertumbuhan Ekonomi', year: '2020–2025', note: '2024: 5,03%; 2025: 5,11% (rilis 5 Feb 2026).' },
  { indicator: 'PDB harga berlaku & PDB per kapita', source: 'BPS — Rilis PDB Triwulan IV-2024 dan 2025', year: '2024–2025', note: '2024: Rp22.139,0 triliun; per kapita Rp78,6 juta / US$4.960,3.' },
  { indicator: 'Inflasi (IHK, y-on-y Desember)', source: 'BPS — Berita Resmi Statistik Perkembangan IHK', year: '2021–2025', note: 'Des 2024: 1,57% (IHK 106,80); Des 2022: 5,51%.' },
  { indicator: 'Ekspor, impor & neraca perdagangan', source: 'BPS, diolah PDSI Kemendag; Kemenkeu', year: '2021–2024', note: '2024: ekspor US$264,70 miliar; surplus US$31,04 miliar, tahun ke-5 berturut-turut.' },
  { indicator: 'Tingkat kemiskinan', source: 'BPS — Profil Kemiskinan di Indonesia (Susenas)', year: '2023–2024', note: 'Sep 2024: 8,57% (24,06 juta orang), terendah sejak 1960.' },
  { indicator: 'Garis kemiskinan', source: 'BPS — Profil Kemiskinan di Indonesia (Susenas)', year: 'Sep 2024', note: 'Rp595.242 per kapita per bulan.' },
  { indicator: 'Rasio gini', source: 'BPS — Profil Kemiskinan di Indonesia (Susenas)', year: '2023–2024', note: 'Sep 2024: 0,381; Mar 2024: 0,379; Mar 2023: 0,388.' },
  { indicator: 'Tingkat Pengangguran Terbuka', source: 'BPS — Keadaan Ketenagakerjaan (Sakernas)', year: '2020–2024', note: 'Agt 2024: 4,91%; 7,47 juta penganggur; TPAK 70,63%.' },
  { indicator: 'Indeks Pembangunan Manusia', source: 'BPS — Berita Resmi Statistik IPM', year: '2023–2026', note: '2024: 75,02; 2025: 75,90; 2026: 76,59.' },
  { indicator: 'Angka harapan hidup & lama sekolah', source: 'BPS — Berita Resmi Statistik IPM', year: '2024', note: 'Harapan hidup 74,15 tahun; harapan lama sekolah 13,21 tahun; rata-rata lama sekolah 8,85 tahun.' },
  { indicator: 'Penduduk provinsi terpadat', source: 'BPS — Jumlah Penduduk menurut Provinsi', year: '2024', note: 'Jawa Barat: 50.345.200 jiwa.' },
];
