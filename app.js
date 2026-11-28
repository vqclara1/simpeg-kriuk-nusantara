// Database Awal 55 Pegawai PT. Kriuk Nusantara Sejahtera (Perusahaan Makanan Ringan)
const initialEmployees = [
  {
    "id": 1,
    "nik": "KNS-2026-001",
    "nama": "Umar Kusuma",
    "departemen": "Produksi & Pengolahan",
    "jabatan": "Quality Control (QC)",
    "status": "Kontrak",
    "tanggal_masuk": "2022-03-24",
    "gaji": 5200000,
    "email": "umar.kusuma.1@kriuknusantara.co.id",
    "telepon": "08972458591"
  },
  {
    "id": 2,
    "nik": "KNS-2026-002",
    "nama": "Surya Setiawan",
    "departemen": "Produksi & Pengolahan",
    "jabatan": "Operator Mesin Goreng",
    "status": "Tetap",
    "tanggal_masuk": "2022-04-17",
    "gaji": 4200000,
    "email": "surya.setiawan.2@kriuknusantara.co.id",
    "telepon": "08824335942"
  },
  {
    "id": 3,
    "nik": "KNS-2026-003",
    "nama": "Wahyu Setiawan",
    "departemen": "R&D (Riset & Pengembangan)",
    "jabatan": "Staff Uji Rasa",
    "status": "Kontrak",
    "tanggal_masuk": "2023-01-25",
    "gaji": 4500000,
    "email": "wahyu.setiawan.3@kriuknusantara.co.id",
    "telepon": "08656708456"
  },
  {
    "id": 4,
    "nik": "KNS-2026-004",
    "nama": "Indah Lestari",
    "departemen": "R&D (Riset & Pengembangan)",
    "jabatan": "Staff Uji Rasa",
    "status": "Tetap",
    "tanggal_masuk": "2020-07-04",
    "gaji": 4800000,
    "email": "indah.lestari.4@kriuknusantara.co.id",
    "telepon": "08555437923"
  },
  {
    "id": 5,
    "nik": "KNS-2026-005",
    "nama": "Zahra Wijaya",
    "departemen": "Keuangan & Akuntansi",
    "jabatan": "Admin Pajak",
    "status": "Kontrak",
    "tanggal_masuk": "2020-07-03",
    "gaji": 5300000,
    "email": "zahra.wijaya.5@kriuknusantara.co.id",
    "telepon": "08917067228"
  },
  {
    "id": 6,
    "nik": "KNS-2026-006",
    "nama": "Surya Santoso",
    "departemen": "Keuangan & Akuntansi",
    "jabatan": "Staff Accounting",
    "status": "Tetap",
    "tanggal_masuk": "2022-05-03",
    "gaji": 5500000,
    "email": "surya.santoso.6@kriuknusantara.co.id",
    "telepon": "08237377459"
  },
  {
    "id": 7,
    "nik": "KNS-2026-007",
    "nama": "Indah Maharani",
    "departemen": "Keuangan & Akuntansi",
    "jabatan": "Admin Pajak",
    "status": "Kontrak",
    "tanggal_masuk": "2024-06-07",
    "gaji": 5300000,
    "email": "indah.maharani.7@kriuknusantara.co.id",
    "telepon": "08982197935"
  },
  {
    "id": 8,
    "nik": "KNS-2026-008",
    "nama": "Tari Hidayat",
    "departemen": "HRD & Umum",
    "jabatan": "Admin Payroll",
    "status": "Kontrak",
    "tanggal_masuk": "2026-07-09",
    "gaji": 4500000,
    "email": "tari.hidayat.8@kriuknusantara.co.id",
    "telepon": "08986440561"
  },
  {
    "id": 9,
    "nik": "KNS-2026-009",
    "nama": "Agus Wijaya",
    "departemen": "R&D (Riset & Pengembangan)",
    "jabatan": "Food Technologist",
    "status": "Tetap",
    "tanggal_masuk": "2025-05-03",
    "gaji": 7000000,
    "email": "agus.wijaya.9@kriuknusantara.co.id",
    "telepon": "08836279418"
  },
  {
    "id": 10,
    "nik": "KNS-2026-010",
    "nama": "Gita Firmansyah",
    "departemen": "Pemasaran & Penjualan",
    "jabatan": "Merchandiser",
    "status": "Kontrak",
    "tanggal_masuk": "2023-03-08",
    "gaji": 4800000,
    "email": "gita.firmansyah.10@kriuknusantara.co.id",
    "telepon": "08858187926"
  },
  {
    "id": 11,
    "nik": "KNS-2026-011",
    "nama": "Candra Utami",
    "departemen": "Gudang & Logistik",
    "jabatan": "Operator Forklift",
    "status": "Kontrak",
    "tanggal_masuk": "2026-02-25",
    "gaji": 4200000,
    "email": "candra.utami.11@kriuknusantara.co.id",
    "telepon": "08253564251"
  },
  {
    "id": 12,
    "nik": "KNS-2026-012",
    "nama": "Umar Hidayat",
    "departemen": "Keuangan & Akuntansi",
    "jabatan": "Admin Pajak",
    "status": "Kontrak",
    "tanggal_masuk": "2020-07-13",
    "gaji": 5300000,
    "email": "umar.hidayat.12@kriuknusantara.co.id",
    "telepon": "08785218028"
  },
  {
    "id": 13,
    "nik": "KNS-2026-013",
    "nama": "Rina Saputra",
    "departemen": "Keuangan & Akuntansi",
    "jabatan": "Kasir & Finance",
    "status": "Tetap",
    "tanggal_masuk": "2023-11-11",
    "gaji": 4200000,
    "email": "rina.saputra.13@kriuknusantara.co.id",
    "telepon": "08488294150"
  },
  {
    "id": 14,
    "nik": "KNS-2026-014",
    "nama": "Fajar Maharani",
    "departemen": "Produksi & Pengolahan",
    "jabatan": "Quality Control (QC)",
    "status": "Kontrak",
    "tanggal_masuk": "2021-09-04",
    "gaji": 5200000,
    "email": "fajar.maharani.14@kriuknusantara.co.id",
    "telepon": "08929517169"
  },
  {
    "id": 15,
    "nik": "KNS-2026-015",
    "nama": "Tari Santoso",
    "departemen": "R&D (Riset & Pengembangan)",
    "jabatan": "Staff Uji Rasa",
    "status": "Kontrak",
    "tanggal_masuk": "2019-10-11",
    "gaji": 5000000,
    "email": "tari.santoso.15@kriuknusantara.co.id",
    "telepon": "08132876828"
  },
  {
    "id": 16,
    "nik": "KNS-2026-016",
    "nama": "Dian Wibowo",
    "departemen": "Gudang & Logistik",
    "jabatan": "Operator Forklift",
    "status": "Tetap",
    "tanggal_masuk": "2022-10-03",
    "gaji": 4200000,
    "email": "dian.wibowo.16@kriuknusantara.co.id",
    "telepon": "08732161193"
  },
  {
    "id": 17,
    "nik": "KNS-2026-017",
    "nama": "Yusuf Lestari",
    "departemen": "R&D (Riset & Pengembangan)",
    "jabatan": "Formulator Bumbu",
    "status": "Tetap",
    "tanggal_masuk": "2021-05-17",
    "gaji": 6000000,
    "email": "yusuf.lestari.17@kriuknusantara.co.id",
    "telepon": "08384374754"
  },
  {
    "id": 18,
    "nik": "KNS-2026-018",
    "nama": "Wahyu Sari",
    "departemen": "Pemasaran & Penjualan",
    "jabatan": "Key Account Executive",
    "status": "Tetap",
    "tanggal_masuk": "2026-02-08",
    "gaji": 6500000,
    "email": "wahyu.sari.18@kriuknusantara.co.id",
    "telepon": "08196672134"
  },
  {
    "id": 19,
    "nik": "KNS-2026-019",
    "nama": "Adi Permata",
    "departemen": "HRD & Umum",
    "jabatan": "Admin Payroll",
    "status": "Tetap",
    "tanggal_masuk": "2020-12-21",
    "gaji": 4200000,
    "email": "adi.permata.19@kriuknusantara.co.id",
    "telepon": "08402130789"
  },
  {
    "id": 20,
    "nik": "KNS-2026-020",
    "nama": "Candra Wijaya",
    "departemen": "Gudang & Logistik",
    "jabatan": "Admin Gudang",
    "status": "Kontrak",
    "tanggal_masuk": "2022-05-22",
    "gaji": 5000000,
    "email": "candra.wijaya.20@kriuknusantara.co.id",
    "telepon": "08383219824"
  },
  {
    "id": 21,
    "nik": "KNS-2026-021",
    "nama": "Xena Firmansyah",
    "departemen": "R&D (Riset & Pengembangan)",
    "jabatan": "Staff Uji Rasa",
    "status": "Tetap",
    "tanggal_masuk": "2022-02-04",
    "gaji": 5000000,
    "email": "xena.firmansyah.21@kriuknusantara.co.id",
    "telepon": "08568106470"
  },
  {
    "id": 22,
    "nik": "KNS-2026-022",
    "nama": "Nugroho Maharani",
    "departemen": "Keuangan & Akuntansi",
    "jabatan": "Staff Accounting",
    "status": "Magang",
    "tanggal_masuk": "2020-01-13",
    "gaji": 2500000,
    "email": "nugroho.maharani.22@kriuknusantara.co.id",
    "telepon": "08245171761"
  },
  {
    "id": 23,
    "nik": "KNS-2026-023",
    "nama": "Gita Santoso",
    "departemen": "HRD & Umum",
    "jabatan": "Security",
    "status": "Kontrak",
    "tanggal_masuk": "2025-03-09",
    "gaji": 5000000,
    "email": "gita.santoso.23@kriuknusantara.co.id",
    "telepon": "08422264748"
  },
  {
    "id": 24,
    "nik": "KNS-2026-024",
    "nama": "Olivia Kusuma",
    "departemen": "Produksi & Pengolahan",
    "jabatan": "Teknisi Mesin",
    "status": "Tetap",
    "tanggal_masuk": "2020-04-06",
    "gaji": 5500000,
    "email": "olivia.kusuma.24@kriuknusantara.co.id",
    "telepon": "08739075854"
  },
  {
    "id": 25,
    "nik": "KNS-2026-025",
    "nama": "Gita Utami",
    "departemen": "Produksi & Pengolahan",
    "jabatan": "Staff Packaging",
    "status": "Tetap",
    "tanggal_masuk": "2019-07-09",
    "gaji": 5000000,
    "email": "gita.utami.25@kriuknusantara.co.id",
    "telepon": "08478096887"
  },
  {
    "id": 26,
    "nik": "KNS-2026-026",
    "nama": "Wahyu Firmansyah",
    "departemen": "R&D (Riset & Pengembangan)",
    "jabatan": "Food Technologist",
    "status": "Tetap",
    "tanggal_masuk": "2022-01-19",
    "gaji": 7000000,
    "email": "wahyu.firmansyah.26@kriuknusantara.co.id",
    "telepon": "08511959074"
  },
  {
    "id": 27,
    "nik": "KNS-2026-027",
    "nama": "Budi Firmansyah",
    "departemen": "HRD & Umum",
    "jabatan": "Admin Payroll",
    "status": "Tetap",
    "tanggal_masuk": "2020-03-03",
    "gaji": 4200000,
    "email": "budi.firmansyah.27@kriuknusantara.co.id",
    "telepon": "08974946066"
  },
  {
    "id": 28,
    "nik": "KNS-2026-028",
    "nama": "Maya Kusuma",
    "departemen": "HRD & Umum",
    "jabatan": "Admin Payroll",
    "status": "Kontrak",
    "tanggal_masuk": "2019-10-03",
    "gaji": 5000000,
    "email": "maya.kusuma.28@kriuknusantara.co.id",
    "telepon": "08959770838"
  },
  {
    "id": 29,
    "nik": "KNS-2026-029",
    "nama": "Kartika Nugraha",
    "departemen": "R&D (Riset & Pengembangan)",
    "jabatan": "Formulator Bumbu",
    "status": "Magang",
    "tanggal_masuk": "2024-04-09",
    "gaji": 2500000,
    "email": "kartika.nugraha.29@kriuknusantara.co.id",
    "telepon": "08276033115"
  },
  {
    "id": 30,
    "nik": "KNS-2026-030",
    "nama": "Olivia Ramadhan",
    "departemen": "Produksi & Pengolahan",
    "jabatan": "Operator Mesin Goreng",
    "status": "Tetap",
    "tanggal_masuk": "2020-02-18",
    "gaji": 4500000,
    "email": "olivia.ramadhan.30@kriuknusantara.co.id",
    "telepon": "08755449324"
  },
  {
    "id": 31,
    "nik": "KNS-2026-031",
    "nama": "Eko Wibowo",
    "departemen": "Produksi & Pengolahan",
    "jabatan": "Staff Packaging",
    "status": "Tetap",
    "tanggal_masuk": "2023-03-15",
    "gaji": 4800000,
    "email": "eko.wibowo.31@kriuknusantara.co.id",
    "telepon": "08899874152"
  },
  {
    "id": 32,
    "nik": "KNS-2026-032",
    "nama": "Adi Sari",
    "departemen": "Keuangan & Akuntansi",
    "jabatan": "Staff Accounting",
    "status": "Kontrak",
    "tanggal_masuk": "2023-02-04",
    "gaji": 5500000,
    "email": "adi.sari.32@kriuknusantara.co.id",
    "telepon": "08455727085"
  },
  {
    "id": 33,
    "nik": "KNS-2026-033",
    "nama": "Tari Santoso",
    "departemen": "Keuangan & Akuntansi",
    "jabatan": "Admin Pajak",
    "status": "Kontrak",
    "tanggal_masuk": "2023-09-16",
    "gaji": 5300000,
    "email": "tari.santoso.33@kriuknusantara.co.id",
    "telepon": "08172548511"
  },
  {
    "id": 34,
    "nik": "KNS-2026-034",
    "nama": "Umar Setiawan",
    "departemen": "Gudang & Logistik",
    "jabatan": "Admin Gudang",
    "status": "Tetap",
    "tanggal_masuk": "2024-03-21",
    "gaji": 4800000,
    "email": "umar.setiawan.34@kriuknusantara.co.id",
    "telepon": "08318412769"
  },
  {
    "id": 35,
    "nik": "KNS-2026-035",
    "nama": "Rina Setiawan",
    "departemen": "HRD & Umum",
    "jabatan": "Staff Rekrutmen",
    "status": "Tetap",
    "tanggal_masuk": "2020-12-05",
    "gaji": 4200000,
    "email": "rina.setiawan.35@kriuknusantara.co.id",
    "telepon": "08583484601"
  },
  {
    "id": 36,
    "nik": "KNS-2026-036",
    "nama": "Nugroho Lestari",
    "departemen": "Produksi & Pengolahan",
    "jabatan": "Quality Control (QC)",
    "status": "Tetap",
    "tanggal_masuk": "2019-06-07",
    "gaji": 5200000,
    "email": "nugroho.lestari.36@kriuknusantara.co.id",
    "telepon": "08962724590"
  },
  {
    "id": 37,
    "nik": "KNS-2026-037",
    "nama": "Lukman Setiawan",
    "departemen": "HRD & Umum",
    "jabatan": "Admin Payroll",
    "status": "Kontrak",
    "tanggal_masuk": "2021-03-14",
    "gaji": 4200000,
    "email": "lukman.setiawan.37@kriuknusantara.co.id",
    "telepon": "08336573147"
  },
  {
    "id": 38,
    "nik": "KNS-2026-038",
    "nama": "Zahra Setiawan",
    "departemen": "Keuangan & Akuntansi",
    "jabatan": "Kasir & Finance",
    "status": "Kontrak",
    "tanggal_masuk": "2023-03-26",
    "gaji": 4200000,
    "email": "zahra.setiawan.38@kriuknusantara.co.id",
    "telepon": "08591649691"
  },
  {
    "id": 39,
    "nik": "KNS-2026-039",
    "nama": "Bella Firmansyah",
    "departemen": "R&D (Riset & Pengembangan)",
    "jabatan": "Food Technologist",
    "status": "Tetap",
    "tanggal_masuk": "2024-05-27",
    "gaji": 7000000,
    "email": "bella.firmansyah.39@kriuknusantara.co.id",
    "telepon": "08391397023"
  },
  {
    "id": 40,
    "nik": "KNS-2026-040",
    "nama": "Vina Santoso",
    "departemen": "Pemasaran & Penjualan",
    "jabatan": "Key Account Executive",
    "status": "Tetap",
    "tanggal_masuk": "2020-05-12",
    "gaji": 6500000,
    "email": "vina.santoso.40@kriuknusantara.co.id",
    "telepon": "08979996207"
  },
  {
    "id": 41,
    "nik": "KNS-2026-041",
    "nama": "Kartika Saputra",
    "departemen": "Produksi & Pengolahan",
    "jabatan": "Quality Control (QC)",
    "status": "Kontrak",
    "tanggal_masuk": "2023-01-04",
    "gaji": 5200000,
    "email": "kartika.saputra.41@kriuknusantara.co.id",
    "telepon": "08556262632"
  },
  {
    "id": 42,
    "nik": "KNS-2026-042",
    "nama": "Nugroho Kusuma",
    "departemen": "Pemasaran & Penjualan",
    "jabatan": "Digital Marketing",
    "status": "Tetap",
    "tanggal_masuk": "2019-12-14",
    "gaji": 5500000,
    "email": "nugroho.kusuma.42@kriuknusantara.co.id",
    "telepon": "08774305700"
  },
  {
    "id": 43,
    "nik": "KNS-2026-043",
    "nama": "Lukman Setiawan",
    "departemen": "Produksi & Pengolahan",
    "jabatan": "Quality Control (QC)",
    "status": "Kontrak",
    "tanggal_masuk": "2024-11-28",
    "gaji": 5200000,
    "email": "lukman.setiawan.43@kriuknusantara.co.id",
    "telepon": "08499508103"
  },
  {
    "id": 44,
    "nik": "KNS-2026-044",
    "nama": "Joko Setiawan",
    "departemen": "Gudang & Logistik",
    "jabatan": "Staff Inventory",
    "status": "Magang",
    "tanggal_masuk": "2023-09-05",
    "gaji": 2500000,
    "email": "joko.setiawan.44@kriuknusantara.co.id",
    "telepon": "08647361002"
  },
  {
    "id": 45,
    "nik": "KNS-2026-045",
    "nama": "Vina Hidayat",
    "departemen": "HRD & Umum",
    "jabatan": "General Affairs",
    "status": "Tetap",
    "tanggal_masuk": "2019-05-10",
    "gaji": 4500000,
    "email": "vina.hidayat.45@kriuknusantara.co.id",
    "telepon": "08666406444"
  },
  {
    "id": 46,
    "nik": "KNS-2026-046",
    "nama": "Olivia Maharani",
    "departemen": "Pemasaran & Penjualan",
    "jabatan": "Digital Marketing",
    "status": "Kontrak",
    "tanggal_masuk": "2026-12-06",
    "gaji": 5500000,
    "email": "olivia.maharani.46@kriuknusantara.co.id",
    "telepon": "08479647849"
  },
  {
    "id": 47,
    "nik": "KNS-2026-047",
    "nama": "Vina Ramadhan",
    "departemen": "Produksi & Pengolahan",
    "jabatan": "Staff Packaging",
    "status": "Magang",
    "tanggal_masuk": "2023-04-26",
    "gaji": 2500000,
    "email": "vina.ramadhan.47@kriuknusantara.co.id",
    "telepon": "08291409790"
  },
  {
    "id": 48,
    "nik": "KNS-2026-048",
    "nama": "Budi Permata",
    "departemen": "Pemasaran & Penjualan",
    "jabatan": "Sales Area",
    "status": "Tetap",
    "tanggal_masuk": "2025-11-19",
    "gaji": 4500000,
    "email": "budi.permata.48@kriuknusantara.co.id",
    "telepon": "08609294272"
  },
  {
    "id": 49,
    "nik": "KNS-2026-049",
    "nama": "Maya Permata",
    "departemen": "R&D (Riset & Pengembangan)",
    "jabatan": "Formulator Bumbu",
    "status": "Magang",
    "tanggal_masuk": "2019-02-25",
    "gaji": 2500000,
    "email": "maya.permata.49@kriuknusantara.co.id",
    "telepon": "08393950888"
  },
  {
    "id": 50,
    "nik": "KNS-2026-050",
    "nama": "Zahra Maharani",
    "departemen": "Produksi & Pengolahan",
    "jabatan": "Teknisi Mesin",
    "status": "Kontrak",
    "tanggal_masuk": "2020-08-05",
    "gaji": 5500000,
    "email": "zahra.maharani.50@kriuknusantara.co.id",
    "telepon": "08969910914"
  },
  {
    "id": 51,
    "nik": "KNS-2026-051",
    "nama": "Rina Ramadhan",
    "departemen": "Pemasaran & Penjualan",
    "jabatan": "Merchandiser",
    "status": "Kontrak",
    "tanggal_masuk": "2026-03-24",
    "gaji": 5000000,
    "email": "rina.ramadhan.51@kriuknusantara.co.id",
    "telepon": "08685348512"
  },
  {
    "id": 52,
    "nik": "KNS-2026-052",
    "nama": "Yusuf Permata",
    "departemen": "Keuangan & Akuntansi",
    "jabatan": "Admin Pajak",
    "status": "Kontrak",
    "tanggal_masuk": "2026-11-08",
    "gaji": 5300000,
    "email": "yusuf.permata.52@kriuknusantara.co.id",
    "telepon": "08672299954"
  },
  {
    "id": 53,
    "nik": "KNS-2026-053",
    "nama": "Wahyu Sari",
    "departemen": "R&D (Riset & Pengembangan)",
    "jabatan": "Staff Uji Rasa",
    "status": "Tetap",
    "tanggal_masuk": "2024-09-03",
    "gaji": 4500000,
    "email": "wahyu.sari.53@kriuknusantara.co.id",
    "telepon": "08304879923"
  },
  {
    "id": 54,
    "nik": "KNS-2026-054",
    "nama": "Maya Lestari",
    "departemen": "Keuangan & Akuntansi",
    "jabatan": "Staff Accounting",
    "status": "Tetap",
    "tanggal_masuk": "2025-07-11",
    "gaji": 5500000,
    "email": "maya.lestari.54@kriuknusantara.co.id",
    "telepon": "08642044645"
  },
  {
    "id": 55,
    "nik": "KNS-2026-055",
    "nama": "Gita Setiawan",
    "departemen": "Pemasaran & Penjualan",
    "jabatan": "Sales Area",
    "status": "Kontrak",
    "tanggal_masuk": "2025-08-01",
    "gaji": 4800000,
    "email": "gita.setiawan.55@kriuknusantara.co.id",
    "telepon": "08497542890"
  }
];

