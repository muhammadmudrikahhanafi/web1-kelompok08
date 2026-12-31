# Pengujian lokal CR7kos

## 31 Desember 2026 · Latihan di Live Server

Uji otomatis berbantuan OpenAI Codex pada Chrome 159 di folder kerja cabang integrasi. Uji memakai profil browser sementara dan data fiktif. Perubahan terakhir pada kode aplikasi adalah [02c8343](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/02c8343d79312686577e839468e9e1d444a3a502).

| Skenario | Hasil pengamatan |
| --- | --- |
| Beranda dan harga | Setelah memulai ulang Live Server, `/index.html` dan `/web1-kelompok08/index.html` menampilkan beranda yang sama. Klik Bandingkan harga di kedua alamat pada 375, 768 dan 1280 px membuka tabel di `kamar.html#harga`. Tarif per bulan Rp650.000, Rp900.000 dan Rp1.250.000. |
| Publik | Pada ketiga lebar, filter kamar mandi dalam menghasilkan dua tipe dan luar satu tipe. Galeri berisi enam pilihan foto. Formulir menolak isian kosong dan menampilkan ringkasan survei Nyaman untuk data valid. |
| Admin | Pada ketiga lebar, pencarian dan filter bekerja bersama. Nama ganda ditolak. Setelah A03 ditambah dan dilunasi, penerimaan menjadi Rp5.250.000. Membatalkan penghapusan mempertahankan sembilan baris. Setelah dikonfirmasi, tersisa delapan baris dan Rp4.600.000. Satu klik memanggil fungsi cetak satu kali dalam simulasi. Uji keyboard untuk tambah, ubah, hapus dan cetak juga lulus pada ketiga lebar. |
| Dua tab | Awalnya data baru bisa tertimpa saat animasi buka berlangsung. Uji ulang Tambah, Ubah dan Hapus dengan perubahan di tab kedua menunjukkan peringatan. Tombol konfirmasi dinonaktifkan dan data di tab kedua tetap tersimpan. Setelah formulir dibuka kembali, A03 yang sudah terisi tidak bisa dipilih. |
| Tampilan dan Console | Tujuh halaman pada tiga lebar, tanpa gulir horizontal halaman, galat JavaScript atau respons HTTP gagal pada skenario di atas. |

### Bukti sebelum perbaikan dua tab

Pada [9376bee](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/9376bee54ab90fd540c2bf23822af70e331829a0), uji lokal memeriksa 176 rujukan internal ke halaman, bagian halaman dan aset. Tidak ditemukan sasaran yang hilang. Nu HTML Checker lokal memeriksa tujuh halaman tanpa kesalahan atau peringatan. Lighthouse Mobile mencatat performa dan aksesibilitas 91 dan 100 pada Beranda serta 92 dan 100 pada Ringkasan. Skor di bawah berasal dari pengukuran sebelumnya.

## 31 Desember 2026 · Uji ulang cabang integrasi

Pengujian otomatis dengan OpenAI Codex di Chrome 159.0.8154.113 melalui HTTP lokal menggunakan data fiktif. Versi [061ccea](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/061ccea37463becb1c6a8ade71269dd50f1668c2) diuji melalui HTTP lokal. Foto dan fokus galeri sudah diperbarui. Uji silang anggota dan uji GitHub Pages perlu dicatat terpisah.

| Lingkup | Hasil lokal |
| --- | --- |
| Tata letak dan Console | Tujuh halaman pada 375, 768 dan 1280 px. Lebar konten sesuai layar. Tidak ditemukan galat Console atau pemuatan gagal selama skenario uji. |
| HTML | [Nu HTML Checker 26.12.22 lokal](bukti/validator.txt) melaporkan 0 kesalahan dan 0 peringatan pada tujuh halaman. |
| Beranda dan Tentang | Menu ponsel dapat ditutup. Enam foto, penanda aktif, panah, Esc, audio, transkrip dan tombol aturan berfungsi. |
| Kamar dan Kontak | Filter kamar mandi luar menampilkan Hemat dan filter dalam menampilkan Nyaman serta Lega. Tautan detail Nyaman membawa pilihan ke formulir survei. Nama kosong, email tidak lengkap dan tanggal lampau ditolak. |
| Ringkasan dan Data Penghuni | Sidebar, tema gelap, denah, pencarian bersama filter, reset dan urut diuji. A01 yang terisi dinonaktifkan. Nama Dara Widuri di A03 ditolak karena sudah terdaftar. |
| Perubahan data | Awan Senja di A03 menambah penghuni dari 8 ke 9. Setelah dilunasi, penerimaan menjadi Rp5.250.000. Membatalkan hapus mempertahankan data. Setelah konfirmasi hapus, tersisa 8 penghuni dan penerimaan kembali ke Rp4.600.000. |
| Laporan | Tombol cetak memanggil fungsi cetak satu kali. Hasil cetak simulasi dari mode gelap muat pada satu halaman A4. |
| Lighthouse Mobile | Performa dan aksesibilitas [Beranda](bukti/lokal-beranda.png) 91 dan 100, [Ringkasan](bukti/lokal-ringkasan.png) 94 dan 100. |

### Uji fokus dan akses keyboard

