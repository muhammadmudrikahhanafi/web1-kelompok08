# Logbook Kelompok 08

Catatan proyek CR7kos, kelas 3A. Ringkasan B dan C disusun dari riwayat Git. Rencana tindak lanjut perlu ditinjau pemilik tugas.

## Minggu ke-1 (28–31 Desember 2026)

| Anggota | Yang dikerjakan dan bukti | Kendala | Rencana minggu depan |
| --- | --- | --- | --- |
| A | Menguji formulir survei, memperbaiki pengelolaan data penghuni dengan bantuan Codex, serta mengajukan [PR #1](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/pull/1) dan [PR #2](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/pull/2). | Empat halaman di folder proyek masih kosong sehingga alur lengkap belum bisa diuji. | Uji halaman rekan, tindak lanjuti ulasan kedua PR, lalu uji ketujuh halaman setelah penggabungan. |
| B · Asikin | Menyesuaikan halaman Tentang serta tombol aturan di [3305b37](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/3305b37e2d94620df1228bc4f5da84dc9ee2d201), memperbaiki JavaScript di [c3652ed](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/c3652ed08c4043eaa9740872f5a308409ec5fa42) dan menambahkan halaman Laporan di [7d92255](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/7d92255b37f26f467fcd53dec1053f15b1216b99). | Struktur folder dan kapitalisasi jalur aset sempat berbeda. | Periksa kembali hasil integrasi Tentang dan Laporan. |
| C · Athaya | Menata bagian admin di [d6fb19a](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/d6fb19a0596efa58c0895ac10b94a4d158c15795), memperbaiki Kamar di [9976f3f](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/9976f3f31be271520ee5d10b2b3e37dd882c0dc1) dan melengkapi halaman melalui [f10e690](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/f10e690384a22550914c5c62a8abc662f69fe8d4). | Terdapat dua susunan folder dan filter luar tidak cocok dengan data kartu. | Cocokkan versi gabungan dengan perubahan di cabang Kamar. |

### Keputusan tim minggu ini

- Sesuai [pembagian tugas](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/80748ec28dad41b2d1a9f56a35364aa32bdbd959), Mudrikah (A) menangani Beranda, Kontak, Data Penghuni dan penggabungan kode. Asikin (B) menangani Tentang dan Laporan. Athaya (C) menangani Kamar & Harga dan Ringkasan.
- Beranda, Kontak dan Data Penghuni memakai [data kamar yang sama](../assets/js/kos.js) agar jumlah kamar kosong mengikuti perubahan data penghuni.
- Setiap fitur dikerjakan di cabang terpisah. Sebelum digabungkan ke `main`, setiap pull request (PR) diperiksa oleh minimal satu anggota lain. Temuan pengujian halaman rekan dicatat di GitHub Issues.

### Catatan ketua (A)

| Tanggal (WITA) | Kegiatan dan bukti |
| --- | --- |
| 28 Des | Mengunggah [struktur awal CR7kos](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/7dcd859a5f9b4be0d016e5d9eb6e31fa264b3e9f) ke `main`. |
| 29 Des | Membuka [PR #1 untuk survei](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/pull/1) dan meminta Asikin meninjau [menu ponsel](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/3d77a5af799f61b886f03c7349dc89f24e96cd21), [validasi tanggal WITA](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/53cca198ca4399b894b4002c8fd4654ccf3ddcfc) dan [informasi sisa kamar](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/6d88439b8c4634b5ba7eec92d109565599619b10). |
| 29 Des | Membuka [PR #2 untuk Data Penghuni](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/pull/2) dan meminta Athaya meninjau [kapasitas kamar](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/46b48dc49ad0dddb23fc355e5c21ee64b4c27810), [validasi nama dan nomor kamar](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/f7cc47183538daa3219c6830ad400b4bb80b2ef0), [pencarian dan Reset](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/569f77113a0f680be406f71758d6dd442e2219ab) serta [fokus tombol](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/b446c4a7bf652397e45370d4693981f1cb37b492). |
| 30 Des | Mencatat temuan pengujian otomatis di [issue #3 untuk Asikin](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/issues/3) dan [issue #4 untuk Athaya](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/issues/4), lalu [memperbarui logbook](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/d20180c511a2cb134679fd547873337421837a94). |

### Kendala dan tindak lanjut

- **Data Penghuni** — Perubahan di tab lain sempat menghilangkan isian formulir. Setelah [perbaikan](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/6f6d98acb5e45fe033497b715452fdffe69f77e5), isian tetap terlihat. Tombol Simpan atau Hapus dinonaktifkan sampai formulir dibuka kembali.
- **Tentang** — Pada [versi Asikin](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/blob/f976fba37717f3c572f83eb48cdbe09e9ce659c4/Rumah_kos_asikin/tentang.html), huruf besar dan kecil pada jalur CSS dan JavaScript berbeda dengan nama folder. Kedua berkas gagal dimuat pada server uji.
- **Kamar & Harga dan Ringkasan** — Halaman Kamar belum menandai menu aktif. Pada [Ringkasan versi Athaya](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/blob/f08936e85dcb7cbd77d78268c0af9f4b9beae866/admin/index.html), lima berkas pendukung gagal dimuat. Jumlah kamar tampil 0 dan menu bertumpuk pada lebar 375 px.

### Hasil pengujian

- **Uji manual oleh A** — Formulir Kontak menampilkan ringkasan untuk data yang valid serta menampilkan pesan kesalahan saat nama kosong atau format email salah.
- **Uji otomatis di Chrome** — Pada lebar 375, 768 dan 1280 px, Beranda, Kontak dan Data Penghuni tidak mengalami gulir horizontal atau galat di Console. Menu ponsel menutup saat tautan dipilih. Pada simulasi pergantian hari dari 23.59 ke 00.01 WITA, formulir menolak tanggal kemarin dan menerima tanggal hari ini. Rincian uji 29 Desember ada di [catatan pengujian lokal](pengujian.md).
- **Simulasi lokal 30 Desember** — Codex menjalankan 25 pemeriksaan otomatis pada salinan gabungan kedua PR. Semuanya berhasil. Saat B05 terisi, tipe Nyaman penuh dan tiga kamar tipe lain masih kosong. Saat semua kamar terisi, tombol Tambah nonaktif. Setelah B05 dikosongkan, ringkasan survei kembali menunjukkan satu kamar Nyaman tersedia.

### Status per 30 Desember

Kedua PR masih menunggu ulasan dan kedua issue masih terbuka. Uji silang manual oleh A belum tercatat. Setelah letak berkas disamakan, A akan menguji `tentang.html`, `admin/laporan.html`, `kamar.html` dan `admin/index.html` pada lebar 375, 768 dan 1280 px, lalu mencatat hasilnya di issue terkait.

OpenAI Codex membantu menulis perubahan kode, menjalankan pengujian otomatis, menyusun dokumentasi dan menyiapkan commit.

### 31 Desember · Integrasi dan pengujian ulang

| Bukti | Temuan dan tindakan |
| --- | --- |
| [PR #7](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/pull/7) dan [PR #8](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/pull/8) | Perubahan galeri, mode gelap dan cetak dari Mudrikah masuk ke cabang Tentang dan Laporan. Keduanya masih memerlukan integrasi ke main. |
| [PR #9](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/pull/9) | Mudrikah menyatukan cabang melalui akun sendiri dengan bantuan Codex. Riwayat Athaya dipertahankan. Untuk menyelesaikan konflik digunakan dua halaman dari paket penyesuaian Kamar dan Ringkasan serta file bersama hasil integrasi. |
| [0d74137](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/0d74137a994c8b41ea848de8513c36c73680ed68) dan [b5bb7f3](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/b5bb7f30aaec224fbc4976b060521cef39eab162) | Fokus keyboard sempat kembali ke gedung saat Esc langsung diikuti Enter. Uji ulang menampilkan foto terakhir di tiga lebar layar. |
| [061ccea](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/061ccea37463becb1c6a8ade71269dd50f1668c2) | Enam gambar dengan izin belum jelas diganti dengan foto berlisensi dari Wikimedia Commons. Sumber dicantumkan di Tentang dan README. |
| [Hasil uji otomatis](pengujian.md) | Ketujuh halaman diuji lokal. Pengujian oleh Codex dicatat terpisah dari review anggota. |

### 31 Desember · Latihan presentasi dan perbaikan

- Saat mencoba membuka Beranda, Mudrikah merekam pesan `Cannot GET /web1-kelompok08/index.html`. Setelah penggabungan folder, beranda ada di akar repositori. [Pengaturan Live Server](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/1d4b3a306cc663abaebeee43eb971b8b0804cbca) membuat alamat lama tetap dapat dipakai tanpa menyalin berkas situs.
- Dengan bantuan Codex, Mudrikah memperbaiki [formulir Data penghuni](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/02c8343d79312686577e839468e9e1d444a3a502). Perubahan dari tab kedua kini terdeteksi sejak jendela formulir mulai terbuka. Tab pertama menyimpan isian di layar dan meminta pengguna memeriksa data terbaru sebelum mencoba lagi.
- Uji otomatis di Chrome mencakup tujuh halaman pada 375, 768 dan 1280 px. Rincian ada di [hasil uji](pengujian.md). Bukti pengujian sebelumnya tersedia di [issue #3](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/issues/3#issuecomment-8247040443), [issue #4](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/issues/4#issuecomment-8247041096) dan [PR #9](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/pull/9#issuecomment-8247041739). Uji ini dicatat terpisah dari uji silang manual anggota.

**Tindak lanjut.** Permintaan review PR #9 sudah dikirim ke Asikin dan Athaya. Perlu tinjauan langsung oleh anggota lain, pencatatan uji silang, refleksi pribadi B dan C, penggabungan ke main dan pengujian GitHub Pages sebelum perekaman.
