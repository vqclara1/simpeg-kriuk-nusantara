const NAMA_PERUSAHAAN = "Makanan Ringan Kriuk Nusantara";
const KOTA_TANDA_TANGAN = "Surabaya";
const NAMA_DIREKTUR = "H. Wijaya Kusuma, S.E., M.B.A.";
const JABATAN_DIREKTUR = "Direktur Perusahaan";

let pegawaiList = [];
let memorySessionUser = null;

function setSessionUser(username) {
  memorySessionUser = username;
  try {
    localStorage.setItem(SESSION_KEY, username);
  } catch (err) {
    console.warn("localStorage tidak tersedia, memakai sesi memori:", err);
  }
}

function getSessionUser() {
  try {
    return localStorage.getItem(SESSION_KEY) || memorySessionUser;
  } catch (err) {
    return memorySessionUser;
  }
}

function clearSessionUser() {
  memorySessionUser = null;
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (err) {
    console.warn("Gagal menghapus sesi localStorage:", err);
  }
}

function loadData() {
  const fallbackData = typeof DEFAULT_PEGAWAI !== "undefined" ? [...DEFAULT_PEGAWAI] : [];
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      pegawaiList = Array.isArray(parsed) && parsed.length > 0 ? parsed : fallbackData;
    } else {
      pegawaiList = fallbackData;
      saveData();
    }
  } catch (err) {
    console.warn("Gagal memuat data dari localStorage:", err);
    pegawaiList = fallbackData;
  }
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pegawaiList));
  } catch (err) {
    console.warn("Gagal menyimpan data ke localStorage:", err);
  }
}

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(angka) || 0);
}

function getDeptList() {
  return typeof KATEGORI_DEPARTEMEN !== "undefined"
    ? KATEGORI_DEPARTEMEN
    : ["Keuangan & Akuntansi", "SDM & Administrasi", "Operasional & Gedung", "Teknologi Informasi"];
}

// Urutkan sesuai abjad nama (A-Z)
function getSortedPegawai(list = pegawaiList) {
  return [...list].sort((a, b) =>
    String(a.nama || "").localeCompare(String(b.nama || ""), "id", { sensitivity: "base" })
  );
}