- Buka foto Gedung di Tentang menggunakan Enter. Pindah ke Kamar Hemat menggunakan panah kanan. Tekan Esc dan Enter. Kamar Hemat kembali terbuka. Uji cepat dilakukan dengan tiga jeda di setiap lebar, masing-masing dua kali.
- Tombol Tutup juga memindahkan fokus ke pilihan terakhir. Di Beranda fokus tetap pada tombol perbesar. Pada 375 px, Tab, Enter dan Esc menjalankan menu, sidebar, pergantian tema, pencarian dan reset.
- Di 1280 px, alur pengurutan, tambah, peringatan duplikat, ubah, cetak dan hapus dijalankan dari papan ketik. Pembatalan hapus mempertahankan A03. Setelah konfirmasi, jumlah penghuni kembali ke delapan.
- Halaman publik dan admin diperiksa pada 375, 768 dan 1280 px. Pemeriksaan aksesibilitas otomatis tambahan di 375 dan 1280 px juga mencakup tema gelap admin. Tidak ada pelanggaran yang dilaporkan dalam aturan yang diuji.
- Dengan 0, 12 dan 8 penghuni fiktif, jumlah kosong berturut-turut 12, 0 dan 4. Saat semua kamar terisi, Tambah penghuni dinonaktifkan.

Bandingkan skor di atas dengan versi publik setelah terbit. Periksa dari ponsel tanpa login dan validasi kembali URL publik sebelum merekam.

## 29 Desember 2026 · Data penghuni dan survei

Codex menjalankan pengujian otomatis di Chrome 159.0.8154.113 dengan data fiktif. Uji lintas halaman memakai salinan lokal gabungan `fitur/mudrikah-data` (6f6d98a) dan `fitur/mudrikah-survei` (310da2d). Kedua cabang tetap terpisah di Git. Tangkapan layar terbaru Data Penghuni tersedia untuk [375 px](bukti/admin-data375.webp) dan [1280 px](bukti/admin-data1280.webp).

| Langkah uji | Hasil |
| --- | --- |
| Cari “a02 angKasa Hemat” dan pilih Belum lunas, kemudian Lunas. Urutkan menurut sewa, lalu tekan Reset. | Hasil berubah dari 1 menjadi 0. Reset mengembalikan 8 baris dari A01 dan urutan kamar naik. |
| Buka Tambah saat 8 kamar ditempati. Pilih A03 dan masukkan “DARa   Widuri”. | Delapan nomor terisi tidak dapat dipilih. Peringatan menunjukkan A01. Fokus kembali ke nama dan peringatan hilang saat nama diperbaiki. |
| Pindahkan Bima dari A02 ke A03. Ubah menjadi Lunas di tampilan Belum lunas. | Fokus mengikuti tombol Ubah, lalu mengarah ke Reset saat baris tidak lagi sesuai filter. |
| Pada dialog Hapus tekan Enter. Buka kembali, tekan Tab lalu Enter. | Pertama kali penghapusan batal. Setelah konfirmasi, baris dihapus dan tetap hilang sesudah halaman dimuat ulang. |
| Isi B05, C03, A04 dan A03, lalu muat ulang. Hapus penghuni A03. | Jumlah kamar kosong berubah dari 4 ke 0, lalu 1. Tombol Tambah nonaktif ketika penuh dan aktif kembali setelah penghapusan. |
| Tambah penghuni dari tab kedua saat formulir tambah, ubah atau hapus masih terbuka di tab pertama. | Peringatan muncul dan isian tetap terlihat. Tombol Simpan atau Ya, hapus nonaktif hingga formulir dibuka lagi. |
| Buka Kontak dan admin pada alamat yang sama. Isi semua kamar, lalu kosongkan B05. | Informasi survei berubah dari penuh menjadi satu kamar Nyaman tersedia. Setelah pergantian hari WITA, tanggal kemarin ditolak. |
| Periksa Beranda, Kontak dan Data penghuni pada 375, 768 dan 1280 px. | Tidak ada gulir horizontal halaman atau galat Console selama uji. Nu HTML Checker lokal 26.12.22 tidak melaporkan kesalahan atau peringatan pada ketiga halaman. |

Uji ini belum mencakup empat halaman milik rekan, GitHub Pages, perangkat fisik, atau penilaian sejawat. Skor Lighthouse di bawah berasal dari prototipe lama.

## 25 Desember 2026 · Prototipe awal

Pada 25 Desember 2026, pengujian otomatis dijalankan di Chrome 159.0.8154.113 melalui HTTP lokal. Hasil ini berlaku untuk prototipe. Ulangi setelah tim menyunting proyek dan menerbitkannya di GitHub Pages.

| Pemeriksaan | Hasil yang diamati |
| --- | --- |
| [Nu HTML Checker](bukti/validator.txt) versi 26.12.22, lokal | Tujuh halaman aplikasi tanpa error dan peringatan. Belum ada pemeriksaan URL terbit di validator.w3.org. |
| Beranda · Lighthouse mobile 12.8.2 | Performance 94, Accessibility 100 |
| Ringkasan · Lighthouse mobile 12.8.2 | Performance 93, Accessibility 100 |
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
