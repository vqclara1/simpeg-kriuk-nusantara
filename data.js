const STORAGE_KEY = "simpeg_gedung_keuangan_data_v1";
const SESSION_KEY = "simpeg_gedung_keuangan_session_v1";

const KATEGORI_DEPARTEMEN = [
  "Keuangan & Akuntansi",
  "SDM & Administrasi",
  "Operasional & Gedung",
  "Teknologi Informasi"
];

const DEFAULT_PEGAWAI = [
  {
    id: "PGW-001",
    nama: "Zulkifli Rahman",
    jabatan: "Kepala Bagian Anggaran",
    departemen: "Keuangan & Akuntansi",
    status: "Aktif",
    gaji: 8500000
  },
  {
    id: "PGW-002",
    nama: "Aulia Rahmawati",
    jabatan: "Staf Akuntansi",
    departemen: "Keuangan & Akuntansi",
    status: "Aktif",
    gaji: 6200000
  },
  {
    id: "PGW-003",
    nama: "Budi Santoso",
    jabatan: "Koordinator Fasilitas Gedung",
    departemen: "Operasional & Gedung",
    status: "Aktif",
    gaji: 6800000
  },
  {
    id: "PGW-004",
    nama: "Citra Lestari",
    jabatan: "HR Generalist",
    departemen: "SDM & Administrasi",
    status: "Cuti",
    gaji: 6500000
  },
  {
    id: "PGW-005",
    nama: "Dedi Kurniawan",
    jabatan: "System Administrator",
    departemen: "Teknologi Informasi",
    status: "Aktif",
    gaji: 7800000
  }
];