# Pengujian lokal CR7kos

Pada 25 Desember 2026, pengujian otomatis dijalankan di Chrome 159.0.8154.113 melalui HTTP lokal. Hasil ini berlaku untuk prototipe. Ulangi setelah tim menyunting proyek dan menerbitkannya di GitHub Pages.

| Pemeriksaan | Hasil yang diamati |
| --- | --- |
| [Nu HTML Checker](bukti/validator.txt) versi 26.12.22, lokal | Tujuh halaman aplikasi tanpa error dan peringatan. Belum ada pemeriksaan URL terbit di validator.w3.org. |
| [Beranda • Lighthouse mobile 12.8.2](bukti/skor-index.webp) | Performance 94, Accessibility 100 |
| [Ringkasan • Lighthouse mobile 12.8.2](bukti/skor-admin.webp) | Performance 93, Accessibility 100 |
| Chrome, lebar 375, 768, dan 1280 px | Seluruh 21 kombinasi sama lebar dengan viewport. Satu h1 dan satu aria-current aktif per halaman. Keenam foto dan dua denah berhasil dimuat. Tabel laporan memiliki area gulir internal. |
| Console | Tidak terdeteksi error JavaScript, error console atau respons HTTP 400 ke atas dalam skenario uji. |
| Papan ketik | Alur tambah dan hapus dengan Tab serta Enter berhasil di desktop. Enter berfungsi untuk pengurutan dan ubah. Panah kiri dan kanan mengganti foto. Escape menutup foto, menutup offcanvas dan membatalkan hapus. Belum menguji semua jalur Tab secara manual. |
| Website publik | Navigasi ponsel, perbesaran enam foto di dua halaman, putar dan jeda audio 11,54 detik, transkrip, filter kamar mandi dalam, pilihan kamar, validasi nama dan email serta ringkasan survei berhasil. |
| Filter admin | Belum lunas menghasilkan 3 baris, ditambah kata “angKAsa” menjadi 1 baris. Mengganti status ke Lunas menghasilkan 0. Reset mengembalikan 8 baris. |
| Modal | Nama duplikat dan kamar terisi ditolak. Berhasil menambah penghuni fiktif di A03, mengubah pembayaran, membatalkan hapus, lalu menghapus dengan konfirmasi. Toast muncul dan jumlah baris kembali menjadi 8. |
| Nilai sewa | Tagihan awal Rp7.400.000, penerimaan Rp4.600.000. Penambahan A03 menaikkan tagihan menjadi Rp8.050.000. Pelunasan menaikkan penerimaan menjadi Rp5.250.000. Penghapusan mengembalikan angka awal. |
| Penyimpanan | Data dari versi sebelumnya tersalin di alamat yang sama. Data tetap ada setelah reload. Perubahan admin memperbarui katalog pada tab lain. Ketika akses penyimpanan diblokir, peringatan muncul dan 8 baris awal tetap dapat dibaca. |

Pengukuran ini dijalankan terpisah dari pengujian interaksi. Beranda memprioritaskan foto gedung dan memberi prioritas rendah pada gambar kecil. Hasil Lighthouse dapat berubah sesuai perangkat dan kondisi jaringan.

## Uji silang yang perlu dilakukan anggota

Gunakan Tab dan Shift+Tab sejak membuka halaman sampai semua fungsi terjangkau. Periksa fokus, kontras, menu ponsel, mode gelap, cetak laporan, tata letak di ponsel fisik dan kondisi jaringan lambat. Tinjau validitas HTML melalui [W3C Validator](https://validator.w3.org/nu/) pada alamat yang telah dipublikasikan. Simpan bukti terbaru dan catat temuan di issue GitHub.
