# Monoland

Game 3D di browser untuk anak TK sampai SD: latihan membaca, menulis, dan mengaji.

## Teknologi

- HTML, CSS, dan JavaScript biasa, tanpa framework dan tanpa bundler
- [Three.js](https://threejs.org) r160 untuk 3D, disimpan di `public/vendor`
- Web Audio untuk suara, MediaRecorder untuk latihan ucapan (suara anak tidak pernah keluar dari HP)
- localStorage untuk progres, service worker untuk main tanpa internet
- Tidak ada server, database, akun, iklan, atau pelacak

## Menjalankan

```bash
npm run build   # menyusun folder dist/ yang ditayangkan
npm run dev     # buka http://localhost:5173
```

## Isi folder

| Folder | Isi |
| --- | --- |
| `public/js/core.js` | render, suara, simpanan, partikel |
| `public/js/data.js` | kata, kalimat, cerita, hijaiyah, dan susunan level |
| `public/js/models.js`, `anak.js` | model balok Oyen, Mono, benda, dan tema |
| `public/js/baca.js`, `nulis.js`, `ngaji.js`, `ucap.js`, `tanding.js` | permainan |
| `public/js/mainan.js`, `penjaga.js` | permainan tambahan 1.1 dan cara tanding penjaga dunia (susunannya di `SUSUNAN`, `data.js`) |
| `public/js/coba.js` | Pulau Coba-Coba (8 kegiatan bebas), Lapangan Gerak, dan ringkasan minat dan gerak untuk menu Ortu. Catatannya (`S.minat`, `S.motorik`, `S.tangan`, `S.ideLog`) hanya ada di HP |
| `public/js/lintas.js` | pembuka 3D dan layar pindah 3D (portal, lompat, balon, kendaraan tiap dunia). Gambar diamnya dibuat `tools/ikon/pembuka.py` |
| `public/js/peta.js`, `taman.js`, `studio.js`, `telur.js` | peta, taman, gambar jadi Mono, telur |
| `public/js/ui.js` | tampilan, profil, menu orang tua |
| `public/audio` | suara dan musik; peta potongannya di `js/suara-map.js` |
| `tools/sw.mjs` | pembuat service worker, dijalankan Vercel saat build |
| `tests/android.py` | meniru aplikasi Android: tanpa internet, tombol kembali, mikrofon, dan bagikan laporan |
| `tests/temuan.py` | temuan user testing: ulangi, jalur lari, nama terlarang, suku kata aman, dan pindah alamat |
| `tests/baru.py` | mengecek hitung, tamu, stiker, hafalan, rekaman, dan laporan |
| `tests/main.py` | bot yang memainkan level otomatis (butuh Python dan Playwright) |
| `tests/belang.py` | mencari permukaan yang berebut tampil (kedip belang) di semua layar, plus layar terberat |
| `tests/ringan.py` | mutu mengikuti kelas kartu grafis HP, suara dibongkar per ucapan |
| `tests/nempel.py` | mencari dua permukaan yang menempel rata langsung dari bentuknya, termasuk layar pembuka dan layar pindah |
| `tests/cepat.py` | anak yang mencet cepat: jawaban benar tetap diterima setelah salah pencet |

Menambah kata: isi `KATA` dan `BD` (model balok), lalu tambahkan rekaman suaranya.

## Deploy

Hubungkan repo ini ke Vercel. Semua pengaturan, termasuk header keamanan, ada di `vercel.json`.

## Lisensi

Kode dan karya di repo ini milik pembuatnya. Lisensi karya pihak lain ada di folder `lisensi/`.

## Aplikasi Android

Proyeknya ada di folder `android`. Berkas gamenya diambil langsung dari `public`, jadi tidak perlu disalin. Aplikasinya sengaja tidak meminta izin internet.

1. Di Android Studio, buka folder `android` (bukan folder induknya), lalu tunggu sinkronisasi selesai.
2. Sambungkan HP dengan USB debugging menyala, lalu tekan Run. Untuk APK tes: menu Build, Build APK(s).
3. Untuk Play Store: naikkan `versionCode` di `android/app/build.gradle`. Kalau nomor versinya ganti, samakan `versionName` di situ dengan `VERSI` di `public/js/core.js`. Setelah itu buka menu Build, Generate Signed App Bundle. Simpan berkas kunci dan sandinya di tempat aman, jangan dimasukkan ke repo ini.

## Kamus kata terlarang

Daftarnya ada di `tools/kata-terlarang.txt`. Setelah mengubahnya, jalankan `node tools/kata.mjs` untuk memperbarui `public/js/kata.js`.
