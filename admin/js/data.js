// Fungsi bersama untuk tiga halaman admin.
const pilih = id => document.getElementById(id);
function isiTeks(id, isi) {
  if (pilih(id)) pilih(id).textContent = isi;
}

function elemen(tag, isi, kelas = "") {
  const item = document.createElement(tag);
  item.className = kelas;
  item.textContent = isi;
  return item;
}

function ubahTema(tema) {
  document.documentElement.dataset.bsTheme = tema;
  pilih("tema").querySelector("span").textContent = tema === "dark" ? "Mode terang" : "Mode gelap";
}

try {
  ubahTema(localStorage.getItem("cr7kos-tema") === "dark" ? "dark" : "light");
} catch {
  ubahTema("light");
}

pilih("tema").addEventListener("click", () => {
  const tema = document.documentElement.dataset.bsTheme === "dark" ? "light" : "dark";
  ubahTema(tema);
  try {
    localStorage.setItem("cr7kos-tema", tema);
  } catch {
    // Tema masih bisa diubah untuk halaman yang sedang dibuka.
    pilih("penyimpanan").hidden = false;
  }
});

// Setiap nominal dihitung ulang dari penghuni, bukan dari isi kartu.
function totalSewa(daftar) {
  return daftar.reduce((jumlah, orang) => jumlah + tipeDari(orang.kamar).harga, 0);
}

function ringkasan() {
  const tertunda = penghuni.filter(orang => !orang.lunas);
  const sisa = totalSewa(tertunda);
  const semua = totalSewa(penghuni);
  const terbayar = semua - sisa;
  const persen = semua ? Math.round(100 * terbayar / semua) : 0;

  pilih("penyimpanan").hidden = penyimpananAktif;
  isiTeks("jumlah-belum", tertunda.length);
  pilih("lonceng").setAttribute("aria-label", tertunda.length + " pembayaran belum lunas");
  isiTeks("total", semuaKamar.length);
  isiTeks("isi", penghuni.length);
  isiTeks("kosong", kamarKosong().length);
  isiTeks("belum", tertunda.length);
  isiTeks("nilai", rupiah(semua));
  isiTeks("diterima", rupiah(terbayar));
  isiTeks("sisa", rupiah(sisa));
  isiTeks("persen", persen + "%");
  isiTeks("ket-grafik", persen + "% dari total sewa sudah diterima");
  pilih("busur")?.setAttribute("stroke-dasharray", (persen * Math.PI) + " " + (100 * Math.PI));

  if (pilih("tagihan")) {
    const daftar = pilih("tagihan");
    daftar.replaceChildren();
    for (const orang of tertunda) {
      const baris = elemen("li", "", "list-group-item");
      baris.append(elemen("span", orang.kamar, "badge kuning"), elemen("span", orang.nama),
        elemen("strong", rupiah(tipeDari(orang.kamar).harga)));
      daftar.append(baris);
    }
    if (!tertunda.length) daftar.append(elemen("li", "Tidak ada tunggakan.", "list-group-item"));
  }
}

function tampilkanDenah() {
  const denah = pilih("denah");
  denah.replaceChildren();
  for (const [kode, tipe] of Object.entries(tipeKamar)) {
    const baris = elemen("div", "", "jalur");
    baris.append(elemen("strong", tipe.nama));
    for (const nomor of semuaKamar.filter(kamar => kamar[0] === kode)) {
      const kosong = kamarKosong().includes(nomor);
      const link = elemen("a", nomor, kosong ? "" : "terisi");
      link.href = "data.html?" + (kosong ? "tambah=" : "cari=") + nomor;
      link.append(elemen("small", kosong ? "Kosong" : "Terisi"));
      baris.append(link);
    }
    denah.append(baris);
  }
}

