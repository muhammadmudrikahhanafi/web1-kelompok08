# Catatan Audit Revisi CR7kos — Asikin

## Perbaikan yang diterapkan pada paket
- Referensi tiga gambar di `kamar.html` diselaraskan dengan berkas SVG yang benar-benar tersedia.
- Dashboard memakai Bootstrap lokal di `admin/vendor/` dan urutan pemuatan skrip: Bootstrap bundle, `assets/js/kos.js`, lalu `admin/js/data.js`.
- Sidebar admin disesuaikan agar tampil sebagai sidebar tetap pada layar desktop dan tetap menjadi offcanvas pada layar kecil.
- Ringkasan admin sekarang memanggil fungsi perhitungan dari data lokal saat halaman dimuat, bukan hanya mengandalkan angka awal yang tertulis di HTML.
- `TOTAL_KAMAR` ditetapkan sebagai konstanta bersama dalam `admin/js/data.js`.

## Pemeriksaan yang berhasil dilakukan
- Pemeriksaan sintaks JavaScript dengan `node --check` untuk `assets/js/main.js`, `assets/js/kos.js`, dan `admin/js/data.js`.
- Pemindaian referensi lokal pada seluruh file HTML: tidak ditemukan referensi `src`/`href` lokal yang hilang.
- Pemeriksaan struktur paket: enam aset SVG, audio jadwal, tiga halaman admin, dan file pendukung tersedia.
- Perhitungan data awal dari delapan penghuni: tagihan Rp7.400.000, diterima Rp4.600.000, sisa Rp2.800.000.
- Skenario A03 secara aritmetika: setelah ditambahkan belum lunas, tagihan Rp8.050.000; setelah lunas, diterima Rp5.250.000; setelah dihapus, angka kembali ke nilai awal.

## Belum dapat dinyatakan selesai
- Uji interaksi melalui browser/Live Server dan pengukuran overflow pada 375, 768, dan 1280 px belum berhasil dijalankan dalam lingkungan pemeriksaan ini.
- Audio `jadwal.mp3` sudah memiliki kontrol pemutar; transkrip HTML tetap perlu dicocokkan dengan mendengarkan audio secara langsung.
- Validasi W3C belum dilakukan.
- Commit, push, dua Pull Request, review PR survei, dan pengisian Issue #3/logbook harus dilakukan atau dibuktikan pada repository GitHub kelompok. Paket ZIP tidak membuat aktivitas GitHub tersebut secara otomatis.

## Catatan versi
Bootstrap lokal yang tersedia dalam paket ini adalah Bootstrap 5.1.1. Jika dosen mensyaratkan versi 5.3.x secara khusus, ganti kedua berkas di `admin/vendor/` dengan distribusi resmi versi tersebut dan uji ulang komponen offcanvas.
