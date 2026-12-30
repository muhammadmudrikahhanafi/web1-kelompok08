
// ==========================================
// CR7KOS - MAIN JAVASCRIPT
// Kelompok 08
// ==========================================


// ==========================================
// 1. NAVIGASI PONSEL
// ==========================================

const menu = document.querySelector("#menu");
const navigasi = document.querySelector("#navigasi");

function bukaMenu(buka) {
    if (!menu || !navigasi) return;

    navigasi.classList.toggle("terbuka", buka);
    navigasi.classList.toggle("buka", buka);

    menu.setAttribute("aria-expanded", String(buka));
    menu.setAttribute(
        "aria-label",
        buka ? "Tutup menu" : "Buka menu"
    );
}

if (menu && navigasi) {

    menu.addEventListener("click", () => {
        bukaMenu(!navigasi.classList.contains("terbuka"));
    });

    document.addEventListener("keydown", event => {
        if (
            event.key === "Escape" &&
            navigasi.classList.contains("terbuka")
        ) {
            bukaMenu(false);
            menu.focus();
        }
    });

    document.addEventListener("click", event => {
        if (!event.target.closest("nav")) {
            bukaMenu(false);
        }
    });

}


// ==========================================
// 2. GALERI FOTO
// ==========================================

const pilihanFoto = document.querySelectorAll(".pilih-foto");
const layarFoto = document.querySelector("#foto-utuh");

if (layarFoto && pilihanFoto.length > 0) {

    const fotoUtama = document.querySelector("#utama-foto");
    const fotoBesar = layarFoto.querySelector("img");
    const jumlah = pilihanFoto.length;

    let indeks = 0;

    function salinFoto(tujuan, sumber) {
        if (!tujuan || !sumber) return;

        tujuan.src = sumber.getAttribute("src");
        tujuan.alt = sumber.alt;
    }

    function tampilkanFoto(nomor) {

        indeks = (nomor + jumlah) % jumlah;

        const tombol = pilihanFoto[indeks];
        const sumber = tombol.querySelector("img");
        const judul = tombol.dataset.judul;

        salinFoto(fotoBesar, sumber);

        const keterangan = document.querySelector("#keterangan");

        if (keterangan) {
            keterangan.textContent = judul;
        }

        if (fotoUtama) {

            salinFoto(fotoUtama, sumber);

            const namaFoto = document.querySelector("#nama-foto");
            const urutan = document.querySelector("#urutan");

            if (namaFoto) {
                namaFoto.textContent = judul;
            }

            if (urutan) {
                urutan.textContent =
                    String(indeks + 1).padStart(2, "0") +
                    " / " +
                    String(jumlah).padStart(2, "0");
            }

            pilihanFoto.forEach((item, i) => {
                item.setAttribute(
                    "aria-pressed",
                    String(i === indeks)
                );
            });

        }
    }


    pilihanFoto.forEach((tombol, i) => {

        tombol.addEventListener("click", () => {

            tampilkanFoto(i);

            if (!fotoUtama && !layarFoto.open) {
                layarFoto.showModal();
            }

        });

    });


    if (fotoUtama) {

        const mundur = document.querySelector("#mundur");
        const maju = document.querySelector("#maju");

        mundur?.addEventListener("click", () => {
            tampilkanFoto(indeks - 1);
        });

        maju?.addEventListener("click", () => {
            tampilkanFoto(indeks + 1);
        });

    }


    document.querySelector("#kiri")?.addEventListener("click", () => {
        tampilkanFoto(indeks - 1);
    });

    document.querySelector("#kanan")?.addEventListener("click", () => {
        tampilkanFoto(indeks + 1);
    });


    layarFoto.addEventListener("keydown", event => {

        if (event.key === "ArrowLeft") {
            tampilkanFoto(indeks - 1);
        }

        if (event.key === "ArrowRight") {
            tampilkanFoto(indeks + 1);
        }

    });

}


// ==========================================
// 3. DIALOG DETAIL KAMAR
// ==========================================