function tampilkanLaporan() {
  const tabel = pilih("rekap");
  tabel.replaceChildren();
  for (const [kode, tipe] of Object.entries(tipeKamar)) {
    const orang = penghuni.filter(data => data.kamar[0] === kode);
    const lunas = orang.filter(data => data.lunas);
    const sisa = totalSewa(orang) - totalSewa(lunas);
    const baris = document.createElement("tr");
    const judul = elemen("th", tipe.nama);
    judul.scope = "row";
    baris.append(judul);
    const kolom = [orang.length + "/" + tipe.jumlah, lunas.length, rupiah(tipe.harga),
      rupiah(totalSewa(lunas)), rupiah(sisa)];
    for (const nilai of kolom) baris.append(elemen("td", nilai));
    tabel.append(baris);
  }
}
pilih("cetak")?.addEventListener("click", () => window.print());

// Data penghuni. Nama dari formulir selalu masuk ke DOM melalui textContent.
const cari = pilih("cari");
const statusBayar = pilih("status");
const parameter = new URLSearchParams(location.search);
let kolomUrut = "kamar";
let arah = 1;

function tombolAksi(aksi, orang) {
  const tombol = elemen("button", aksi, "btn " + aksi.toLowerCase());
  tombol.type = "button";
  tombol.dataset.bsToggle = "modal";
  tombol.dataset.bsTarget = aksi === "Hapus" ? "#hapus" : "#editor";
  tombol.dataset.nomor = orang.kamar;
  tombol.setAttribute("aria-label", aksi + " penghuni kamar " + orang.kamar);
  return tombol;
}

function nilaiUrut(orang) {
  if (kolomUrut === "tipe") return tipeDari(orang.kamar).nama;
  if (kolomUrut === "harga") return tipeDari(orang.kamar).harga;
  return orang[kolomUrut];
}

function tampilkanTabel() {
  const kata = cari.value.toLowerCase().trim().split(/\s+/);
  const hasil = penghuni.filter(orang => {
    const teks = [orang.nama, orang.kamar, tipeDari(orang.kamar).nama].join(" ").toLowerCase();
    const status = orang.lunas ? "lunas" : "belum";
    const sesuai = statusBayar.value === "semua" || statusBayar.value === status;
    return sesuai && kata.every(bagian => teks.includes(bagian));
  });
  hasil.sort((a, b) => {
    const x = nilaiUrut(a);
    const y = nilaiUrut(b);
    return arah * (typeof x === "string" ? x.localeCompare(y, "id") : x - y);
  });
  document.querySelectorAll("[data-urut]").forEach(tombol => {
    const th = tombol.closest("th");
    th.removeAttribute("aria-sort");
    if (tombol.dataset.urut === kolomUrut) {
      th.setAttribute("aria-sort", arah === 1 ? "ascending" : "descending");
    }
  });
  isiTeks("hasil", hasil.length + " dari " + penghuni.length + " penghuni");
  const tabel = pilih("baris");
  tabel.replaceChildren();
  for (const orang of hasil) {
    const baris = document.createElement("tr");
    const kamar = elemen("th", orang.kamar);
    kamar.scope = "row";
    const tipe = tipeDari(orang.kamar);
    const status = document.createElement("td");
    status.append(orang.lunas ? elemen("span", "Lunas", "badge hijau") :
      elemen("span", "Belum lunas", "badge kuning"));
    const aksi = document.createElement("td");
    aksi.append(tombolAksi("Ubah", orang), tombolAksi("Hapus", orang));
    baris.append(kamar, elemen("td", orang.nama), elemen("td", tipe.nama),
      elemen("td", rupiah(tipe.harga)), status, aksi);
    tabel.append(baris);
  }
  if (!hasil.length) {
    const pesan = elemen("td", penghuni.length ? "Tidak ada yang cocok. Coba reset filter." :
      "Belum ada penghuni. Tambahkan penghuni pertama.", "text-center py-4");
    pesan.colSpan = 6;
    const baris = document.createElement("tr");
    baris.append(pesan);
    tabel.append(baris);
  }
}

function resetFilter() {
  cari.value = "";
  statusBayar.value = "semua";
  kolomUrut = "kamar";
  arah = 1;
  if (location.search) history.replaceState(null, "", location.pathname);
  tampilkanTabel();
}

