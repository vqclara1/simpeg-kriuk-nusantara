const NAMA_PERUSAHAAN = "Gedung Keuangan";
const KOTA_TANDA_TANGAN = "Surabaya";
const NAMA_DIREKTUR = "H. Wijaya Kusuma, S.E., M.B.A.";
const JABATAN_DIREKTUR = "Direktur Perusahaan";

let pegawaiList = [];

function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    pegawaiList = JSON.parse(saved);
  } else {
    pegawaiList = [...DEFAULT_PEGAWAI];
    saveData();
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pegawaiList));
}

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(angka) || 0);
}

// Urutkan sesuai abjad nama (A-Z)
function getSortedPegawai() {
  return [...pegawaiList].sort((a, b) =>
    a.nama.localeCompare(b.nama, "id", { sensitivity: "base" })
  );
}

// Kelompokkan per kategori departemen
function getGroupedByDepartemen() {
  const sorted = getSortedPegawai();
  const groups = {};

  KATEGORI_DEPARTEMEN.forEach((dept) => {
    groups[dept] = [];
  });

  sorted.forEach((pgw) => {
    const dept = pgw.departemen || "Lainnya";
    if (!groups[dept]) {
      groups[dept] = [];
    }
    groups[dept].push(pgw);
  });

  return groups;
}

// --- LOGIN & SESSION ---
function checkSession() {
  const user = localStorage.getItem(SESSION_KEY);
  const loginView = document.getElementById("login-view");
  const dashboardView = document.getElementById("dashboard-view");
  const userBadge = document.getElementById("active-user-label");

  if (user) {
    loginView.classList.add("hidden");
    dashboardView.classList.remove("hidden");
    if (userBadge) userBadge.textContent = `Login sebagai: ${user}`;
    renderAll();
  } else {
    dashboardView.classList.add("hidden");
    loginView.classList.remove("hidden");
  }
}

function handleLogin(event) {
  event.preventDefault();
  const usernameInput = document.getElementById("login-username").value.trim();
  const passwordInput = document.getElementById("login-password").value.trim();
  const errorEl = document.getElementById("login-error");

  if (!usernameInput || !passwordInput) {
    errorEl.textContent = "Username dan password wajib diisi.";
    errorEl.classList.remove("hidden");
    return;
  }

  errorEl.classList.add("hidden");
  localStorage.setItem(SESSION_KEY, usernameInput);
  checkSession();
}

function quickDemoLogin() {
  document.getElementById("login-username").value = "admin.keuangan";
  document.getElementById("login-password").value = "123456";
  localStorage.setItem(SESSION_KEY, "admin.keuangan");
  checkSession();
}

function handleLogout() {
  localStorage.removeItem(SESSION_KEY);
  checkSession();
}

// --- CRUD PEGAWAI ---
function handleAddPegawai(event) {
  event.preventDefault();

  const nama = document.getElementById("pgw-nama").value.trim();
  const jabatan = document.getElementById("pgw-jabatan").value.trim();
  const departemen = document.getElementById("pgw-departemen").value;
  const status = document.getElementById("pgw-status").value;
  const gaji = Number(document.getElementById("pgw-gaji").value);

  if (!nama || !jabatan) return;

  const newPegawai = {
    id: `PGW-${Date.now().toString().slice(-4)}`,
    nama,
    jabatan,
    departemen,
    status,
    gaji
  };

  pegawaiList.push(newPegawai);
  saveData();
  renderAll();

  event.target.reset();
  document.getElementById("pgw-status").value = "Aktif";
}

function deletePegawai(id) {
  pegawaiList = pegawaiList.filter((item) => item.id !== id);
  saveData();
  renderAll();
}

function resetDefaultData() {
  pegawaiList = [...DEFAULT_PEGAWAI];
  saveData();
  renderAll();
}

// --- RENDER DASHBOARD & LAPORAN ---
function populateDepartemenSelect() {
  const select = document.getElementById("pgw-departemen");
  if (!select) return;
  select.innerHTML = KATEGORI_DEPARTEMEN.map(
    (dept) => `<option value="${dept}">${dept}</option>`
  ).join("");
}

