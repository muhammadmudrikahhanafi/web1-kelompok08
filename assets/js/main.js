
// =========================================
// 1. NAVIGASI PONSEL
// =========================================

const menu = document.querySelector("#menu");
const navigasi = document.querySelector("#navigasi");

function bukaMenu(buka) {
  if (!menu || !navigasi) return;

  navigasi.classList.toggle("terbuka", buka);
  menu.setAttribute("aria-expanded", String(buka));
  menu.setAttribute("aria-label", buka ? "Tutup menu" : "Buka menu");
}

if (menu && navigasi) {
  menu.addEventListener("click", () => {
    bukaMenu(!navigasi.classList.contains("terbuka"));
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navigasi.classList.contains("terbuka")) {
      bukaMenu(false);
      menu.focus();
    }
  });
}

document.addEventListener("click", event => {
  if (!event.target.closest("nav") || event.target.closest("#navigasi a")) bukaMenu(false);
});


// =========================================
// 2. GALERI FOTO
// =========================================

const pilihanFoto = document.querySelectorAll(".pilih-foto");
const layarFoto = document.querySelector("#foto-utuh");

if (layarFoto) {
  const fotoUtama = document.querySelector("#utama-foto");
  const fotoBesar = layarFoto.querySelector("img");
  const keterangan = document.querySelector("#keterangan");
  const namaFoto = document.querySelector("#nama-foto");
  const urutan = document.querySelector("#urutan");

  let indeks = 0;
  const jumlah = pilihanFoto.length;

  function salinFoto(tujuan, sumber) {
    if (!tujuan || !sumber) return;

    // Salin ukuran asli foto, bukan ukuran tombol galeri di layar.
    tujuan.width = Number(sumber.getAttribute("width"));
    tujuan.height = Number(sumber.getAttribute("height"));
    tujuan.src = sumber.getAttribute("src");
    tujuan.alt = sumber.alt;
  }

  function tampilkanFoto(nomor) {
    if (!jumlah) return;

    indeks = (nomor + jumlah) % jumlah;

    const tombol = pilihanFoto[indeks];
    const sumber = tombol.querySelector("img");

    if (!sumber) return;

    const judul = tombol.dataset.judul || sumber.alt;

    salinFoto(fotoBesar, sumber);

    if (keterangan) keterangan.textContent = judul;

    if (fotoUtama) {
      salinFoto(fotoUtama, sumber);

      if (namaFoto) namaFoto.textContent = judul;

      if (urutan) {
        urutan.textContent =
          String(indeks + 1).padStart(2, "0") +
          " / " +
          String(jumlah).padStart(2, "0");
      }
    }

    pilihanFoto.forEach((item, i) => {
      item.setAttribute("aria-pressed", String(i === indeks));
    });
  }

  pilihanFoto.forEach((tombol, i) => {
    tombol.addEventListener("click", () => {
      tampilkanFoto(i);

      if (!fotoUtama && !layarFoto.open) {
        layarFoto.showModal();
      }
    });
  });

  const tombolMundur = document.querySelector("#mundur");
  const tombolMaju = document.querySelector("#maju");
  const tombolKiri = document.querySelector("#kiri");
  const tombolKanan = document.querySelector("#kanan");

  if (tombolMundur) {
    tombolMundur.addEventListener("click", () => tampilkanFoto(indeks - 1));
  }

  if (tombolMaju) {
    tombolMaju.addEventListener("click", () => tampilkanFoto(indeks + 1));
  }

  if (tombolKiri) {
    tombolKiri.addEventListener("click", () => tampilkanFoto(indeks - 1));
  }

  if (tombolKanan) {
    tombolKanan.addEventListener("click", () => tampilkanFoto(indeks + 1));
  }

  layarFoto.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") tampilkanFoto(indeks - 1);
    if (event.key === "ArrowRight") tampilkanFoto(indeks + 1);
  });
}


// =========================================
// 3. DIALOG / POPUP
// =========================================

