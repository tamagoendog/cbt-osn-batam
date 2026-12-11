# CBT OSN Biologi — MAN Batam

Ujian berbasis komputer untuk pelatihan OSN Biologi SMA: pre-test, mid-test, post-test. Halaman statis (GitHub Pages), tanpa server.

- `index.html` — halaman ujian siswa
- `guru.html` — skor, peta kemampuan siswa × topik, analisis butir, CSV
- `config.js` — daftar ujian, URL Google Sheet
- `bank/pub.json`, `bank/guru.key.json` — kunci tanda tangan tiket ujian (yang privat terenkripsi password guru)
- `bank/<ujian>.json` — soal tanpa kunci
- `bank/<ujian>.kunci.json` — kunci terenkripsi (AES-GCM, PBKDF2 200.000×), hanya terbuka di halaman guru dengan password
- `apps-script.gs` — penampung jawaban di Google Sheet (opsional)

## Membuka ujian
Ujian tidak terjadwal dan tidak dibuka dari file. Pengajar membukanya kapan saja dari panel guru:
1. Buka `guru.html`, masuk dengan password, pilih tab **Buka ujian**.
2. Pilih jendela masuk (misalnya 30 menit), tekan **Buka ujian**, lalu bagikan linknya (ada tombol WhatsApp).
3. Siswa membuka link itu, mengisi nama dan kelas, lalu menekan Mulai. Setelah jendela masuk lewat, link tidak bisa dipakai masuk lagi; siswa yang sudah masuk tetap mengerjakan sampai timernya habis.
4. Jawaban tersimpan otomatis di perangkat siswa. Kalau halaman tertutup, siswa membuka link yang sama dan masuk dengan nama dan kelas yang sama.

Link ditandatangani (ECDSA P-256) dengan kunci privat yang hanya terbuka dengan password guru, jadi siswa tidak bisa membuat link sendiri. Link yang sudah dibagikan tidak bisa dibatalkan.

## Absensi ujian
Setiap pembukaan punya daftar hadir sendiri di tab **Absensi ujian**: nama, kelas, waktu masuk, selisih dari waktu dibuka, waktu selesai, durasi, status, dan jumlah pindah tab. Waktu masuk dicatat saat siswa menekan Mulai. Dengan Google Sheet, siswa yang masuk tetapi belum mengumpulkan juga tercatat; tanpa Google Sheet, siswa baru muncul setelah jawabannya diimpor.

## Mengumpulkan jawaban
- **Dengan Google Sheet (disarankan):** ikuti petunjuk di `apps-script.gs`, lalu tempel URL `/exec` ke `submitUrl`. Di halaman guru, tekan **Ambil dari Google Sheet**.
- **Tanpa Google Sheet:** siswa mengirim file `.json` atau kode `CBT1.…`, misalnya lewat WhatsApp. Di halaman guru, seret filenya atau tempel kodenya di tab **Impor jawaban**.

Data di halaman guru tersimpan di browser pengajar. Pakai tombol **Cadangkan** sebelum pindah perangkat.

## Penilaian
Bobotnya K 1, P 2, N 4. Soal B/S dinilai bertingkat: 4 benar dapat skor penuh, 3 benar dapat setengahnya, 2 benar atau kurang dapat 0. Setiap topik bernilai maksimal 7, totalnya 70.

Profil dibaca dari persentase skor per tingkat:
- **P1:** K di bawah 60%.
- **P2:** P di bawah 50%.
- **P3:** N di bawah 50%.
- **P4:** N minimal 50%.

Bendera `!` muncul pada topik yang soal dasarnya salah tetapi soal B/S-nya mendapat poin. Itu tanda kemungkinan menebak.

## Menambah atau mengubah soal (mid-test, post-test)
Sumber soal yang berisi kunci **tidak disimpan di repo ini**. Simpan di komputer sendiri, lalu jalankan:

```
node tools/build.mjs src/midtest.src.json PASSWORD_GURU
```

Perintah itu menghasilkan `bank/midtest.json` dan `bank/midtest.kunci.json`. Unggah keduanya, lalu buka ujiannya dari panel guru. Kalau password guru diganti, jalankan juga `node tools/keygen.mjs PASSWORD_BARU`.

## Catatan keamanan
Kunci jawaban dan kunci tiket aman selama password guru tidak tersebar. Jam yang dipakai untuk jendela masuk dan waktu absensi adalah jam perangkat siswa. Siswa yang paham teknis bisa membaca soal lebih awal dari `bank/*.json`, jadi unggah soal mid-test dan post-test mendekati hari ujiannya.
