# CBT OSN Biologi — MAN Batam

Ujian berbasis komputer untuk pelatihan OSN Biologi SMA: pre-test, mid-test, post-test. Halaman statis (GitHub Pages), tanpa server.

- `index.html` — halaman ujian siswa
- `guru.html` — skor, peta kemampuan siswa × topik, analisis butir, CSV
- `config.js` — buka/tutup ujian, token, URL Google Sheet
- `bank/<ujian>.json` — soal tanpa kunci
- `bank/<ujian>.kunci.json` — kunci terenkripsi (AES-GCM, PBKDF2 200.000×), hanya terbuka di halaman guru dengan password
- `apps-script.gs` — penampung jawaban di Google Sheet (opsional)

## Hari ujian
1. Pastikan ujian berstatus `buka` di `config.js` dan beri tahu siswa tokennya.
2. Siswa membuka link, memilih ujian, mengisi nama, kelas, dan token.
3. Jawaban tersimpan otomatis di perangkat siswa. Kalau halaman tertutup, siswa masuk lagi dengan nama dan kelas yang sama, dan waktunya tetap berjalan.
4. Setelah selesai, jawaban terkirim ke Google Sheet (kalau `submitUrl` diisi). Siswa juga selalu bisa mengunduh file jawaban atau menyalin kode `CBT1.…` sebagai cadangan.
5. Selesai ujian, ubah status ke `tutup`.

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

Perintah itu menghasilkan `bank/midtest.json` dan `bank/midtest.kunci.json`. Unggah keduanya, lalu ubah status di `config.js`.

## Catatan keamanan
Token di `config.js` hanya menyaring siswa yang belum diberi tahu, bukan pengaman sungguhan. Kunci jawaban aman selama password guru tidak tersebar. Siswa yang paham teknis bisa membaca soal lebih awal dari `bank/*.json`, jadi unggah soal mid-test dan post-test mendekati hari ujiannya.