document.querySelectorAll("[data-buka]").forEach(tombol => {
  tombol.addEventListener("click", () => {
    const dialog = document.getElementById(tombol.dataset.buka);

    if (dialog && !dialog.open) dialog.showModal();
  });
});

document.querySelectorAll("dialog").forEach(dialog => {
  const tombolTutup = dialog.querySelector(".tutup");

  function tutupDialog() {
    dialog.close();

    // Di Tentang, Enter harus langsung membuka foto terakhir, juga setelah Esc.
    if (dialog === layarFoto) {
      const aktif = document.querySelector('.album .pilih-foto[aria-pressed="true"]');
      if (aktif) aktif.focus();
    }
  }

  if (tombolTutup) tombolTutup.addEventListener("click", tutupDialog);

  if (dialog === layarFoto) {
    dialog.addEventListener("cancel", event => {
      event.preventDefault();
      tutupDialog();
    });
  }
});


// =========================================
// 4. FILTER DAN KETERSEDIAAN KAMAR
// =========================================

const filter = document.querySelectorAll("[data-filter]");
let kategori = "semua";

function tampilkanKamar() {
  const kosong = kamarKosong();

  document.querySelectorAll("[data-sisa]").forEach(label => {
    const sisa = kosong.filter(
      kamar => kamar[0] === label.dataset.sisa
    ).length;

    label.textContent = sisa ? sisa + " kamar tersedia" : "Penuh";
    label.classList.toggle("penuh", sisa === 0);
  });

  let total = 0;

  document.querySelectorAll("[data-tipe]").forEach(kartu => {
    const kode = kartu.dataset.tipe;

    const cocok =
      kategori === "semua" ||
      (kategori === "hemat" && tipeKamar[kode].harga < 1000000) ||
      ((kategori === "luar" || kategori === "dalam") && kartu.dataset.mandi === kategori) ||
      (kategori === "kosong" && kosong.some(kamar => kamar[0] === kode));

    kartu.hidden = !cocok;

    if (cocok) total++;
  });

  const hasil = document.querySelector("#hasil");

  if (hasil) {
    hasil.textContent = total
      ? total + " tipe kamar"
      : "Semua kamar sedang terisi.";
  }
}

filter.forEach(tombol => {
  tombol.addEventListener("click", () => {
    kategori = tombol.dataset.filter;

    filter.forEach(item => {
      item.setAttribute("aria-pressed", String(item === tombol));
    });

    tampilkanKamar();
  });
});

// Survei hanya rencana kunjungan. Kamar penuh tetap bisa ditanyakan.
function perbaruiInfoKamar() {
  const tipe = document.querySelector("#pilihan");
  if (!tipe) return;

  const info = document.querySelector("#info-kamar");
  const infoHasil = document.querySelector("#info-hasil");
  const kosong = kamarKosong();
  const kode = tipe.value;
  const semua = kode === "semua";
  const sisa = semua ? kosong.length : kosong.filter(id => id.startsWith(kode)).length;
  const judul = semua ? "Semua tipe" : "Kamar " + tipeKamar[kode].nama;
  let teks = judul + " · " + sisa + " kamar tersedia.";

  if (!kosong.length) {
    teks = "Semua kamar penuh. Tanyakan jadwal kamar kosong kepada pengelola.";
  } else if (!sisa) {
    teks = judul + " penuh. Masih ada " + kosong.length + " kamar kosong di tipe lain.";
  }

  for (const kotak of [info, infoHasil]) {
    kotak.textContent = teks;
    kotak.classList.toggle("penuh", sisa === 0);
  }
}

function muatKetersediaan() {
  penghuni = bacaPenghuni();
  tampilkanKamar();
  perbaruiInfoKamar();
}

window.addEventListener("pageshow", muatKetersediaan);
window.addEventListener("storage", event => {
  if (event.key === kunci || event.key === null) {
    muatKetersediaan();
  }
});
tampilkanKamar();


// =========================================
// 5. FORMULIR SURVEI
// =========================================

