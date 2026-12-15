// =====================================================
// DATA PRODUK: dibaca dari database Supabase
// =====================================================

const SUPABASE_URL = "https://fpdtjnpsqzffmobgvtwb.supabase.co";
const SUPABASE_KUNCI = "sb_publishable_sm-qlD2F3S09um51QjlDiA_By8RvEku";

// Harga standar (dipakai juga oleh data cadangan di bawah)
const HARGA_STANDAR = { M: 50000, L: 100000, XL: 150000 };

// Daftar produk yang dipakai seluruh halaman. Awalnya kosong,
// lalu diisi dari database oleh fungsi di bawah.
const DAFTAR_PRODUK = [];

// Data CADANGAN: dipakai kalau database tidak bisa dihubungi
// (misalnya internet putus atau Supabase sedang maintenance)
function susunCadangan() {
  const daftar = [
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

  daftar.forEach(function (p) {
    p.nama = "Payung Geulis " + p.id.slice(3).replace("-", " ");
    if (!p.foto) {
      p.foto = "images/" + p.id.toLowerCase() + ".png";
    }
    p.harga = HARGA_STANDAR;
  });

  return daftar;
}

// Mengambil produk dari database (satu proses bersama untuk semua pemanggil)
let janjiProduk = null;

function muatProduk() {
  if (!janjiProduk) {
    janjiProduk = ambilProduk();
  }
  return janjiProduk;
}

async function ambilProduk() {
  console.log("[produk] mulai mengambil dari Supabase...");

  try {
    const alamat = SUPABASE_URL + "/rest/v1/produk?select=*&tersedia=eq.true&order=urutan.asc";
    const jawaban = await fetch(alamat, {
      headers: { apikey: SUPABASE_KUNCI },
      signal: AbortSignal.timeout(5000)
    });
    console.log("[produk] status dari Supabase:", jawaban.status);

    if (!jawaban.ok) {
      throw new Error("Status " + jawaban.status);
    }

    const baris = await jawaban.json();
    console.log("[produk] jumlah baris diterima:", baris.length);

    if (!Array.isArray(baris) || baris.length === 0) {
      throw new Error("Data kosong");
    }

    DAFTAR_PRODUK.length = 0;
    baris.forEach(function (b) {
      DAFTAR_PRODUK.push({
        id: b.id,
        nama: b.nama,
        foto: b.foto,
        harga: { M: b.harga_m, L: b.harga_l, XL: b.harga_xl }
      });
    });
  } catch (galat) {
    console.warn("[produk] Database tidak terjangkau, memakai data cadangan:", galat);
    DAFTAR_PRODUK.length = 0;
    susunCadangan().forEach(function (p) {
      DAFTAR_PRODUK.push(p);
    });
  }

  console.log("[produk] selesai, jumlah di daftar:", DAFTAR_PRODUK.length);
}

// ===== Fungsi-fungsi bantu =====

function cariProduk(id) {
  return DAFTAR_PRODUK.find(function (p) {
    return p.id === id;
  });
}

function hargaProduk(produk, ukuran) {
  const tabel = produk.harga || HARGA_STANDAR;
  return tabel[ukuran];
}

function hargaTerendah(produk) {
  const tabel = produk.harga || HARGA_STANDAR;
  return Math.min(...Object.values(tabel));
}

function infoItem(item) {
  const p = cariProduk(item.id);
  if (p) {
    return { kode: p.id, foto: p.foto };
  }
  return { kode: item.nama, foto: "" };
}