function renderSummary() {
  const totalEl = document.getElementById("stat-total");
  const aktifEl = document.getElementById("stat-aktif");
  const gajiEl = document.getElementById("stat-gaji");
  const deptSummaryEl = document.getElementById("dept-summary-list");

  const totalPegawai = pegawaiList.length;
  const totalAktif = pegawaiList.filter((p) => p.status === "Aktif").length;
  const totalGaji = pegawaiList.reduce((acc, p) => acc + (Number(p.gaji) || 0), 0);

  totalEl.textContent = totalPegawai;
  aktifEl.textContent = totalAktif;
  gajiEl.textContent = formatRupiah(totalGaji);

  const groups = getGroupedByDepartemen();
  deptSummaryEl.innerHTML = Object.entries(groups)
    .map(([dept, items]) => {
      return `
        <div class="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm">
          <span class="font-medium text-slate-700">${dept}</span>
          <span class="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-semibold">${items.length} pegawai</span>
        </div>
      `;
    })
    .join("");
}

function renderGroupedPegawai() {
  const container = document.getElementById("grouped-pegawai-container");
  const groups = getGroupedByDepartemen();

  const entries = Object.entries(groups).filter(([, items]) => items.length > 0);

  if (entries.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500">
        Belum ada data pegawai. Silakan tambah pegawai pada form di samping.
      </div>
    `;
    return;
  }

  container.innerHTML = entries
    .map(([departemen, items]) => {
      const rows = items
        .map(
          (pgw, idx) => `
          <tr class="border-b border-slate-100 hover:bg-slate-50">
            <td class="py-3 px-4 text-sm text-slate-600">${idx + 1}</td>
            <td class="py-3 px-4 text-sm font-medium text-slate-900">${pgw.nama}</td>
            <td class="py-3 px-4 text-sm text-slate-700">${pgw.jabatan}</td>
            <td class="py-3 px-4 text-sm">
              <span class="px-2.5 py-1 rounded-full text-xs font-medium ${
                pgw.status === "Aktif"
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
              }">
                ${pgw.status}
              </span>
            </td>
            <td class="py-3 px-4 text-sm font-medium text-slate-800 text-right">${formatRupiah(pgw.gaji)}</td>
            <td class="py-3 px-4 text-center no-print">
              <button
                onclick="deletePegawai('${pgw.id}')"
                class="text-xs px-2.5 py-1 rounded bg-rose-50 text-rose-600 hover:bg-rose-100 font-medium"
              >
                Hapus
              </button>
            </td>
          </tr>
        `
        )
        .join("");

      return `
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-5">
          <div class="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
            <h3 class="font-semibold text-slate-800">Departemen: ${departemen}</h3>
            <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-700">
              ${items.length} Orang (Urut A–Z)
            </span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-50 text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200">
                  <th class="py-2.5 px-4 w-12">No</th>
                  <th class="py-2.5 px-4">Nama Pegawai</th>
                  <th class="py-2.5 px-4">Jabatan</th>
                  <th class="py-2.5 px-4">Status</th>
                  <th class="py-2.5 px-4 text-right">Gaji Pokok</th>
                  <th class="py-2.5 px-4 text-center no-print">Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${rows}
              </tbody>
            </table>
          </div>
        </div>
      `;
    })
    .join("");
}

// Bangun ulang isi laporan cetak setiap kali dicetak agar pegawai baru selalu masuk
function buildPrintReport() {
  const printArea = document.getElementById("print-report-area");
  if (!printArea) return;

  const groups = getGroupedByDepartemen();
  const now = new Date();
  const tanggalCetak = now.toLocaleString("id-ID", {
    dateStyle: "full",
    timeStyle: "short"
  });
  const tanggalTtd = now.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const sectionsHtml = Object.entries(groups)
    .filter(([, items]) => items.length > 0)
    .map(([departemen, items]) => {
      const subtotalGaji = items.reduce((sum, p) => sum + (Number(p.gaji) || 0), 0);
      const tableRows = items
        .map(
          (pgw, i) => `
          <tr>
            <td style="border:1px solid #cbd5e1;padding:6px 8px;">${i + 1}</td>
            <td style="border:1px solid #cbd5e1;padding:6px 8px;">${pgw.nama}</td>
            <td style="border:1px solid #cbd5e1;padding:6px 8px;">${pgw.jabatan}</td>
            <td style="border:1px solid #cbd5e1;padding:6px 8px;">${pgw.status}</td>
            <td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:right;">${formatRupiah(pgw.gaji)}</td>
          </tr>
        `
        )
        .join("");

      return `
        <div style="margin-bottom:18px;break-inside:avoid;page-break-inside:avoid;">
          <h3 style="margin:0 0 6px 0;font-size:14px;color:#0f172a;">Kategori Departemen: ${departemen} (${items.length} Pegawai)</h3>
          <table style="width:100%;border-collapse:collapse;font-size:12px;">
            <thead>
              <tr style="background:#f1f5f9;">
                <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:left;width:40px;">No</th>
                <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:left;">Nama (A–Z)</th>
                <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:left;">Jabatan</th>
                <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:left;">Status</th>
                <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:right;">Gaji Pokok</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
              <tr style="background:#f8fafc;font-weight:bold;">
                <td colspan="4" style="border:1px solid #cbd5e1;padding:6px 8px;text-align:right;">Subtotal ${departemen}</td>
                <td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:right;">${formatRupiah(subtotalGaji)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
    })
    .join("");

  const grandTotalGaji = pegawaiList.reduce((sum, p) => sum + (Number(p.gaji) || 0), 0);

  const tandaTanganHtml = `
    <div style="margin-top:32px;display:flex;justify-content:flex-end;width:100%;break-inside:avoid;page-break-inside:avoid;">
      <div style="width:260px;text-align:center;font-family:Arial,sans-serif;font-size:12px;line-height:1.5;color:#0f172a;">
        <p style="margin:0;">${KOTA_TANDA_TANGAN}, ${tanggalTtd}</p>
        <p style="margin:2px 0 0 0;font-weight:bold;">${JABATAN_DIREKTUR}</p>
        <p style="margin:0;color:#475569;">${NAMA_PERUSAHAAN}</p>
        <div style="height:70px;margin:10px 20px 6px 20px;border-bottom:1px solid #0f172a;"></div>
        <p style="margin:0;font-weight:bold;text-decoration:underline;">${NAMA_DIREKTUR}</p>
      </div>
    </div>
  `;

  printArea.innerHTML = `
    <div style="font-family:Arial,sans-serif;color:#0f172a;padding:12px;">
      <div style="border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:14px;">
        <h2 style="margin:0;font-size:18px;">LAPORAN DATA KEPEGAWAIAN (SIMPEG ${NAMA_PERUSAHAAN.toUpperCase()})</h2>
        <p style="margin:4px 0 0 0;font-size:12px;color:#475569;">
          Dicetak pada: ${tanggalCetak} | Total Pegawai: <strong>${pegawaiList.length}</strong> | Total Gaji: <strong>${formatRupiah(grandTotalGaji)}</strong>
        </p>
      </div>

      ${sectionsHtml || "<p>Tidak ada data pegawai untuk dicetak.</p>"}

      ${tandaTanganHtml}
    </div>
  `;
}

function printLaporanPDF() {
  buildPrintReport();
  window.print();
}

function renderAll() {
  renderSummary();
  renderGroupedPegawai();
  buildPrintReport();
}

document.addEventListener("DOMContentLoaded", () => {
  loadData();
  populateDepartemenSelect();
  checkSession();

  document.getElementById("login-form").addEventListener("submit", handleLogin);
  document.getElementById("pegawai-form").addEventListener("submit", handleAddPegawai);
});