const form = document.querySelector("#form-survei");

if (form) {
  const nama = form.querySelector("#nama");
  const email = form.querySelector("#email");
  const tanggal = form.querySelector("#tanggal");
  const jam = form.querySelector("#jam");
  const tipe = form.querySelector("#pilihan");
  const pesan = form.querySelector("#pesan");
  const galat = form.querySelector("#galat");
  const hasil = document.querySelector("#hasil-survei");

  const pilihan = new URLSearchParams(location.search).get("tipe");
  if (Object.hasOwn(tipeKamar, pilihan)) tipe.value = pilihan;
  tipe.addEventListener("change", perbaruiInfoKamar);
  perbaruiInfoKamar();

  function aturTanggalMinimum() {
    // WITA adalah UTC+8 sepanjang tahun.
    tanggal.min = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
  }
  aturTanggalMinimum();

  function beriGalat(input, teks) {
    galat.textContent = teks;
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", "galat");
    input.focus();
  }

  function bersihkan() {
    galat.textContent = "";

    form.querySelectorAll("[aria-invalid]").forEach(input => {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    });
  }

  form.addEventListener("input", bersihkan);

  form.addEventListener("submit", event => {
    event.preventDefault();
    bersihkan();

    if (nama.value.trim().length < 2) {
      return beriGalat(nama, "Isi nama minimal dua karakter.");
    }

    if (
      !email.validity.valid ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)
    ) {
      return beriGalat(email, "Masukkan email lengkap, misalnya nara@example.com.");
    }
    aturTanggalMinimum();
    if (!tanggal.validity.valid) return beriGalat(tanggal, "Pilih tanggal hari ini atau setelahnya.");
    if (!jam.value) return beriGalat(jam, "Pilih jam kunjungan.");
    const waktu = new Date(
      tanggal.value + "T" +
      jam.value.replace(".", ":") +
      ":00+08:00"
    );

    if (waktu.getTime() <= Date.now()) {
      return beriGalat(jam, "Jam sudah lewat. Pilih waktu lain.");
    }

    const hari = waktu.toLocaleDateString("id-ID", {
      dateStyle: "long",
      timeZone: "Asia/Makassar"
    });

    const kamar = tipe.value === "semua"
      ? "semua tipe kamar"
      : "Kamar " + tipeKamar[tipe.value].nama;

    document.querySelector("#ringkasan").textContent =
      nama.value.trim() +
      " akan melihat " +
      kamar +
      " pada " +
      hari +
      " pukul " +
      jam.value +
      " WITA. " +
      (pesan.value.trim()
        ? "Catatan kunjungan — " + pesan.value.trim()
        : "");

    form.hidden = true;
    hasil.hidden = false;
    hasil.focus();
  });

  const tombolUbah = document.querySelector("#ubah");

  if (tombolUbah) {
    tombolUbah.addEventListener("click", () => {
      hasil.hidden = true;
      form.hidden = false;
      nama.focus();
    });
  }
}


// =========================================
// 6. BUKA / TUTUP SEMUA ATURAN
// =========================================

const ruleButton = document.querySelector("#toggleRules");

const rulesContainer =
  document.querySelector("#daftar-aturan") ||
  document.querySelector("#aturan-tinggal");

const rules = rulesContainer
  ? [...rulesContainer.querySelectorAll("details")]
  : [];

if (ruleButton && rules.length) {
  function syncButton() {
    const semuaTerbuka = rules.every(rule => rule.open);

    ruleButton.textContent = semuaTerbuka
      ? "Tutup semua aturan"
      : "Buka semua aturan";

    ruleButton.setAttribute("aria-expanded", String(semuaTerbuka));
  }

  ruleButton.addEventListener("click", () => {
    const bukaSemua = !rules.every(rule => rule.open);

    rules.forEach(rule => {
      rule.open = bukaSemua;
    });

    syncButton();
  });

  rules.forEach(rule => {
    rule.addEventListener("toggle", syncButton);
  });

  syncButton();
}
