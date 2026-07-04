// data/jadwalData.js
// Semua data aplikasi bersumber dari array statis (hardcode) sesuai ketentuan tugas.

// ==========================================================
// 1. Data untuk Halaman 1 - Ringkasan Mata Kuliah (map())
// ==========================================================
export const mataKuliahList = [
  {
    id: 'MK001',
    nama: 'Pemrograman Mobile',
    kode: 'IF-401',
    sks: 3,
    dosen: 'Dr. Ahmad Fauzi',
  },
  {
    id: 'MK002',
    nama: 'Basis Data Lanjut',
    kode: 'IF-312',
    sks: 3,
    dosen: 'Dr. Sari Dewi',
  },
  {
    id: 'MK003',
    nama: 'Kecerdasan Buatan',
    kode: 'IF-405',
    sks: 3,
    dosen: 'Dr. Rizal Hakim',
  },
  {
    id: 'MK004',
    nama: 'Jaringan Komputer',
    kode: 'IF-308',
    sks: 2,
    dosen: 'Dr. Putri Indah',
  },
  {
    id: 'MK005',
    nama: 'Rekayasa Perangkat Lunak',
    kode: 'IF-402',
    sks: 3,
    dosen: 'Dr. Hendra Putra',
  },
];

// ==========================================================
// 2. Data untuk Halaman 2 - Daftar Pertemuan (FlatList)
//    Minimal 10 item sesuai ketentuan tugas
// ==========================================================
export const pertemuanList = [
  {
    id: 'P001',
    mataKuliah: 'Pemrograman Mobile',
    pertemuanKe: 1,
    topik: 'Pengenalan React Native',
    tanggal: '4 Sep 2025',
  },
  {
    id: 'P002',
    mataKuliah: 'Basis Data Lanjut',
    pertemuanKe: 1,
    topik: 'Review SQL Dasar',
    tanggal: '5 Sep 2025',
  },
  {
    id: 'P003',
    mataKuliah: 'Kecerdasan Buatan',
    pertemuanKe: 1,
    topik: 'Intro AI & Machine Learning',
    tanggal: '6 Sep 2025',
  },
  {
    id: 'P004',
    mataKuliah: 'Pemrograman Mobile',
    pertemuanKe: 2,
    topik: 'Komponen & Props',
    tanggal: '11 Sep 2025',
  },
  {
    id: 'P005',
    mataKuliah: 'Basis Data Lanjut',
    pertemuanKe: 2,
    topik: 'Normalisasi Database',
    tanggal: '12 Sep 2025',
  },
  {
    id: 'P006',
    mataKuliah: 'Jaringan Komputer',
    pertemuanKe: 1,
    topik: 'Konsep Dasar Jaringan',
    tanggal: '13 Sep 2025',
  },
  {
    id: 'P007',
    mataKuliah: 'Kecerdasan Buatan',
    pertemuanKe: 2,
    topik: 'Algoritma Pencarian',
    tanggal: '13 Sep 2025',
  },
  {
    id: 'P008',
    mataKuliah: 'Rekayasa Perangkat Lunak',
    pertemuanKe: 1,
    topik: 'Model SDLC',
    tanggal: '14 Sep 2025',
  },
  {
    id: 'P009',
    mataKuliah: 'Pemrograman Mobile',
    pertemuanKe: 3,
    topik: 'State & Lifecycle',
    tanggal: '18 Sep 2025',
  },
  {
    id: 'P010',
    mataKuliah: 'Basis Data Lanjut',
    pertemuanKe: 3,
    topik: 'Query Kompleks & Join',
    tanggal: '19 Sep 2025',
  },
];

// Total pertemuan untuk ditampilkan di ListHeaderComponent
export const totalPertemuan = 20;
export const semesterInfo = 'Semester Ganjil';

// ==========================================================
// 3. Data untuk Halaman 3 - Jadwal per Hari (SectionList)
//    Dikelompokkan berdasarkan hari
// ==========================================================
export const jadwalMingguan = [
  {
    hari: 'Senin',
    data: [
      {
        id: 'S001',
        mataKuliah: 'Pemrograman Mobile',
        ruangan: 'A201',
        jamMulai: '08:00',
        jamSelesai: '10:30',
      },
      {
        id: 'S002',
        mataKuliah: 'Kecerdasan Buatan',
        ruangan: 'B102',
        jamMulai: '13:00',
        jamSelesai: '15:30',
      },
    ],
  },
  {
    hari: 'Selasa',
    data: [
      {
        id: 'S003',
        mataKuliah: 'Basis Data Lanjut',
        ruangan: 'C301',
        jamMulai: '09:00',
        jamSelesai: '11:30',
      },
      {
        id: 'S004',
        mataKuliah: 'Jaringan Komputer',
        ruangan: 'Lab Jaringan',
        jamMulai: '13:00',
        jamSelesai: '14:40',
      },
    ],
  },
  {
    hari: 'Rabu',
    data: [
      {
        id: 'S005',
        mataKuliah: 'Rekayasa Perangkat Lunak',
        ruangan: 'A301',
        jamMulai: '10:00',
        jamSelesai: '12:30',
      },
    ],
  },
  {
    hari: 'Kamis',
    data: [],
  },
];