const STORAGE_KEY = 'simpeg_kriuk_nusantara_v1';

// Load data dari LocalStorage (Cloud browser storage) atau inisialisasi dengan 55 data awal
function getEmployees() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialEmployees));
        return initialEmployees;
    }
    return JSON.parse(stored);
}

function saveEmployeesToStorage(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
}

function updateStats(data) {
    document.getElementById('stat-total').innerText = data.length;
    document.getElementById('stat-tetap').innerText = data.filter(e => e.status === 'Tetap').length;
    document.getElementById('stat-kontrak').innerText = data.filter(e => e.status === 'Kontrak' || e.status === 'Magang').length;
    document.getElementById('stat-produksi').innerText = data.filter(e => e.departemen === 'Produksi & Pengolahan').length;
}

function renderTable(data) {
    const tbody = document.getElementById('employeeTableBody');
    tbody.innerHTML = '';

    if (data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="text-center py-8 text-slate-500">Data pegawai tidak ditemukan.</td></tr>`;
        document.getElementById('tableCountInfo').innerText = `Menampilkan 0 data pegawai`;
        return;
    }

    data.forEach((emp, index) => {
        const badgeColor = emp.status === 'Tetap' ? 'bg-emerald-100 text-emerald-700' :
                           emp.status === 'Kontrak' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700';

        const row = `
            <tr class="hover:bg-orange-50/40 transition">
                <td class="py-3 px-4 text-slate-500">${index + 1}</td>
                <td class="py-3 px-4 font-mono text-xs font-semibold text-slate-700">${emp.nik}</td>
                <td class="py-3 px-4">
                    <div class="font-semibold text-slate-800">${emp.nama}</div>
                    <div class="text-xs text-slate-400">${emp.email} | ${emp.telepon}</div>
                </td>
                <td class="py-3 px-4 text-slate-600">${emp.departemen}</td>
                <td class="py-3 px-4 text-slate-700 font-medium">${emp.jabatan}</td>
                <td class="py-3 px-4">
                    <span class="px-2.5 py-1 rounded-full text-xs font-semibold ${badgeColor}">${emp.status}</span>
                </td>
                <td class="py-3 px-4 font-medium text-slate-700">${formatRupiah(emp.gaji)}</td>
                <td class="py-3 px-4 text-center space-x-2">
                    <button onclick="editEmployee(${emp.id})" class="text-blue-600 hover:text-blue-800 p-1" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="deleteEmployee(${emp.id})" class="text-red-600 hover:text-red-800 p-1" title="Hapus">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });

    document.getElementById('tableCountInfo').innerText = `Menampilkan ${data.length} dari ${getEmployees().length} total data pegawai`;
}

