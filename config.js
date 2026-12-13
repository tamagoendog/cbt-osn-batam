// Pengaturan CBT OSN Biologi — MAN Batam
// Ujian dibuka dari panel guru (guru.html → Buka ujian), bukan dari file ini.
window.CBT_CONFIG = {
  // Firebase (Realtime Database + Authentication). Nilai ini memang publik; keamanan diatur oleh aturan database.
  firebase: {
    apiKey: 'AIzaSyCSbz3hmqNJbfnJlo7213UHOQJ47dZ1l9Q',
    authDomain: 'tamadog-efe0d.firebaseapp.com',
    databaseURL: 'https://tamadog-efe0d-default-rtdb.asia-southeast1.firebasedatabase.app',
    projectId: 'tamadog-efe0d',
    storageBucket: 'tamadog-efe0d.firebasestorage.app',
    messagingSenderId: '1065411293031',
    appId: '1:1065411293031:web:136bc5c45795d3d20a89c2'
  },
  sekolah: 'MAN Batam',
  pengajar: 'M Iqbal Maulana Zita',
  ujian: [
    { id: 'pretest',  judul: 'Pre-test',  sub: 'Pemetaan kemampuan awal' },
    { id: 'midtest',  judul: 'Mid-test',  sub: 'Setelah Sesi 5 (Bioselmol)' },
    { id: 'posttest', judul: 'Post-test', sub: 'Setelah Sesi 10 (Genevo)' }
  ],
  // Jadwal tatap muka (19.00–21.00 WIB). Absensi sesi terbuka 30 menit sebelum sampai 30 menit sesudah sesi. Materi tiap sesi terbuka untuk siswa mulai jam 'mulai'.
  jadwal: [
    { id: 's01', mulai: '2026-12-13T19:00:00+07:00', judul: 'Kimia Kehidupan' },  // digeser dari Sab 12 Des
    { id: 's02', mulai: '2026-12-19T19:00:00+07:00', judul: 'Arsitektur Sel' },
    { id: 's03', mulai: '2026-12-26T19:00:00+07:00', judul: 'Bioenergetika' },
    { id: 's04', mulai: '2027-01-02T19:00:00+07:00', judul: 'Alur Informasi Genetik' },
    { id: 's05', mulai: '2027-01-09T19:00:00+07:00', judul: 'Siklus Sel, Sinyal, dan Teknik' },
    { id: 's06', mulai: '2027-01-16T19:00:00+07:00', judul: 'Meiosis dan Genetika Mendel' },
    { id: 's07', mulai: '2027-01-23T19:00:00+07:00', judul: 'Pautan, Kromosom Seks, Silsilah' },
    { id: 's08', mulai: '2027-01-30T19:00:00+07:00', judul: 'Genetika Populasi' },
    { id: 's09', mulai: '2027-02-06T19:00:00+07:00', judul: 'Mekanisme Evolusi dan Spesiasi' },
    { id: 's10', mulai: '2027-02-13T19:00:00+07:00', judul: 'Filogenetik dan Evolusi Molekuler' }
  ]
};

// Geser kelas: guru bisa memindah jam sesi dari panel guru (tab Geser kelas). Jadwal baru disimpan di Firebase cbt/jadwal/<id> = {mulai: ms, ...}
// dan menimpa 'mulai' di atas; tanggal di atas tetap dipakai sebagai jadwal awal. Salinan terakhir disimpan di perangkat supaya halaman langsung memakai jadwal baru.
window.terapkanJadwal = ov => {
  for (const j of window.CBT_CONFIG.jadwal) {
    if (!j.mulaiAsli) j.mulaiAsli = j.mulai;
    const g = ov && ov[j.id];
    j.mulai = g && typeof g.mulai === 'number' ? new Date(g.mulai).toISOString() : j.mulaiAsli;
    j.digeser = !!(g && typeof g.mulai === 'number' && Date.parse(j.mulai) !== Date.parse(j.mulaiAsli));
    j.catatan = g && g.catatan || '';
  }
  try { localStorage.setItem('cbt:jadwal', JSON.stringify(ov || {})); } catch (e) {}
};
try { window.terapkanJadwal(JSON.parse(localStorage.getItem('cbt:jadwal') || '{}')); } catch (e) { window.terapkanJadwal({}); }

// Janji yang terisi saat fb.js selesai memuat Firebase. Kalau gagal (misalnya offline), app tetap jalan tanpa sinkron.
window.FBR = new Promise((res, rej) => { window.__fbResolve = res; window.__fbReject = rej; });
window.FBR.catch(() => {});
window.dalam = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
