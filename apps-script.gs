// Google Apps Script: penampung jawaban CBT di Google Sheet.
// 1. Buat Google Sheet baru → Ekstensi → Apps Script → tempel file ini.
// 2. Ganti KUNCI_BACA dengan password pengajar (sama dengan password halaman guru).
// 3. Terapkan → Deployment baru → Jenis: Aplikasi web → Jalankan sebagai: Saya →
//    Yang memiliki akses: Siapa saja → Terapkan. Salin URL /exec ke config.js (submitUrl).
const KUNCI_BACA = 'GANTI_DENGAN_PASSWORD_GURU';
const NAMA_SHEET = 'Jawaban';

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(NAMA_SHEET);
  if (!sh) {
    sh = ss.insertSheet(NAMA_SHEET);
    sh.appendRow(['diterima', 'ujian', 'nama', 'kelas', 'selesai', 'durasi_menit', 'pindah_tab', 'json']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (!d || !d.exam || !d.nama || !(d.jawab || d.tipe === 'absen')) throw new Error('format');
    sheet_().appendRow([new Date(), d.tipe === 'absen' ? d.exam + ' (masuk)' : d.exam, String(d.nama).slice(0, 60), String(d.kelas).slice(0, 30), d.selesai,
      Math.round((d.durasiDetik || 0) / 60), d.pelanggaran || 0, JSON.stringify(d).slice(0, 45000)]);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  if ((e.parameter.key || '') !== KUNCI_BACA) return out({ error: 'kunci salah' });
  const vals = sheet_().getDataRange().getValues().slice(1);
  const rows = [];
  for (const v of vals) {
    if (e.parameter.exam && String(v[1]).replace(' (masuk)', '') !== e.parameter.exam) continue;
    try { rows.push(JSON.parse(v[7])); } catch (err) {}
  }
  return out({ rows });
}