function filterData() {
    const keyword = document.getElementById('searchInput').value.toLowerCase();
    const dept = document.getElementById('deptFilter').value;
    const status = document.getElementById('statusFilter').value;

    const allData = getEmployees();
    const filtered = allData.filter(emp => {
        const matchKeyword = emp.nama.toLowerCase().includes(keyword) || 
                             emp.nik.toLowerCase().includes(keyword) || 
                             emp.jabatan.toLowerCase().includes(keyword);
        const matchDept = dept === '' || emp.departemen === dept;
        const matchStatus = status === '' || emp.status === status;
        return matchKeyword && matchDept && matchStatus;
    });

    renderTable(filtered);
}

function openModal(isEdit = false) {
    document.getElementById('employeeModal').classList.remove('hidden');
    document.getElementById('employeeModal').classList.add('flex');
    if (!isEdit) {
        document.getElementById('modalTitle').innerText = 'Tambah Data Pegawai Baru';
        document.getElementById('employeeForm').reset();
        document.getElementById('empId').value = '';
        const nextNum = getEmployees().length + 1;
        document.getElementById('empNik').value = `KNS-2026-${String(nextNum).padStart(3, '0')}`;
    }
}

function closeModal() {
    document.getElementById('employeeModal').classList.add('hidden');
    document.getElementById('employeeModal').classList.remove('flex');
}