// Membuka dialog
document.querySelectorAll("[data-buka]").forEach(tombol => {

    tombol.addEventListener("click", () => {

        const dialog = document.getElementById(
            tombol.dataset.buka
        );

        if (dialog) {
            dialog.showModal();
        }

    });

});


// Menutup dialog
document.querySelectorAll("dialog").forEach(dialog => {

    const tombolTutup = dialog.querySelector(".tutup");

    if (tombolTutup) {

        tombolTutup.addEventListener("click", () => {
            dialog.close();
        });

    }

});


// ==========================================
// 4. KETERSEDIAAN DAN FILTER KAMAR
// ==========================================

const filter = document.querySelectorAll("[data-filter]");

let kategori = "semua";


function tampilkanKamar() {

    // Mengambil data kamar yang masih kosong
    const kosong = kamarKosong();


    // --------------------------------------
    // MENAMPILKAN SISA KAMAR
    // --------------------------------------

    document.querySelectorAll("[data-sisa]").forEach(label => {

        const kode = label.dataset.sisa;

        const sisa = kosong.filter(kamar =>
            kamar.startsWith(kode)
        ).length;

        label.textContent = sisa > 0
            ? sisa + " kamar tersedia"
            : "Penuh";

        label.classList.toggle("penuh", sisa === 0);

    });


    // --------------------------------------
    // FILTER DAN JUMLAH TIPE KAMAR
    // --------------------------------------

    let total = 0;

    document.querySelectorAll("[data-tipe]").forEach(kartu => {

        const kode = kartu.dataset.tipe;
        const tipe = tipeKamar[kode];

        // Memeriksa tipe kamar
        if (!tipe) {

            kartu.hidden = true;
            return;

        }

        // Memeriksa stok kamar
        const tersedia = kosong.some(kamar =>
            kamar.startsWith(kode)
        );

        let cocok = false;


        // FILTER SEMUA
        if (kategori === "semua") {

            cocok = true;

        }


        // FILTER HARGA DI BAWAH RP1 JUTA
        else if (kategori === "hemat") {

            cocok = tipe.harga < 1000000;

        }


        // FILTER KAMAR MANDI LUAR
        else if (kategori === "luar") {

            cocok = kode === "A";

        }


        // FILTER KAMAR MANDI DALAM
        else if (kategori === "dalam") {

            cocok = kode === "B" || kode === "C";

        }


        // FILTER KAMAR TERSEDIA
        else if (kategori === "kosong") {

            cocok = tersedia;

        }


        // Menampilkan atau menyembunyikan kartu
        kartu.hidden = !cocok;


        // Menghitung jumlah tipe kamar
        if (cocok) {

            total++;

        }

    });


    // --------------------------------------
    // MENAMPILKAN JUMLAH HASIL
    // --------------------------------------

    const hasil = document.querySelector("#hasil");

    if (hasil) {

        hasil.textContent = total > 0
            ? total + " tipe kamar ditemukan"
            : "Semua kamar sedang terisi.";

    }

}


// ==========================================
// 5. TOMBOL FILTER KAMAR
// ==========================================

filter.forEach(tombol => {

    // Mengatur status tombol awal
    const aktif = tombol.dataset.filter === kategori;

    tombol.classList.toggle("aktif", aktif);

    tombol.setAttribute(
        "aria-pressed",
        String(aktif)
    );


    tombol.addEventListener("click", () => {

        kategori = tombol.dataset.filter;

        // Mengatur tombol aktif
        filter.forEach(item => {

            const aktif = item === tombol;

            item.classList.toggle("aktif", aktif);

            item.setAttribute(
                "aria-pressed",
                String(aktif)
            );

        });

        // Memperbarui daftar kamar
        tampilkanKamar();

    });

});


// ==========================================
// 6. MEMPERBARUI STOK KAMAR
// ==========================================

// Memperbarui saat halaman dibuka kembali
window.addEventListener("pageshow", () => {

    penghuni = bacaPenghuni();

    tampilkanKamar();

});


// Memperbarui ketika data berubah di tab lain
window.addEventListener("storage", event => {

    if (event.key === kunci || event.key === null) {

        penghuni = bacaPenghuni();

        tampilkanKamar();

    }

});


