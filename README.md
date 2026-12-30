# CR7kos
**Tema:** Rumah Kos Mahasiswa  
**Tagline:** Hunian nyaman untuk mahasiswa.

## Deskripsi
Website publik dan dashboard admin untuk simulasi pengelolaan rumah kos CR7kos. Proyek memakai HTML5, CSS3, JavaScript, dan Bootstrap 5 pada dashboard. Tidak menggunakan server, database, atau autentikasi sungguhan. Data penghuni disimpan di `localStorage` browser agar perubahan pada halaman Data Penghuni terbaca pada halaman Laporan.

## Anggota Kelompok
- Anggota A: [Nama dan NPM]
- Anggota B: [Nama dan NPM]
- Anggota C: [Nama dan NPM]

## Peta Halaman
### Website publik
- `index.html` — Beranda
- `tentang.html` — Profil, galeri, audio jadwal, transkrip, dan aturan tinggal
- `kamar.html` — Informasi tiga tipe kamar
- `kontak.html` — Informasi kontak simulasi dan formulir

### Dashboard admin
- `admin/index.html` — Ringkasan 12 kamar
- `admin/data.html` — Data penghuni, pencarian, filter, tambah, hapus, dan status pembayaran
- `admin/laporan.html` — Rekap tagihan, penerimaan, sisa, dan cetak

## Struktur aset
- `assets/css/style.css` — Gaya website publik
- `assets/js/main.js` — Form kontak dan interaksi aturan tinggal
- `assets/js/kos.js` — Tema, notifikasi simulasi, dan cetak laporan
- `assets/img/` — Ilustrasi galeri kamar (SVG buatan proyek)
- `assets/media/jadwal.mp3` — Audio informasi jadwal survei
- `admin/js/data.js` — Data simulasi bersama untuk halaman admin
- `admin/vendor/` — Bootstrap 5.1.1 lokal (CSS dan bundle JS)

## Data simulasi
CR7kos mempunyai 12 kamar: 3 Hemat (Rp650.000), 5 Nyaman (Rp900.000), dan 4 Lega (Rp1.250.000) per bulan. Kondisi awal delapan kamar terisi dan empat kosong. Total tagihan awal Rp7.400.000, pembayaran diterima Rp4.600.000, dan sisa Rp2.800.000. A03 merupakan kamar Hemat kosong untuk skenario pengujian.

## Cara Menjalankan
Buka folder proyek melalui VS Code, lalu jalankan `index.html` menggunakan ekstensi Live Server. Dashboard tersedia melalui tombol Admin. Dashboard memuat Bootstrap 5.1.1 dari berkas lokal di `admin/vendor/`, sehingga komponen dashboard tidak bergantung pada CDN. Periksa kembali versi Bootstrap yang diminta dosen jika harus menggunakan versi tertentu.

## Catatan sebelum pengumpulan
1. Ganti nama anggota, alamat dan nomor telepon simulasi dengan informasi yang disepakati kelompok.
2. Periksa izin aset sebelum mengganti ilustrasi SVG dengan foto asli.
3. Uji pada lebar 375 px, 768 px, dan 1280 px serta periksa Console browser.
4. Catat commit, PR, hasil review, dan hasil uji nyata pada `docs/logbook.md`.
5. Isi tautan repository, GitHub Pages, serta dokumentasi presentasi setelah tersedia.
