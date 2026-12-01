const STORAGE_KEY = "simpeg_kriuk_nusantara_data_v1";
const SESSION_KEY = "simpeg_kriuk_nusantara_session_v1";

const KATEGORI_DEPARTEMEN = [
  "Keuangan & Akuntansi",
  "SDM & Administrasi",
  "Operasional & Gedung",
  "Teknologi Informasi"
];

const DEFAULT_PEGAWAI = [
  // --- KEUANGAN & AKUNTANSI (13 Pegawai) ---
  { id: "PGW-001", nama: "Zulkifli Rahman", jabatan: "Kepala Bagian Anggaran", departemen: "Keuangan & Akuntansi", status: "Aktif", gaji: 9500000 },
  { id: "PGW-002", nama: "Aulia Rahmawati", jabatan: "Staf Akuntansi Senior", departemen: "Keuangan & Akuntansi", status: "Aktif", gaji: 7200000 },
  { id: "PGW-003", nama: "Adinda Permatasari", jabatan: "Analis Anggaran", departemen: "Keuangan & Akuntansi", status: "Aktif", gaji: 6800000 },
  { id: "PGW-004", nama: "Bagus Setiawan", jabatan: "Auditor Internal", departemen: "Keuangan & Akuntansi", status: "Aktif", gaji: 7800000 },
  { id: "PGW-005", nama: "Cahya Ningsih", jabatan: "Staf Perbendaharaan", departemen: "Keuangan & Akuntansi", status: "Aktif", gaji: 6200000 },
  { id: "PGW-006", nama: "Dimas Anggara", jabatan: "Spesialis Pajak", departemen: "Keuangan & Akuntansi", status: "Aktif", gaji: 7500000 },
  { id: "PGW-007", nama: "Eka Putri Wulandari", jabatan: "Verifikator Keuangan", departemen: "Keuangan & Akuntansi", status: "Cuti", gaji: 6000000 },
  { id: "PGW-008", nama: "Fajar Nugroho", jabatan: "Staf Akuntansi", departemen: "Keuangan & Akuntansi", status: "Aktif", gaji: 6100000 },
  { id: "PGW-009", nama: "Gita Savitri", jabatan: "Bendahara Pengeluaran", departemen: "Keuangan & Akuntansi", status: "Aktif", gaji: 7400000 },
  { id: "PGW-010", nama: "Hendra Wijaya", jabatan: "Analis Investasi & Aset", departemen: "Keuangan & Akuntansi", status: "Aktif", gaji: 8100000 },
  { id: "PGW-011", nama: "Intan Kusumawardhani", jabatan: "Staf Rekonsiliasi Bank", departemen: "Keuangan & Akuntansi", status: "Aktif", gaji: 6300000 },
  { id: "PGW-012", nama: "Joko Susilo", jabatan: "Pengawas Kas", departemen: "Keuangan & Akuntansi", status: "Aktif", gaji: 6900000 },
  { id: "PGW-013", nama: "Kartika Sari", jabatan: "Staf Pelaporan Keuangan", departemen: "Keuangan & Akuntansi", status: "Aktif", gaji: 6500000 },

  // --- SDM & ADMINISTRASI (13 Pegawai) ---
  { id: "PGW-014", nama: "Citra Lestari", jabatan: "Kepala Bagian SDM", departemen: "SDM & Administrasi", status: "Aktif", gaji: 9200000 },
  { id: "PGW-015", nama: "Ahmad Fauzi", jabatan: "HR Generalist", departemen: "SDM & Administrasi", status: "Aktif", gaji: 6700000 },
  { id: "PGW-016", nama: "Bella Amanda", jabatan: "Spesialis Rekrutmen", departemen: "SDM & Administrasi", status: "Aktif", gaji: 6500000 },
  { id: "PGW-017", nama: "Dewi Sartika", jabatan: "Staf Payroll & Tunjangan", departemen: "SDM & Administrasi", status: "Aktif", gaji: 6800000 },
  { id: "PGW-018", nama: "Erlangga Pratama", jabatan: "Koordinator Pelatihan", departemen: "SDM & Administrasi", status: "Aktif", gaji: 7000000 },
  { id: "PGW-019", nama: "Fitriani Rahayu", jabatan: "Arsiparis & Tata Usaha", departemen: "SDM & Administrasi", status: "Cuti", gaji: 5800000 },
  { id: "PGW-020", nama: "Galih Ramadhan", jabatan: "Staf Administrasi Umum", departemen: "SDM & Administrasi", status: "Aktif", gaji: 5600000 },
  { id: "PGW-021", nama: "Haniifah Az-Zahra", jabatan: "Analis Kinerja Pegawai", departemen: "SDM & Administrasi", status: "Aktif", gaji: 6900000 },
  { id: "PGW-022", nama: "Irfan Hakim", jabatan: "Staf Hubungan Industrial", departemen: "SDM & Administrasi", status: "Aktif", gaji: 7100000 },
  { id: "PGW-023", nama: "Larasati Ningrum", jabatan: "Sekretaris Pimpinan", departemen: "SDM & Administrasi", status: "Aktif", gaji: 6600000 },
  { id: "PGW-024", nama: "Muhammad Rizky", jabatan: "Staf Kesejahteraan Pegawai", departemen: "SDM & Administrasi", status: "Aktif", gaji: 6000000 },
  { id: "PGW-025", nama: "Nadia Utami", jabatan: "Resepsionis & Layanan Tamu", departemen: "SDM & Administrasi", status: "Aktif", gaji: 5400000 },
  { id: "PGW-026", nama: "Oktavia Maharani", jabatan: "Staf Persuratan", departemen: "SDM & Administrasi", status: "Aktif", gaji: 5500000 },

  // --- OPERASIONAL & GEDUNG (12 Pegawai) ---
  { id: "PGW-027", nama: "Budi Santoso", jabatan: "Manajer Operasional Gedung", departemen: "Operasional & Gedung", status: "Aktif", gaji: 9000000 },
  { id: "PGW-028", nama: "Agus Salim", jabatan: "Supervisor Pemeliharaan", departemen: "Operasional & Gedung", status: "Aktif", gaji: 7200000 },
  { id: "PGW-029", nama: "Bambang Pamungkas", jabatan: "Teknisi Listrik & Genset", departemen: "Operasional & Gedung", status: "Aktif", gaji: 6000000 },
  { id: "PGW-030", nama: "Deni Sumargo", jabatan: "Teknisi HVAC & Pendingin", departemen: "Operasional & Gedung", status: "Aktif", gaji: 5900000 },
  { id: "PGW-031", nama: "Eko Prasetyo", jabatan: "Koordinator Keamanan", departemen: "Operasional & Gedung", status: "Aktif", gaji: 6300000 },
  { id: "PGW-032", nama: "Feri Irawan", jabatan: "Staf Logistik & Inventaris", departemen: "Operasional & Gedung", status: "Cuti", gaji: 5800000 },
  { id: "PGW-033", nama: "Gunawan Wibisono", jabatan: "Pengawas Kebersihan", departemen: "Operasional & Gedung", status: "Aktif", gaji: 5500000 },
  { id: "PGW-034", nama: "Herman Suherman", jabatan: "Petugas K3 Gedung", departemen: "Operasional & Gedung", status: "Aktif", gaji: 6500000 },
  { id: "PGW-035", nama: "Indra Bekti", jabatan: "Koordinator Transportasi", departemen: "Operasional & Gedung", status: "Aktif", gaji: 5700000 },
  { id: "PGW-036", nama: "Kurniawan Dwi", jabatan: "Teknisi Sipil & Plumbing", departemen: "Operasional & Gedung", status: "Aktif", gaji: 5800000 },
  { id: "PGW-037", nama: "Lukman Hakim", jabatan: "Staf Pengadaan Barang", departemen: "Operasional & Gedung", status: "Aktif", gaji: 6400000 },
  { id: "PGW-038", nama: "Mulyadi", jabatan: "Operator Ruang Kontrol", departemen: "Operasional & Gedung", status: "Aktif", gaji: 5900000 },

  // --- TEKNOLOGI INFORMASI (12 Pegawai) ---
  { id: "PGW-039", nama: "Dedi Kurniawan", jabatan: "Kepala Divisi TI", departemen: "Teknologi Informasi", status: "Aktif", gaji: 9800000 },
  { id: "PGW-040", nama: "Arif Budiman", jabatan: "System Administrator", departemen: "Teknologi Informasi", status: "Aktif", gaji: 8200000 },
  { id: "PGW-041", nama: "Bayu Skak", jabatan: "Network Engineer", departemen: "Teknologi Informasi", status: "Aktif", gaji: 7900000 },
  { id: "PGW-042", nama: "Clarissa Putri", jabatan: "UI/UX Designer", departemen: "Teknologi Informasi", status: "Aktif", gaji: 7400000 },
  { id: "PGW-043", nama: "Doni Tata", jabatan: "Fullstack Web Developer", departemen: "Teknologi Informasi", status: "Aktif", gaji: 8500000 },
  { id: "PGW-044", nama: "Endah Laras", jabatan: "Database Administrator", departemen: "Teknologi Informasi", status: "Aktif", gaji: 8400000 },
  { id: "PGW-045", nama: "Farhan Maulana", jabatan: "Cyber Security Analyst", departemen: "Teknologi Informasi", status: "Aktif", gaji: 8800000 },
  { id: "PGW-046", nama: "Gilang Dirga", jabatan: "IT Support & Helpdesk", departemen: "Teknologi Informasi", status: "Cuti", gaji: 6000000 },
  { id: "PGW-047", nama: "Hana Pertiwi", jabatan: "Quality Assurance Engineer", departemen: "Teknologi Informasi", status: "Aktif", gaji: 7300000 },
  { id: "PGW-048", nama: "Kevin Sanjaya", jabatan: "Cloud Infrastructure Engineer", departemen: "Teknologi Informasi", status: "Aktif", gaji: 8900000 },
  { id: "PGW-049", nama: "Putri Marino", jabatan: "Data Analyst", departemen: "Teknologi Informasi", status: "Aktif", gaji: 7700000 },
  { id: "PGW-050", nama: "Rendra Bagaskara", jabatan: "Backend Developer", departemen: "Teknologi Informasi", status: "Aktif", gaji: 8300000 }
];