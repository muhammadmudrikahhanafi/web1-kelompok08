# Logbook Kelompok 08

Isi setiap minggu berdasarkan kegiatan nyata. Salin satu blok untuk setiap minggu tambahan. Hubungkan catatan dengan issue, commit, dan pull request yang sesuai.

## Minggu ke-1 (29 Desember 2026)

| Anggota | Yang dikerjakan dan bukti | Kendala | Rencana minggu depan |
| --- | --- | --- | --- |
| A | Menguji formulir Kontak dengan data valid, nama kosong, dan email salah. Perubahan berbantuan Codex pada [menu ponsel](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/3d77a5af799f61b886f03c7349dc89f24e96cd21), [tanggal WITA](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/53cca198ca4399b894b4002c8fd4654ccf3ddcfc), [ketersediaan kamar](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/6d88439b8c4634b5ba7eec92d109565599619b10). | Empat halaman masih kosong di cabang survei sehingga alur lintas halaman belum bisa diuji lengkap. | Samakan lokasi file dengan tim, minta tinjauan pull request dan uji ulang setelah integrasi. |
| B | | | |
| C | | | |

### Catatan ketua · Anggota A · 28–30 Desember 2026 (WITA)

| Tanggal | Kegiatan dan bukti |
| --- | --- |
| 28 Des | Mengunggah [struktur awal CR7kos](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/7dcd859a5f9b4be0d016e5d9eb6e31fa264b3e9f) ke `main`. |
| 29 Des | Membuka [PR #1 · Survei](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/pull/1) dan meminta Asikin memeriksa menu ponsel, tanggal kunjungan dan informasi sisa kamar. |
| 29 Des | Membuka [PR #2 · Data penghuni](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/pull/2) dan meminta Athaya memeriksa pengelolaan penghuni. [Dokumen pembagian tugas](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/80748ec28dad41b2d1a9f56a35364aa32bdbd959) mencatat tanggung jawab A atas Beranda, Kontak, Data Penghuni dan integrasi. |
| 30 Des | Mencatat temuan uji otomatis di [issue #3 · Tentang](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/issues/3) untuk Asikin serta [issue #4 · Kamar dan Ringkasan](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/issues/4) untuk Athaya. |

#### Kendala dan perbaikan

- **Data penghuni.** Perubahan di tab lain sempat menutup formulir dan menghilangkan isian. [Perbaikan dua tab](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/6f6d98acb5e45fe033497b715452fdffe69f77e5) mempertahankan isian dan menonaktifkan tombol Simpan atau Hapus sampai formulir dibuka kembali.
- **Tentang.** Pada [versi yang diuji](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/blob/f976fba37717f3c572f83eb48cdbe09e9ce659c4/Rumah_kos_asikin/tentang.html), jalur CSS dan JavaScript berbeda huruf besar dan kecil dengan nama folder. Kedua berkas gagal dimuat di server lokal yang membedakan kapitalisasi.
- **Kamar dan Ringkasan.** Penanda menu aktif belum ada di halaman Kamar. Pada [Ringkasan](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/blob/f08936e85dcb7cbd77d78268c0af9f4b9beae866/admin/index.html), lima berkas pendukung gagal dimuat. Total kamar terbaca 0 dan menu bertumpuk pada lebar 375 px.

Bukti perubahan lain pada Data Penghuni mencakup [kapasitas kamar](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/46b48dc49ad0dddb23fc355e5c21ee64b4c27810), [validasi nama dan nomor kamar](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/f7cc47183538daa3219c6830ad400b4bb80b2ef0), [pencarian dan Reset](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/569f77113a0f680be406f71758d6dd442e2219ab) serta [fokus tombol](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/commit/b446c4a7bf652397e45370d4693981f1cb37b492). Langkah dan hasil [pengujian lokal](pengujian.md) dicatat terpisah.

**Status saat dicatat, 30 Desember.** Kedua PR masih menunggu ulasan dan kedua issue masih terbuka. Temuan pada halaman teman berasal dari pengujian otomatis oleh OpenAI Codex. Uji silang manual oleh A belum tercatat.

**Rencana minggu depan.** Uji sendiri halaman teman pada lebar 375, 768 dan 1280 px. Tambahkan hasilnya ke masing-masing issue. Tindak lanjuti ulasan PR, samakan letak berkas dan uji tujuh halaman setelah integrasi.

Keputusan tim minggu ini …

### Bukti uji branch fitur/mudrikah-survei

- Uji manual oleh A pada formulir survei berhasil untuk tiga kondisi di atas.
- Uji otomatis lokal dengan bantuan Codex di Chrome mencakup Beranda, Kontak dan Data Penghuni pada lebar 375, 768 dan 1280 px. Tidak ditemukan gulir horizontal pada halaman atau galat Console dalam skenario tersebut.
- Setelah memilih tautan, menu ponsel menutup. Pada simulasi pergantian hari dari 23.59 ke 00.01 WITA, tanggal kemarin ditolak dan tanggal hari ini diterima.
- Saat B05 diisi dari tab admin, tipe Nyaman penuh dan tiga kamar tipe lain masih kosong. Saat seluruh kamar terisi, formulir menampilkan pemberitahuan. Setelah B05 dikosongkan, ringkasan survei kembali menampilkan satu kamar Nyaman tersedia.
- Cek kembali kamar.html, tentang.html, admin/index.html dan admin/laporan.html bersama pemilik halaman sebelum pengujian gabungan.

Codex membantu menulis perubahan kode, menjalankan pengujian otomatis, menyusun dokumentasi, dan menyiapkan commit. Catatan ini belum mencakup uji silang antaranggota.

## Minggu ke-2 (tanggal …)

| Anggota | Yang dikerjakan dan bukti | Kendala | Rencana minggu depan |
| --- | --- | --- | --- |
| A | | | |
| B | | | |
| C | | | |

Keputusan tim minggu ini …

Temuan dan tindak lanjut …

## Minggu ke-3 (tanggal …)

| Anggota | Yang dikerjakan dan bukti | Kendala | Rencana minggu depan |
| --- | --- | --- | --- |
| A | | | |
| B | | | |
| C | | | |

Keputusan tim minggu ini …

Temuan dan tindak lanjut …
