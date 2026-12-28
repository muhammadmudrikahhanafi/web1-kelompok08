// Data contoh bersama. Tiap kamar hanya boleh memiliki satu penghuni.
const tipeKamar = {
  A: { nama: "Hemat", harga: 650000, jumlah: 4 },
  B: { nama: "Nyaman", harga: 900000, jumlah: 5 },
  C: { nama: "Lega", harga: 1250000, jumlah: 3 }
};

const semuaKamar = [];
for (const [kode, tipe] of Object.entries(tipeKamar)) {
  for (let i = 1; i <= tipe.jumlah; i++) {
    semuaKamar.push(kode + String(i).padStart(2, "0"));
  }
}

const contoh = [
  { kamar: "A01", nama: "Dara Widuri", lunas: true },
  { kamar: "A02", nama: "Bima Angkasa", lunas: false },
  { kamar: "B01", nama: "Nala Kirana", lunas: true },
  { kamar: "B02", nama: "Galih Arunika", lunas: true },
  { kamar: "B03", nama: "Sekar Embun", lunas: false },
  { kamar: "B04", nama: "Raka Mahesa", lunas: true },
  { kamar: "C01", nama: "Laras Kinanti", lunas: true },
  { kamar: "C02", nama: "Jati Renjana", lunas: false }
];

const kunci = "cr7kos-penghuni-v1";
const rupiah = nilai => "Rp" + nilai.toLocaleString("id-ID");
const tipeDari = kamar => tipeKamar[kamar[0]];
let penyimpananAktif = true;

// Abaikan data yang rusak atau tidak sesuai dengan daftar kamar.
function dataValid(data) {
  return Array.isArray(data) && data.every(orang =>
    orang && semuaKamar.includes(orang.kamar) &&
    typeof orang.nama === "string" && orang.nama.trim().length >= 2 &&
    orang.nama.length <= 50 && typeof orang.lunas === "boolean"
  ) && new Set(data.map(orang => orang.kamar)).size === data.length;
}

function bacaPenghuni() {
  try {
    // Salin data versi sebelumnya sekali jika alamat situs masih sama.
    let tersimpan = localStorage.getItem(kunci);
    if (tersimpan === null && !localStorage.getItem("cr7kos-migrasi")) {
      const lama = localStorage.getItem("selakos-penghuni-v1");
      if (lama && dataValid(JSON.parse(lama))) {
        localStorage.setItem(kunci, lama);
        tersimpan = lama;
      }
      localStorage.setItem("cr7kos-migrasi", "selesai");
    }
    if (tersimpan !== null) {
      const data = JSON.parse(tersimpan);
      if (dataValid(data)) return data;
    }
  } catch {
    penyimpananAktif = false;
  }
  return contoh.map(orang => ({ ...orang }));
}

let penghuni = bacaPenghuni();

function kamarKosong() {
  return semuaKamar.filter(kamar => !penghuni.some(orang => orang.kamar === kamar));
}

function simpanPenghuni() {
  try {
    localStorage.setItem(kunci, JSON.stringify(penghuni));
    penyimpananAktif = true;
  } catch {
    penyimpananAktif = false;
  }
}
