# Laporan Proyek — CR7kos

## 1. Pendahuluan
CR7kos merupakan rancangan website informasi rumah kos mahasiswa dan dashboard admin. Proyek menerapkan HTML5, CSS3, JavaScript dasar, desain responsif, serta Bootstrap 5.3 pada dashboard.

## 2. Tujuan
1. Menyajikan informasi tipe kamar, fasilitas, aturan tinggal, dan kontak.
2. Menyediakan dashboard ringkasan, data penghuni, dan laporan sewa.
3. Menerapkan manipulasi DOM melalui pencarian, filter, tambah, hapus, dan pembaruan status pembayaran.
4. Mengembangkan proyek kelompok menggunakan Git dan GitHub.

## 3. Implementasi
Website publik terdiri dari Beranda, Tentang, Kamar, dan Kontak. Halaman Tentang memiliki galeri ilustrasi, audio jadwal survei beserta transkrip, tiga aturan tinggal, serta tombol buka/tutup semua aturan. Dashboard terdiri dari Ringkasan, Data Penghuni, dan Laporan. Data simulasi disimpan di localStorage agar perubahan penghuni dapat dihitung ulang pada laporan.

## 4. Data dan perhitungan awal
CR7kos mempunyai 12 kamar: 3 Hemat dengan tarif Rp650.000, 5 Nyaman dengan tarif Rp900.000, dan 4 Lega dengan tarif Rp1.250.000 per bulan. Kondisi awal delapan kamar terisi: dua Hemat, empat Nyaman, dan dua Lega. Tagihan Rp7.400.000, diterima Rp4.600.000, dan sisa Rp2.800.000.

## 5. Pengujian yang harus dilakukan
| Skenario | Hasil yang diharapkan |
|---|---|
| Buka laporan pertama kali | 12 kamar, 8 terisi, 4 kosong; tagihan Rp7.400.000; diterima Rp4.600.000; sisa Rp2.800.000 |
| Tambah penghuni A03 tipe Hemat dengan status belum lunas | Tagihan menjadi Rp8.050.000; diterima tetap Rp4.600.000; sisa menjadi Rp3.450.000 |
| Tandai A03 lunas | Tagihan tetap Rp8.050.000; diterima menjadi Rp5.250.000; sisa menjadi Rp2.800.000 |
| Hapus A03 | Angka kembali ke kondisi awal |
| Uji tombol aturan | Tombol membuka/menutup tiga details saja; transkrip tidak berubah |
| Uji responsif | Periksa 375 px, 768 px, dan 1280 px |

Isi kolom hasil aktual dan lampirkan tangkapan layar setelah pengujian benar-benar dilakukan. Jangan menyatakan pengujian berhasil sebelum dijalankan.

## 6. Batasan
Proyek merupakan antarmuka front-end. Tidak ada server, database, maupun autentikasi sungguhan. Data penghuni tersimpan lokal pada browser yang digunakan.

## 7. Dokumentasi
Tambahkan identitas anggota, tautan repository, tautan GitHub Pages, tautan Pull Request, tangkapan layar, dan tautan video presentasi kelompok sebelum pengumpulan.
