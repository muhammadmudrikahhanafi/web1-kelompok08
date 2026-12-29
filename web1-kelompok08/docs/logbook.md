# Logbook Kelompok 08

Isi setiap minggu berdasarkan kegiatan nyata. Salin satu blok untuk setiap minggu tambahan. Hubungkan catatan dengan issue, commit, dan pull request yang sesuai.

## Minggu ke-1 (28–30 Desember 2026)

| Anggota | Yang dikerjakan dan bukti | Kendala | Rencana minggu depan |
| --- | --- | --- | --- |
| A | Menguji formulir survei, memperbaiki pengelolaan data penghuni dengan bantuan Codex, serta mengajukan [PR #1](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/pull/1) dan [PR #2](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/pull/2). | Empat halaman di folder proyek masih kosong sehingga alur lengkap belum bisa diuji. | Uji halaman rekan, tindak lanjuti ulasan kedua PR, lalu uji ketujuh halaman setelah penggabungan. |
| B | | | |
| C | | | |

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