// Menampilkan data pertama kali
tampilkanKamar();


// ==========================================
// 7. FORMULIR JADWAL SURVEI
// ==========================================

const form = document.querySelector("#form-survei");

if (form) {

    const nama = form.querySelector("#nama");
    const email = form.querySelector("#email");
    const tanggal = form.querySelector("#tanggal");
    const jam = form.querySelector("#jam");
    const tipe = form.querySelector("#pilihan");
    const pesan = form.querySelector("#pesan");

    const galat = document.querySelector("#galat");
    const hasil = document.querySelector("#hasil-survei");

    const pilihan = new URLSearchParams(
        location.search
    ).get("tipe");


    // Mengisi tipe kamar otomatis
    if (Object.hasOwn(tipeKamar, pilihan)) {

        tipe.value = pilihan;

    }


    // Mengatur tanggal minimal berdasarkan WITA
    tanggal.min = new Date(
        Date.now() + 8 * 3600000
    ).toISOString().slice(0, 10);


    // --------------------------------------
    // MENAMPILKAN PESAN KESALAHAN
    // --------------------------------------

    function beriGalat(input, teks) {

        galat.textContent = teks;

        input.setAttribute("aria-invalid", "true");

        input.setAttribute(
            "aria-describedby",
            "galat"
        );

        input.focus();

    }


    // --------------------------------------
    // MEMBERSIHKAN PESAN KESALAHAN
    // --------------------------------------

    function bersihkan() {

        galat.textContent = "";

        form.querySelectorAll("[aria-invalid]").forEach(input => {

            input.removeAttribute("aria-invalid");

            input.removeAttribute("aria-describedby");

        });

    }


    form.addEventListener("input", bersihkan);


    // --------------------------------------
    // PROSES FORMULIR
    // --------------------------------------

    form.addEventListener("submit", event => {

        event.preventDefault();

        bersihkan();


        // Validasi nama
        if (nama.value.trim().length < 2) {

            return beriGalat(
                nama,
                "Isi nama minimal dua karakter."
            );

        }


        // Validasi email
        if (
            !email.validity.valid ||
            !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)
        ) {

            return beriGalat(
                email,
                "Masukkan email lengkap, misalnya nara@example.com."
            );

        }


        // Validasi tanggal
        if (!tanggal.validity.valid) {

            return beriGalat(
                tanggal,
                "Pilih tanggal hari ini atau setelahnya."
            );

        }


        // Validasi jam
        if (!jam.value) {

            return beriGalat(
                jam,
                "Pilih jam kunjungan."
            );

        }


        // Memeriksa waktu kunjungan berdasarkan WITA
        const waktu = new Date(
            tanggal.value +
            "T" +
            jam.value.replace(".", ":") +
            ":00+08:00"
        );


        if (waktu.getTime() <= Date.now()) {

            return beriGalat(
                jam,
                "Jam sudah lewat. Pilih waktu lain."
            );

        }


        // Menampilkan tanggal dalam bahasa Indonesia
        const hari = waktu.toLocaleDateString(
            "id-ID",
            {
                dateStyle: "long",
                timeZone: "Asia/Makassar"
            }
        );


        // Mengambil pilihan kamar
        const kamar = tipe.value === "semua"
            ? "semua tipe kamar"
            : "Kamar " + tipeKamar[tipe.value].nama;


        // ----------------------------------
        // MENAMPILKAN RINGKASAN SURVEI
        // ----------------------------------

        document.querySelector("#ringkasan").textContent =

            nama.value.trim() +
            " akan melihat " +
            kamar +
            " pada " +
            hari +
            " pukul " +
            jam.value +
            " WITA. " +

            (
                pesan.value.trim()
                    ? "Catatan kunjungan — " + pesan.value.trim()
                    : ""
            );


        form.hidden = true;

        hasil.hidden = false;

        hasil.focus();

    });


    // --------------------------------------
    // MENGUBAH JADWAL SURVEI
    // --------------------------------------

    document.querySelector("#ubah").addEventListener("click", () => {

        hasil.hidden = true;

        form.hidden = false;

        nama.focus();

    });

}
