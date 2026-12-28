# Proposal Proyek — Rumah Kos Asik
**Tema:** Rumah Kos Mahasiswa  
**Organisasi fiktif:** Rumah Kos Asik  
**Tagline:** Hunian Nyaman, Kuliah Lebih Tenang.

## 1. Pengguna Sasaran
**Calon penghuni/mahasiswa:** membutuhkan informasi tipe kamar, harga, fasilitas, dan cara menghubungi pengelola. Website publik membantu calon penghuni membandingkan pilihan kamar sebelum bertanya lebih lanjut.

**Pengelola kos:** membutuhkan tampilan ringkasan jumlah kamar dan data penghuni. Dashboard menyediakan contoh fitur pencarian, filter, tambah, dan hapus data.

## 2. Peta Situs
Website publik: Beranda (`index.html`) → Tentang (`tentang.html`), Kamar (`kamar.html`), Kontak (`kontak.html`). Tautan Admin menuju dashboard.
Dashboard: Ringkasan (`admin/index.html`) → Data Penghuni (`admin/data.html`) → Laporan (`admin/laporan.html`). Dashboard menyediakan tautan kembali ke website.

## 3. Wireframe (deskripsi)
**Beranda mobile:** header dan navigasi bertumpuk; hero dengan judul dan tombol; tiga kartu keunggulan; footer.
**Beranda desktop:** navigasi horizontal; hero lebar; tiga kartu keunggulan dalam satu baris; panel informasi.
**Data dashboard mobile:** navbar; menu; judul; input pencarian dan filter bertumpuk; tabel dapat digulir horizontal.
**Data dashboard desktop:** sidebar kiri; area konten; pencarian dan filter sejajar; tabel penuh; modal tambah data.

## 4. Identitas Visual
- Navy: `#142B4A`
- Biru: `#2878B8`
- Biru muda: `#EAF4FC`
- Putih: `#FFFFFF`
- Font: Arial, sans-serif.

## 5. Pembagian Peran
| Anggota | Website statis | Dashboard | Tanggung jawab |
|---|---|---|---|
| A (Ketua) | Beranda | Ringkasan | Integrasi repo, struktur, README, GitHub Pages |
| B | Tentang dan Kamar | Laporan | Panduan gaya dan responsif |
| C | Kontak | Data Penghuni | Interaksi data dan pengujian |

Ganti identitas A, B, dan C dengan anggota kelompok sebenarnya.

## 6. Struktur Data Dashboard
| Kolom | Keterangan |
|---|---|
| ID | Nomor unik penghuni |
| Nama | Nama penghuni |
| Kamar | Nomor kamar |
| Telepon | Kontak penghuni |
| Status | Aktif, Menunggu, Nonaktif |

## 7. Batasan
Proyek merupakan antarmuka front-end. Tidak ada server, database, maupun autentikasi sungguhan. Data contoh dapat kembali ke kondisi awal saat halaman dimuat ulang.
