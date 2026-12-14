// =====================================================
// SATU-SATUNYA SUMBER DATA PRODUK
// Mau tambah produk atau ubah harga? Cukup edit file ini.
// =====================================================

// Harga berlaku untuk semua produk, berbeda menurut ukuran
const HARGA_STANDAR = { M: 50000, L: 100000, XL: 150000 };

// Daftar produk. Tambah produk baru = tambah satu baris.
// Foto otomatis dicari di images/<kode-huruf-kecil>.png
// (empat produk pertama memakai nama foto lama)
const DAFTAR_PRODUK = [
  { id: "PG-A1-Biru",   foto: "images/produk1.png" },
  { id: "PG-A2-Ungu",   foto: "images/produk2.png" },
  { id: "PG-B1-Kuning", foto: "images/produk3.png" },
  { id: "PG-B2-Putih",  foto: "images/produk4.png" },
  { id: "PG-A3-Hijau" },
  { id: "PG-A4-Pink" },
  { id: "PG-A5-Kuning" },
  { id: "PG-A6-Biru" },
  { id: "PG-A7-Merah" },
  { id: "PG-C1-Putih" },
  { id: "PG-C2-Merah" },
  { id: "PG-C2-Biru" }
];

// Melengkapi data otomatis: nama dan foto
DAFTAR_PRODUK.forEach(function (p) {
  // "PG-A1-Biru" menjadi "Payung Geulis A1 Biru"
  p.nama = "Payung Geulis " + p.id.slice(3).replace("-", " ");

  if (!p.foto) {
    p.foto = "images/" + p.id.toLowerCase() + ".png";
  }
});

// Mencari satu produk berdasarkan kodenya
function cariProduk(id) {
  return DAFTAR_PRODUK.find(function (p) {
    return p.id === id;
  });
}

// Harga satu produk menurut ukuran (kalau suatu produk punya harga khusus,
// tambahkan baris  harga: { M: ..., L: ..., XL: ... }  di produk itu)
function hargaProduk(produk, ukuran) {
  const tabel = produk.harga || HARGA_STANDAR;
  return tabel[ukuran];
}

// Harga paling murah, untuk tulisan "RP 50.000+" di Beranda
function hargaTerendah(produk) {
  const tabel = produk.harga || HARGA_STANDAR;
  return Math.min(...Object.values(tabel));
}

// Kode dan foto untuk satu barang di keranjang atau pesanan.
// Kalau produknya tidak ditemukan (data lama), pakai nama yang tersimpan.
function infoItem(item) {
  const p = cariProduk(item.id);
  if (p) {
    return { kode: p.id, foto: p.foto };
  }
  return { kode: item.nama, foto: "" };
}