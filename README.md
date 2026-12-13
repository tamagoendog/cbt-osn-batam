# CBT OSN Biologi — MAN Batam

Ujian berbasis komputer untuk pelatihan OSN Biologi SMA: pre-test, mid-test, post-test. Halaman statis (GitHub Pages), tanpa server.

- `index.html` — halaman ujian siswa
- `guru.html` — skor, peta kemampuan siswa × topik, analisis butir, CSV
- `config.js` — daftar ujian, jadwal sesi
- `materi/` — slide tiap sesi, terenkripsi
- `bank/pub.json`, `bank/guru.key.json` — kunci tanda tangan tiket ujian (yang privat terenkripsi password guru)
- `bank/<ujian>.json` — soal tanpa kunci
- `bank/<ujian>.kunci.json` — kunci terenkripsi (AES-GCM, PBKDF2 200.000×), hanya terbuka di halaman guru dengan password

## Membuka ujian
Ujian tidak terjadwal dan tidak dibuka dari file. Pengajar membukanya kapan saja dari panel guru:
1. Buka `guru.html`, masuk dengan password, pilih tab **Buka ujian**.
2. Pilih jendela masuk (misalnya 30 menit), tekan **Buka ujian**, lalu bagikan linknya (ada tombol WhatsApp).
3. Siswa membuka link itu, mengisi nama dan kelas, lalu menekan Mulai. Setelah jendela masuk lewat, link tidak bisa dipakai masuk lagi; siswa yang sudah masuk tetap mengerjakan sampai timernya habis.
4. Jawaban tersimpan otomatis di perangkat siswa. Kalau halaman tertutup, siswa membuka link yang sama dan masuk dengan nama dan kelas yang sama.

Link ditandatangani (ECDSA P-256) dengan kunci privat yang hanya terbuka dengan password guru, jadi siswa tidak bisa membuat link sendiri. Link bisa ditutup lebih awal dengan tombol **Tutup sekarang**; pengecekannya memakai jam server.

## Absensi ujian
Setiap pembukaan punya daftar hadir sendiri di tab **Absensi ujian**: nama, kelas, waktu masuk, selisih dari waktu dibuka, waktu selesai, durasi, status, dan jumlah pindah tab. Waktu masuk dicatat saat siswa menekan Mulai. Daftar diperbarui langsung dari server, termasuk siswa yang masuk tetapi belum mengirim.

## Materi dan jadwal
Halaman siswa memuat materi 10 sesi (slide per halaman, bisa diunduh sebagai PDF). Tiap materi terbuka otomatis mulai jam `mulai` di `config.js` → `jadwal`; ubah tanggal atau jam di sana.

## Geser kelas dan absensi sesi
Jam sesi bisa dipindah dari panel guru, tab **Geser kelas**, tanpa mengubah file: pilih tanggal dan jam baru (WIB) lalu tekan **Geser**. Centang *geser juga semua sesi sesudahnya* untuk memundurkan atau memajukan sisa jadwal dengan selisih yang sama, dan isi catatan bila perlu. **Kembalikan** memakai lagi jadwal awal dari `config.js`. Jadwal baru tersimpan di Firebase `cbt/jadwal` dan langsung berlaku di halaman siswa: materi terbuka di jam baru, dan absensi sesi terbuka 30 menit sebelum sampai 30 menit sesudah sesi (2 jam) di jam baru.

Siswa mengisi absensi sendiri di beranda selama jendela itu. Tab **Absensi sesi** di panel guru menampilkan daftar hadir tiap sesi, tambah manual, hapus, CSV per sesi, dan rekap semua sesi. Setelah masuk ke panel guru, semua materi bisa dipratinjau di perangkat itu.

File di `materi/` terenkripsi supaya tidak bisa dibuka langsung dari repo, tetapi kuncinya ikut dimuat halaman dan pengecekan jadwal memakai jam perangkat. Ini penghalang untuk akses biasa, bukan pengaman: siswa yang paham teknis tetap bisa membuka lebih awal. Untuk membuat ulang file materi: `node tools/materi.mjs FOLDER` (lihat komentar di file itu).

## Penyimpanan hasil (Firebase)
Jawaban dan absensi tersimpan otomatis di Firebase Realtime Database (project Tamadog, Singapura):
- Saat siswa menekan **Mulai**, nama, kelas, dan waktu masuk tercatat (waktu dari server). Jawaban disinkronkan setiap beberapa detik selama ujian.
- Saat siswa menekan **Kirim**, jawabannya terkunci di server. Kalau internet putus, siswa diberi tombol **Kirim ulang** dan kode cadangan `CBT1.…` untuk diimpor manual.
- Panel guru masuk dengan akun Firebase pengajar (email + password). Tab **Pantau langsung** menampilkan siapa yang sedang mengerjakan, jumlah soal terjawab, sisa waktu, dan pindah tab.

Aturan keamanan ada di `database.rules.json` (salinan dari yang terpasang di Firebase console): siswa masuk anonim dan hanya bisa menulis datanya sendiri, hanya selama link pembukaan masih berlaku, dan tidak bisa mengubah jawaban setelah mengirim. Hanya akun pengajar yang bisa membaca hasil, membuka ujian, dan menutup link lebih awal.

Akun pengajar: pemilik (uid di aturan) ditambah setiap uid yang terdaftar di `cbt/guru` di database. Untuk menambah guru: buat akunnya di Firebase console → Authentication → Add user, lalu tambahkan `cbt/guru/<uid>` (hanya pemilik yang bisa menulis daftar ini). Untuk mencabut akses, hapus entri itu.

## Pembahasan setelah sesi selesai
Setelah ujian selesai, pengajar menandai sesinya selesai dari panel guru → tab **Pembahasan** → **Tandai selesai & terbitkan**. Sejak itu kartu ujian di halaman siswa berubah dari CBT menjadi **pembahasan per butir**: soal, kunci, jawaban siswa (bila tersimpan di perangkatnya) beserta skornya, dan penjelasan. Untuk B/S, tiap pernyataan punya alasannya sendiri. Link langsung: `index.html#p=pretest` (ada tombol salin dan WhatsApp).

- Kunci yang diterbitkan selalu kunci resmi dari `bank/<ujian>.kunci.json`, ditulis ke `cbt/bahas/<ujian>` di Firebase. Teks pembahasan diedit di tab itu dan drafnya disimpan di `cbt/rahasia/bahasDraf/<ujian>` (hanya pengajar).
- Draf awal pre-test ada di `bank/pretest.bahas.json`. Kalau kunci di draf berbeda dengan kunci resmi, panel menandai butir itu agar teksnya dicek.
- Jangan simpan draf mid-test atau post-test di repo sebelum ujiannya, karena isinya membuka kunci. Pakai **Impor draf** di panel, atau ketik langsung di sana.
- **Tarik kembali** menghapus pembahasan dari server, dan kartu ujian kembali seperti semula.
- Panel memperingatkan bila masih ada link ujian aktif atau siswa yang sedang mengerjakan saat menerbitkan.

## Penilaian
Bobotnya K 1, P 2, N 4. Soal B/S dinilai bertingkat: 4 benar dapat skor penuh, 3 benar dapat setengahnya, 2 benar atau kurang dapat 0. Pre-test dan post-test paralel: 10 topik × 3 tingkat, tiap topik maksimal 7, total 70. Mid-test hanya Bioselmol: 5 topik × 2 soal per tingkat, tiap topik maksimal 14, total 70. Tab **Kemajuan pre → post** di panel guru membandingkan skor per topik untuk siswa yang ikut keduanya (dicocokkan lewat nama dan kelas).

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