function saveEmployee(event) {
    event.preventDefault();
    const id = document.getElementById('empId').value;
    const employees = getEmployees();

    const empData = {
        id: id ? parseInt(id) : Date.now(),
        nik: document.getElementById('empNik').value,
        nama: document.getElementById('empNama').value,
        departemen: document.getElementById('empDept').value,
        jabatan: document.getElementById('empJabatan').value,
        status: document.getElementById('empStatus').value,
        tanggal_masuk: document.getElementById('empTglMasuk').value,
        gaji: parseInt(document.getElementById('empGaji').value),
        email: document.getElementById('empEmail').value,
        telepon: document.getElementById('empTelepon').value
    };

    if (id) {
        const index = employees.findIndex(e => e.id === parseInt(id));
        if (index !== -1) employees[index] = empData;
    } else {
        employees.unshift(empData);
    }

    saveEmployeesToStorage(employees);
    closeModal();
    refreshUI();
}

function editEmployee(id) {
    const emp = getEmployees().find(e => e.id === id);
    if (!emp) return;

    openModal(true);
    document.getElementById('modalTitle').innerText = 'Edit Data Pegawai';
    document.getElementById('empId').value = emp.id;
    document.getElementById('empNik').value = emp.nik;
    document.getElementById('empNama').value = emp.nama;
    document.getElementById('empDept').value = emp.departemen;
    document.getElementById('empJabatan').value = emp.jabatan;
    document.getElementById('empStatus').value = emp.status;
    document.getElementById('empTglMasuk').value = emp.tanggal_masuk;
    document.getElementById('empGaji').value = emp.gaji;
    document.getElementById('empEmail').value = emp.email;
    document.getElementById('empTelepon').value = emp.telepon;
}

function deleteEmployee(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data pegawai ini?')) {
        const updated = getEmployees().filter(e => e.id !== id);
        saveEmployeesToStorage(updated);
        refreshUI();
    }
}

function resetDefaultData() {
    if (confirm('Kembalikan data ke 55 data awal PT. Kriuk Nusantara Sejahtera?')) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialEmployees));
        refreshUI();
    }
}

function refreshUI() {
    const data = getEmployees();
    updateStats(data);
    filterData();
}

// Init saat halaman dimuat
document.addEventListener('DOMContentLoaded', refreshUI);
