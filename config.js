// Pengaturan CBT OSN Biologi — MAN Batam
// Ujian dibuka dari panel guru (guru.html → Buka ujian), bukan dari file ini.
window.CBT_CONFIG = {
  sekolah: 'MAN Batam',
  pengajar: 'M Iqbal Maulana Zita',
  // URL Web App Google Apps Script (lihat README). Kosongkan bila belum dipasang:
  // jawaban tetap bisa diunduh siswa sebagai file dan diimpor di halaman guru.
  submitUrl: '',
  ujian: [
    { id: 'pretest',  judul: 'Pre-test',  sub: 'Pemetaan kemampuan awal' },
    { id: 'midtest',  judul: 'Mid-test',  sub: 'Setelah Sesi 5 (Bioselmol)' },
    { id: 'posttest', judul: 'Post-test', sub: 'Setelah Sesi 10 (Genevo)' }
  ]
};