function perbarui() {
  ringkasan();
  if (pilih("denah")) tampilkanDenah();
  if (pilih("rekap")) tampilkanLaporan();
  if (cari) {
    // Hitung semua kamar, termasuk yang tersembunyi oleh filter tabel.
    const kosong = kamarKosong().length;
    pilih("tambah").disabled = kosong === 0;
    isiTeks("info-kapasitas", kosong
      ? kosong + " dari " + semuaKamar.length + " kamar kosong."
      : "Semua kamar terisi. Kosongkan kamar sebelum menambah penghuni.");
    tampilkanTabel();
  }
}

// Modal tambah, ubah, dan hapus hanya diperlukan pada halaman data.
let modalAktif = null;
if (cari) {
  const editor = pilih("editor");
  const hapus = pilih("hapus");
  const nama = pilih("nama");
  const kamar = pilih("kamar");
  const bayar = pilih("bayar");
  const peringatan = pilih("peringatan");
  let nomorAwal;
  let targetHapus;

  // Perubahan dari tab lain bisa masuk sebelum animasi buka selesai.
  for (const modal of [editor, hapus]) {
    modal.addEventListener("show.bs.modal", () => { modalAktif = modal; });
    modal.addEventListener("hidden.bs.modal", () => { modalAktif = null; });
  }

  cari.value = parameter.get("cari") || "";
  if (parameter.get("status") === "belum") statusBayar.value = "belum";
  cari.addEventListener("input", tampilkanTabel);
  statusBayar.addEventListener("change", tampilkanTabel);
  pilih("reset").addEventListener("click", resetFilter);
  document.querySelectorAll("[data-urut]").forEach(tombol => {
    tombol.addEventListener("click", () => {
      arah = kolomUrut === tombol.dataset.urut ? -arah : 1;
      kolomUrut = tombol.dataset.urut;
      tampilkanTabel();
    });
  });

  function simpan(modal, pesan, nomorUbah) {
    simpanPenghuni();
    bootstrap.Modal.getInstance(modal).hide();
    modal.addEventListener("hidden.bs.modal", () => {
      perbarui();
      let tujuan = pilih("tambah").disabled ? pilih("info-kapasitas") : pilih("tambah");
      if (nomorUbah) {
        const tombol = document.querySelector('.ubah[data-nomor="' + nomorUbah + '"]');
        tujuan = tombol || pilih("reset");
        if (!tombol) pesan += " Tekan Reset untuk melihatnya kembali.";
      }
      tujuan.focus();
      isiTeks("isi-toast", pesan);
      bootstrap.Toast.getOrCreateInstance(pilih("sukses")).show();
    }, { once: true });
  }

  function bersihkanGalat() {
    peringatan.hidden = true;
    for (const input of [nama, kamar]) {
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    }
  }

  editor.addEventListener("input", event => {
    if (!pilih("simpan").disabled && event.target.hasAttribute("aria-invalid")) bersihkanGalat();
  });

  function kesalahan(teks, input) {
    bersihkanGalat();
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", "peringatan");
    peringatan.textContent = teks;
    peringatan.hidden = false;
    input.focus();
  }

  // relatedTarget menunjuk tombol pemicu, termasuk tombol pada baris baru.
  editor.addEventListener("show.bs.modal", event => {
    pilih("simpan").disabled = false;
    nomorAwal = event.relatedTarget?.dataset.nomor;
    const orang = penghuni.find(item => item.kamar === nomorAwal);
    isiTeks("judul-editor", orang ? "Ubah penghuni" : "Tambah penghuni");
    bersihkanGalat();
    nama.value = orang?.nama || "";
    bayar.value = orang?.lunas ? "lunas" : "belum";
    kamar.replaceChildren(new Option("Pilih kamar", ""));
    const kosong = kamarKosong();
    for (const id of semuaKamar) {
      const saatIni = id === nomorAwal;
      const tersedia = kosong.includes(id);
      const status = saatIni ? "kamar saat ini" : tersedia ? "kosong" : "terisi";
      const pilihan = new Option(id + " · " + tipeDari(id).nama + " · " + status, id);
      pilihan.disabled = !saatIni && !tersedia;
      kamar.add(pilihan);
    }
    kamar.value = nomorAwal || event.relatedTarget?.dataset.kosong || "";
    if (!orang && !kosong.length) kesalahan("Semua kamar sudah terisi.", kamar);
  });
  editor.addEventListener("shown.bs.modal", () => nama.focus());

  pilih("form-data").addEventListener("submit", event => {
    event.preventDefault();
    muatUlang();
    if (pilih("simpan").disabled) return;
    const bersih = nama.value.trim().replace(/\s+/g, " ");
    if (bersih.length < 2) return kesalahan("Nama minimal dua karakter.", nama);
    if (!kamar.value) return kesalahan("Pilih nomor kamar.", kamar);
    if (kamar.value !== nomorAwal && !kamarKosong().includes(kamar.value)) {
      return kesalahan("Kamar " + kamar.value + " sudah terisi. Pilih kamar kosong.", kamar);
    }
    const ganda = penghuni.find(orang => orang.kamar !== nomorAwal &&
      orang.nama.trim().replace(/\s+/g, " ").toLowerCase() === bersih.toLowerCase());
    if (ganda) return kesalahan("Nama sudah terdaftar di kamar " + ganda.kamar + ". Periksa kembali nama penghuni.", nama);

    const baru = { nama: bersih, kamar: kamar.value, lunas: bayar.value === "lunas" };
    if (nomorAwal) {
      const indeks = penghuni.findIndex(orang => orang.kamar === nomorAwal);
      if (indeks < 0) return kesalahan("Data telah berubah. Tutup dan buka kembali formulir.", kamar);
      penghuni[indeks] = baru;
      simpan(editor, "Data penghuni diperbarui.", baru.kamar);
    } else {
      penghuni.push(baru);
      resetFilter();
      simpan(editor, "Penghuni berhasil ditambahkan.");
    }
  });

  hapus.addEventListener("show.bs.modal", event => {
    pilih("setuju").disabled = false;
    pilih("peringatan-hapus").hidden = true;
    const nomor = event.relatedTarget.dataset.nomor;
    targetHapus = penghuni.find(orang => orang.kamar === nomor);
    isiTeks("konfirmasi", "Hapus " + targetHapus.nama + " dari kamar " + nomor +
      "? Kamar akan menjadi kosong dan tagihannya dihapus dari laporan.");
  });
  hapus.addEventListener("shown.bs.modal", () => {
    hapus.querySelector(".modal-footer [data-bs-dismiss]").focus();
  });
  pilih("setuju").addEventListener("click", () => {
    muatUlang();
    if (pilih("setuju").disabled) return;
    penghuni = penghuni.filter(orang => orang !== targetHapus);
    simpan(hapus, "Penghuni dihapus dan kamar dikosongkan.");
  });

  // Dari denah, buka formulir dengan nomor kosong yang sudah dipilih.
  const nomor = parameter.get("tambah");
  if (kamarKosong().includes(nomor)) {
    pilih("tambah").dataset.kosong = nomor;
    pilih("tambah").click();
    delete pilih("tambah").dataset.kosong;
    history.replaceState(null, "", location.pathname);
  }
}

perbarui();
function muatUlang() {
  if (!penyimpananAktif) return;
  const terbaru = bacaPenghuni();
  if (JSON.stringify(terbaru) === JSON.stringify(penghuni)) return;
  penghuni = terbaru;
  perbarui();

  // Biarkan isian terlihat, tetapi jangan timpa data yang baru disimpan di tab lain.
  const modal = modalAktif;
  if (!modal) return;
  const menghapus = modal.id === "hapus";
  const tombol = pilih(menghapus ? "setuju" : "simpan");
  if (document.activeElement === tombol) modal.querySelector(".btn-close").focus();
  tombol.disabled = true;
  const pesan = pilih(menghapus ? "peringatan-hapus" : "peringatan");
  pesan.textContent = "Data berubah di tab lain. Tutup jendela ini dan periksa kembali daftar penghuni.";
  pesan.hidden = false;
}
window.addEventListener("pageshow", event => {
  if (event.persisted) muatUlang();
});
window.addEventListener("storage", event => {
  if (event.key === kunci || event.key === null) muatUlang();
});