// Kelompokkan per kategori departemen (urut A-Z)
function getGroupedByDepartemen(list = pegawaiList) {
  const deptList = getDeptList();
  const sorted = getSortedPegawai(list);
  const groups = {};

  deptList.forEach((dept) => {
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

function getFilteredPegawai() {
  const searchVal = (document.getElementById("filter-search")?.value || "").trim().toLowerCase();
  const deptVal = document.getElementById("filter-departemen")?.value || "ALL";
  const statusVal = document.getElementById("filter-status")?.value || "ALL";

  return pegawaiList.filter((pgw) => {
    const matchSearch =
      !searchVal ||
      String(pgw.id || "").toLowerCase().includes(searchVal) ||
      String(pgw.nama || "").toLowerCase().includes(searchVal) ||
      String(pgw.jabatan || "").toLowerCase().includes(searchVal) ||
      String(pgw.departemen || "").toLowerCase().includes(searchVal);

    const matchDept = deptVal === "ALL" || pgw.departemen === deptVal;
    const matchStatus = statusVal === "ALL" || pgw.status === statusVal;

    return matchSearch && matchDept && matchStatus;
  });
}

// --- LOGIN & SESSION ---
function checkSession() {
  const user = getSessionUser();
  const loginView = document.getElementById("login-view");
  const dashboardView = document.getElementById("dashboard-view");
  const reportView = document.getElementById("report-view");
  const userBadge = document.getElementById("active-user-label");

  if (!loginView || !dashboardView) return;

  if (user) {
    loginView.classList.add("hidden");
    dashboardView.classList.remove("hidden");
    if (reportView) reportView.classList.add("hidden");
    if (userBadge) userBadge.textContent = `Login sebagai: ${user} | ${NAMA_PERUSAHAAN}`;
    renderAll();
  } else {
    dashboardView.classList.add("hidden");
    if (reportView) reportView.classList.add("hidden");
    loginView.classList.remove("hidden");
  }
}

function handleLogin(event) {
  if (event) event.preventDefault();

  const usernameInput = document.getElementById("login-username");
  const passwordInput = document.getElementById("login-password");
  const errorEl = document.getElementById("login-error");

  const username = usernameInput ? usernameInput.value.trim() : "";
  const password = passwordInput ? passwordInput.value.trim() : "";

  if (!username || !password) {
    if (errorEl) {
      errorEl.textContent = "Username dan password wajib diisi.";
      errorEl.classList.remove("hidden");
    }
    return false;
  }

  if (errorEl) errorEl.classList.add("hidden");
  setSessionUser(username);
  checkSession();
  return false;
}

function quickDemoLogin() {
  const usernameInput = document.getElementById("login-username");
  const passwordInput = document.getElementById("login-password");
  const errorEl = document.getElementById("login-error");

  if (usernameInput) usernameInput.value = "admin.kriuk";
  if (passwordInput) passwordInput.value = "123456";
  if (errorEl) errorEl.classList.add("hidden");

  setSessionUser("admin.kriuk");
  checkSession();
}

function handleLogout() {
  clearSessionUser();
  checkSession();
}

// --- CRUD PEGAWAI ---
function handleAddPegawai(event) {
  if (event) event.preventDefault();

  const namaInput = document.getElementById("pgw-nama");
  const jabatanInput = document.getElementById("pgw-jabatan");
  const deptInput = document.getElementById("pgw-departemen");
  const statusInput = document.getElementById("pgw-status");
  const gajiInput = document.getElementById("pgw-gaji");

  const nama = namaInput ? namaInput.value.trim() : "";
  const jabatan = jabatanInput ? jabatanInput.value.trim() : "";
  const departemen = deptInput ? deptInput.value : getDeptList()[0];
  const status = statusInput ? statusInput.value : "Aktif";
  const gaji = Number(gajiInput ? gajiInput.value : 0);

  if (!nama || !jabatan) return false;

  pegawaiList.push({
    id: `PGW-${Date.now().toString().slice(-4)}`,
    nama,
    jabatan,
    departemen,
    status,
    gaji
  });

  saveData();
  renderAll();

  if (event && event.target) event.target.reset();
  if (statusInput) statusInput.value = "Aktif";
  return false;
}

function deletePegawai(id) {
  pegawaiList = pegawaiList.filter((item) => item.id !== id);
  saveData();
  renderAll();
}

function resetDefaultData() {
  if (typeof DEFAULT_PEGAWAI !== "undefined") {
    pegawaiList = [...DEFAULT_PEGAWAI];
    saveData();
    renderAll();
  }
}

// --- RENDER DASHBOARD & LAPORAN ---
function populateDepartemenSelects() {
  const deptList = getDeptList();

  const formSelect = document.getElementById("pgw-departemen");
  if (formSelect) {
    formSelect.innerHTML = deptList
      .map((dept) => `<option value="${dept}">${dept}</option>`)
      .join("");
  }

  const filterSelect = document.getElementById("filter-departemen");
  if (filterSelect) {
    const currentVal = filterSelect.value || "ALL";
    filterSelect.innerHTML =
      `<option value="ALL">Semua Departemen</option>` +
      deptList.map((dept) => `<option value="${dept}">${dept}</option>`).join("");
    filterSelect.value = currentVal;
  }
}

function renderSummary() {
  const totalEl = document.getElementById("stat-total");
  const aktifEl = document.getElementById("stat-aktif");
  const gajiEl = document.getElementById("stat-gaji");
  const deptSummaryEl = document.getElementById("dept-summary-list");

  const totalPegawai = pegawaiList.length;
  const totalAktif = pegawaiList.filter((p) => p.status === "Aktif").length;
  const totalGaji = pegawaiList.reduce((acc, p) => acc + (Number(p.gaji) || 0), 0);

  if (totalEl) totalEl.textContent = totalPegawai;
  if (aktifEl) aktifEl.textContent = totalAktif;
  if (gajiEl) gajiEl.textContent = formatRupiah(totalGaji);

  if (deptSummaryEl) {
    const groups = getGroupedByDepartemen();
    deptSummaryEl.innerHTML = Object.entries(groups)
      .map(([dept, items]) => `
        <div class="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm">
          <span class="font-medium text-slate-700">${dept}</span>
          <span class="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-semibold">${items.length} pegawai</span>
        </div>
      `)
      .join("");
  }
}

function renderGroupedPegawai() {
  const container = document.getElementById("grouped-pegawai-container");
  if (!container) return;

  const filtered = getFilteredPegawai();
  const groups = getGroupedByDepartemen(filtered);
  const entries = Object.entries(groups).filter(([, items]) => items.length > 0);

  if (entries.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500">
        Tidak ada data pegawai yang cocok dengan filter atau data masih kosong.
      </div>
    `;
    return;
  }

  container.innerHTML = entries
    .map(([departemen, items]) => {
      const rows = items
        .map((pgw, idx) => `
          <tr class="border-b border-slate-100 hover:bg-slate-50">
            <td class="py-3 px-4 text-sm text-slate-600">${idx + 1}</td>
            <td class="py-3 px-4 text-sm text-slate-500 font-mono">${pgw.id}</td>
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
                type="button"
                onclick="deletePegawai('${pgw.id}')"
                class="text-xs px-2.5 py-1 rounded bg-rose-50 text-rose-600 hover:bg-rose-100 font-medium"
              >
                Hapus
              </button>
            </td>
          </tr>
        `)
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
                  <th class="py-2.5 px-4">ID / NIK</th>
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

// Menyusun isi laporan terbaru (termasuk pegawai baru, urut A-Z per departemen, + tanda tangan direktur)
function buildReportContentHtml() {
  const groups = getGroupedByDepartemen(pegawaiList);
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
        .map((pgw, i) => `
          <tr>
            <td style="border:1px solid #cbd5e1;padding:6px 8px;">${i + 1}</td>
            <td style="border:1px solid #cbd5e1;padding:6px 8px;">${pgw.id}</td>
            <td style="border:1px solid #cbd5e1;padding:6px 8px;">${pgw.nama}</td>
            <td style="border:1px solid #cbd5e1;padding:6px 8px;">${pgw.jabatan}</td>
            <td style="border:1px solid #cbd5e1;padding:6px 8px;">${pgw.status}</td>
            <td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:right;">${formatRupiah(pgw.gaji)}</td>
          </tr>
        `)
        .join("");

      return `
        <div style="margin-bottom:18px;break-inside:avoid;page-break-inside:avoid;">
          <h3 style="margin:0 0 6px 0;font-size:14px;color:#0f172a;">Kategori Departemen: ${departemen} (${items.length} Pegawai)</h3>
          <table style="width:100%;border-collapse:collapse;font-size:12px;">
            <thead>
              <tr style="background:#f1f5f9;">
                <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:left;width:40px;">No</th>
                <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:left;">ID / NIK</th>
                <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:left;">Nama (A–Z)</th>
                <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:left;">Jabatan</th>
                <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:left;">Status</th>
                <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:right;">Gaji Pokok</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
              <tr style="background:#f8fafc;font-weight:bold;">
                <td colspan="5" style="border:1px solid #cbd5e1;padding:6px 8px;text-align:right;">Subtotal ${departemen}</td>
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

  return `
    <div style="font-family:Arial,sans-serif;color:#0f172a;padding:12px;">
      <div style="border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:14px;">
        <h2 style="margin:0;font-size:18px;">LAPORAN DATA KEPEGAWAIAN — ${NAMA_PERUSAHAAN.toUpperCase()}</h2>
        <p style="margin:4px 0 0 0;font-size:12px;color:#475569;">
          Dibuat pada: ${tanggalCetak} | Total Pegawai: <strong>${pegawaiList.length}</strong> | Total Gaji: <strong>${formatRupiah(grandTotalGaji)}</strong>
        </p>
      </div>

      ${sectionsHtml || "<p>Tidak ada data pegawai pada laporan.</p>"}

      ${tandaTanganHtml}
    </div>
  `;
}

function refreshReportViews() {
  const html = buildReportContentHtml();
  const screenReportBody = document.getElementById("report-document-body");
  const printArea = document.getElementById("print-report-area");

  if (screenReportBody) screenReportBody.innerHTML = html;
  if (printArea) printArea.innerHTML = html;
}

// Munculkan laporan dulu di layar (tidak langsung memicu dialog cetak)
function showLaporanView() {
  refreshReportViews();
  const dashboardView = document.getElementById("dashboard-view");
  const reportView = document.getElementById("report-view");

  if (dashboardView) dashboardView.classList.add("hidden");
  if (reportView) {
    reportView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function backToDashboard() {
  const reportView = document.getElementById("report-view");
  const dashboardView = document.getElementById("dashboard-view");

  if (reportView) reportView.classList.add("hidden");
  if (dashboardView) dashboardView.classList.remove("hidden");
}

function printDisplayedReport() {
  refreshReportViews();
  window.print();
}

function renderAll() {
  renderSummary();
  renderGroupedPegawai();
  refreshReportViews();
}

function initApp() {
  loadData();
  populateDepartemenSelects();
  checkSession();

  const loginForm = document.getElementById("login-form");
  const pegawaiForm = document.getElementById("pegawai-form");
  const searchInput = document.getElementById("filter-search");
  const deptFilter = document.getElementById("filter-departemen");
  const statusFilter = document.getElementById("filter-status");

  if (loginForm) loginForm.addEventListener("submit", handleLogin);
  if (pegawaiForm) pegawaiForm.addEventListener("submit", handleAddPegawai);
  if (searchInput) searchInput.addEventListener("input", renderGroupedPegawai);
  if (deptFilter) deptFilter.addEventListener("change", renderGroupedPegawai);
  if (statusFilter) statusFilter.addEventListener("change", renderGroupedPegawai);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}