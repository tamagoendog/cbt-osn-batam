// Pengaturan CBT OSN Biologi — MAN Batam
// Ubah file ini saja untuk membuka/menutup ujian atau mengganti token.
window.CBT_CONFIG = {
  sekolah: 'MAN Batam',
  pengajar: 'M Iqbal Maulana Zita',
  // URL Web App Google Apps Script (lihat README). Kosongkan bila belum dipasang:
  // jawaban tetap bisa diunduh siswa sebagai file dan diimpor di halaman guru.
  submitUrl: '',
  ujian: [
    { id: 'pretest',  judul: 'Pre-test',  sub: 'Pemetaan kemampuan awal', status: 'buka',  token: 'BATAM1' },
    { id: 'midtest',  judul: 'Mid-test',  sub: 'Setelah Sesi 5 (Bioselmol)', status: 'tutup', token: '' },
    { id: 'posttest', judul: 'Post-test', sub: 'Setelah Sesi 10 (Genevo)',   status: 'tutup', token: '' }
  ]
};
