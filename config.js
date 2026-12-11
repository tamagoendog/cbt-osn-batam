// Pengaturan CBT OSN Biologi — MAN Batam
// Ujian dibuka dari panel guru (guru.html → Buka ujian), bukan dari file ini.
window.CBT_CONFIG = {
  sekolah: 'MAN Batam',
  pengajar: 'M Iqbal Maulana Zita',
  ujian: [
    { id: 'pretest',  judul: 'Pre-test',  sub: 'Pemetaan kemampuan awal' },
    { id: 'midtest',  judul: 'Mid-test',  sub: 'Setelah Sesi 5 (Bioselmol)' },
    { id: 'posttest', judul: 'Post-test', sub: 'Setelah Sesi 10 (Genevo)' }
  ],
  // Jadwal tatap muka (Sabtu 19.00–21.00 WIB). Materi tiap sesi terbuka untuk siswa mulai jam 'mulai'.
  jadwal: [
    { id: 's01', mulai: '2026-12-12T19:00:00+07:00', judul: 'Kimia Kehidupan' },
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
