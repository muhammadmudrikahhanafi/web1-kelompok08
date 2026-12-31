# CR7kos • Rumah Kos Mahasiswa

Bahan belajar Tugas Akhir Pemrograman Web 1 (TIF1303), kelas 3A, Kelompok 08, tema 8. CR7kos adalah rumah kos fiktif berisi 12 kamar di Banjarmasin Utara. Mahasiswa bisa membandingkan kamar dan menyusun rencana survei. Pengelola memeriksa hunian serta sewa untuk satu bulan contoh, Desember 2026.

## Mulai dari sini

1. Buka [repositori kelompok](https://github.com/muhammadmudrikahhanafi/web1-kelompok08) di VS Code. Pilih folder yang langsung berisi `index.html`, `admin/` dan `assets/`. Selama [PR #9](https://github.com/muhammadmudrikahhanafi/web1-kelompok08/pull/9) masih ditinjau, gunakan cabang `integrasi/mudrikah-cr7kos`. Sesudah digabung, gunakan `main`.
2. Dari Explorer VS Code, klik kanan `index.html` yang sejajar dengan `kamar.html` dan pilih **Open with Live Server**. Jika memakai port bawaan, buka [Beranda lokal](http://127.0.0.1:5500/index.html). Jika memakai Python, jalankan `python -m http.server 8000 --bind 127.0.0.1` dari folder tersebut lalu buka [port 8000](http://127.0.0.1:8000/).
3. Klik **Bandingkan harga**. Tabel menampilkan tarif Hemat, Nyaman, dan Lega. Coba satu tipe lalu isi formulir survei. Gunakan tautan **Admin** di kaki halaman dan **Situs publik** untuk kembali.
4. Untuk latihan dengan data awal, buka jendela penyamaran baru. Gunakan alamat dan port yang sama di semua tab uji. Font dan Bootstrap tersedia lokal.

**Jika tab lama menampilkan `Cannot GET /web1-kelompok08/index.html`**, tutup tab berkas lama dan jalankan kembali Live Server dari beranda di folder utama. Pengaturan di [settings.json](.vscode/settings.json) memetakan alamat lama ke folder yang sama. Satu berkas beranda melayani kedua alamat di Live Server.

Ini simulasi antarmuka. Tidak ada autentikasi, basis data, transaksi uang, atau pengiriman pesan. Hanya gunakan data fiktif. Perubahan disimpan di `localStorage` browser, tidak dibagikan ke perangkat lain. Bila penyimpanan ditolak, dashboard menampilkan peringatan dan perubahan hanya berlaku pada halaman saat ini. Untuk mengembalikan contoh, hapus hanya kunci `cr7kos-penghuni-v1` di DevTools → Application → Local Storage lalu muat ulang.

## Peta halaman

| Alamat | Yang bisa dicoba |
| --- | --- |
| [Beranda](index.html) | Enam foto dengan tombol perbesar dan panah, kartu kamar |
| [Kamar & Harga](kamar.html) | Filter, detail, tabel harga, pilihan tipe otomatis ke survei |
| [Tentang](tentang.html) | Galeri, denah kamar, audio jadwal survei dengan transkrip, aturan tinggal |
| [Kontak](kontak.html) | Lokasi fiktif, sisa kamar sesuai pilihan tipe, validasi nama, email, tanggal dan jam WITA |
| [Ringkasan](admin/index.html) | Kartu jumlah, grafik proporsi sewa, daftar tunggakan, denah interaktif |
| [Data penghuni](admin/data.html) | Cari, filter, urutkan, tambah, ubah, hapus, peringatan, notifikasi sukses |
| [Laporan](admin/laporan.html) | Total dan rincian per tipe kamar, cetak atau simpan PDF dari browser |

## Pembagian tugas Kelompok 08

Kode A, B dan C mengikuti urutan pada daftar kelas. Tabel ini menunjukkan tanggung jawab yang direncanakan. Catat hasil kerja dan tinjauan yang sudah dilakukan di [logbook](docs/logbook.md).

| Anggota | Publik | Dashboard | Interaksi dan tanggung jawab |
| --- | --- | --- | --- |
| A • Mudrikah (ketua) | Beranda dan Kontak | Data penghuni | Navigasi, survei, pencarian, validasi, integrasi dan uji |
| B • Asikin | Tentang | Laporan | Aturan kos, galeri, audio dan cetak rekap sewa |
| C • Athaya | Kamar & Harga | Ringkasan | Filter tipe, detail kamar, statistik dan denah |

Cabang integrasi menyatukan tujuh halaman untuk diperiksa tim. Versi ini memuat penyesuaian filter kamar mandi di katalog dan warna teks mode gelap di dashboard. Lihat [pengujian lokal](docs/pengujian.md).

## Bagaimana data bekerja

- `assets/js/kos.js` mendefinisikan harga dan kapasitas. Nomor A01–A04 untuk Hemat, B01–B05 untuk Nyaman, C01–C03 untuk Lega. Satu entri berisi nama fiktif, nomor unik, dan status lunas. Kamar tanpa entri berarti kosong.
- `assets/js/main.js` menangani interaksi publik. `admin/js/data.js` menghitung ringkasan dan membuat baris tabel dengan DOM. Menghapus penghuni juga menghapus tagihannya dari simulasi ini.
- `assets/css/style.css` memakai Box Model, Flexbox, Grid, sticky, serta label absolute pada wadah relative. `admin/css/admin.css` dimuat setelah Bootstrap 5.3.8. Navbar berukuran 64 piksel. Di desktop sidebar berukuran 240 piksel. Di ponsel menu membuka offcanvas. Tombol C7 → Admin Kos memuat pengalih tema.

Jika dibuka pada alamat dan profil browser yang sama, CR7kos mencoba menyalin data penghuni yang valid dari versi sebelumnya saat pertama dibuka. Data lama tidak dihapus.

## Galeri dan materi praktikum

- Pilih satu dari enam gambar kecil di Beranda. Tombol perbesar membuka foto utuh. Di [galeri halaman Tentang](tentang.html#galeri), pilih foto untuk langsung memperbesarnya. Gunakan tombol panah untuk berpindah dan Escape untuk menutup.
- Periksa berkas CSS bersama. Aturan box-sizing membuat padding dan border ikut dihitung dalam lebar elemen. Flexbox mengatur posisi teks dan foto di .hero serta enam tombol di .miniatur. Grid membagi .album menjadi tiga kolom di desktop dan dua di ponsel. Posisi relative pada .galeri menjadi acuan tombol perbesar dan keterangan yang memakai absolute.
- Di assets/js/main.js, fungsi tampilkanFoto memperbarui gambar, teks alt, keterangan dan nomor urut. Jumlah foto mengikuti banyak tombol dengan kelas .pilih-foto pada halaman aktif.

## Latihan verifikasi

1. Buka Data penghuni dengan delapan penghuni contoh. Cari “A02 Bima” dan pilih Belum lunas. Pilih Lunas untuk melihat hasil kosong. Tekan Reset untuk kembali ke delapan penghuni.
2. Tekan Tambah. A01 sudah terisi sehingga tidak bisa dipilih. Pilih A03 dan ketik “Dara Widuri” untuk melihat peringatan nama ganda.
3. Ganti dengan nama fiktif baru dan simpan. Jumlah kamar kosong turun dari empat ke tiga. Ubah pembayaran menjadi Lunas, lalu hapus entri uji untuk kembali ke contoh awal.

## Dokumentasi dan pengumpulan

- [Proposal dua halaman](docs/proposal.pdf) dan [sumber yang dapat disunting](docs/proposal.html).
- [Draf laporan](docs/laporan.pdf) dan [sumber yang dapat disunting](docs/laporan.html). Edit teks di VS Code, buka HTML dokumen, pilih Cetak → Simpan sebagai PDF, kertas A4, skala 100%, tanpa margin serta header/footer browser, cetak latar. Periksa pemenggalan halaman setelah mengedit.
- [Logbook mingguan](docs/logbook.md), [panduan demo dan Git](docs/presentasi.md), [hasil pengujian](docs/pengujian.md).
- Alamat tujuan [GitHub Pages](https://muhammadmudrikahhanafi.github.io/web1-kelompok08/) belum aktif saat pengujian lokal. Perbarui status setelah situs bisa dibuka dari ponsel tanpa login.
- Tautan video YouTube belum tersedia. Tambahkan setelah kelompok merekam presentasi sendiri.

## Sumber dan lisensi

- Konsep praktikum dari modul Pertemuan 5 tentang Box Model, Flexbox dan Positioning serta spesifikasi tugas akhir TIF1303 oleh Saidi. Keduanya diberikan bersama tugas.
- [Bootstrap 5.3.8](https://www.npmjs.com/package/bootstrap/v/5.3.8) lokal dalam `admin/vendor/`, [lisensi MIT](admin/vendor/license.txt). Pola interaksi dari [dokumentasi Bootstrap 5.3](https://getbootstrap.com/docs/5.3/), khususnya navbar, offcanvas, modal dan toast.
- [Plus Jakarta Sans](https://github.com/tokotype/PlusJakartaSans) dari [Fontsource](https://www.npmjs.com/package/@fontsource-variable/plus-jakarta-sans/v/5.3.1), [SIL OFL 1.1](assets/fonts/ofl.txt).
- Logo, ikon, [denah 12 kamar](assets/img/denah.svg) dan [peta jalan](assets/img/lokasi.svg) digambar dalam SVG untuk simulasi ini. Nomor kamar, ukuran, harga, lokasi dan fasilitas merupakan data contoh.
- [Audio jadwal kunjungan](assets/media/jadwal.mp3) berdurasi sekitar 12 detik. Naskah bahasa Inggris dibacakan dengan suara sintetis Microsoft Zira Desktop dan dikonversi ke MP3 menggunakan FFmpeg. [Halaman Tentang](tentang.html#judul-audio) memuat jadwal dalam bahasa Indonesia dan transkrip bahasa Inggris. Pengunjung dapat memutar dan menjeda audio sendiri sesuai butir S4.

### Asal gambar

Enam foto Wikimedia Commons menjadi ilustrasi untuk kos fiktif. Tautan judul membuka halaman sumber dan tautan lisensi memuat ketentuan pemakaian.

| Pemakaian | Sumber asli | Fotografer | Lisensi |
| --- | --- | --- | --- |
| [Halaman kos](assets/img/gedung.jpg) | [Gedung Asrama SMAN Sumsel](https://commons.wikimedia.org/wiki/File:Gedung_Asrama_SMAN_Sumsel.jpg) | Zeeyaza | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Kamar Hemat](assets/img/hemat.jpg) | [Single dorm room, UVA](https://commons.wikimedia.org/wiki/File:Single_dorm_room,_UVA.jpg) | Packer1028 | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| [Kamar Nyaman](assets/img/nyaman.jpg) | [Single room at I-house dorm](https://commons.wikimedia.org/wiki/File:Single_room_at_I-house_dorm.jpg) | Drmnh | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Kamar Lega](assets/img/lega.jpg) | [Singature Hotel Bali - room](https://commons.wikimedia.org/wiki/File:Singature_Hotel_Bali_-_room.jpg) | M | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| [Kamar mandi](assets/img/mandi.jpg) | [Bright bathroom with mirror and sink](https://commons.wikimedia.org/wiki/File:Bright_bathroom_with_mirror_and_sink.jpg) | Shixart1985 | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| [Sudut dapur](assets/img/dapur.jpg) | [Apartment Kitchen with Sink and Oven](https://commons.wikimedia.org/wiki/File:Apartment_Kitchen_with_Sink_and_Oven.jpg) | Kurt Kaiser | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |

Foto halaman kos disalin tanpa perubahan. Lima foto interior diperkecil dan dikompresi menjadi JPEG. Orientasi foto dapur mengikuti foto asli. Setiap salinan foto mempertahankan lisensi yang tertera di atas, termasuk ketentuan berbagi serupa untuk CC BY-SA. Lisensi foto terpisah dari lisensi komponen lain. Kredit juga tersedia di [halaman Tentang](tentang.html#kredit-foto).

### Penggunaan AI

- Prototipe, kode, dokumentasi dan uji berbantuan OpenAI Codex. Pedoman akademik bagian 7.2 membatasi bantuan AI pada pemahaman, diagnosis dan contoh kecil. Prototipe lengkap ini adalah referensi belajar, melampaui contoh kecil. Kembangkan implementasi tim sendiri, catat bantuan secara jujur, dan konfirmasikan pemakaian yang diizinkan sebelum mengumpulkan.
