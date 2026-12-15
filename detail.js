muatProduk().then(function () {

// 1. Cari produk dari alamat (contoh: detail.html?id=PG-A1-Biru)
const parameter = new URLSearchParams(window.location.search);
const produk = cariProduk(parameter.get("id")) || DAFTAR_PRODUK[0];

function rupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// 2. Tampilkan data produk
document.title = produk.nama + " | Payung Geulis";
document.getElementById("nama-produk").textContent = produk.nama;
document.getElementById("foto-besar").style.backgroundImage = "url('" + produk.foto + "')";

// 3. Pilihan pembeli (nilai awal)
let ukuran = "M";
let bahan = "Kertas";
let jumlah = 1;

// Harga menyesuaikan ukuran
const tampilanHarga = document.getElementById("harga-produk");

function tampilkanHarga() {
  tampilanHarga.textContent = rupiah(hargaProduk(produk, ukuran));
}
tampilkanHarga();

// Pilih ukuran
const tombolUkuran = document.querySelectorAll("#pilihan-ukuran button");
tombolUkuran.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    tombolUkuran.forEach(function (t) { t.classList.remove("aktif"); });
    tombol.classList.add("aktif");
    ukuran = tombol.dataset.ukuran;
    tampilkanHarga();
  });
});

// Pilih bahan
const tombolBahan = document.querySelectorAll("#pilihan-bahan button");
tombolBahan.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    tombolBahan.forEach(function (t) { t.classList.remove("aktif"); });
    tombol.classList.add("aktif");
    bahan = tombol.dataset.bahan;
  });
});

// Tambah / kurangi jumlah
const tampilanJumlah = document.getElementById("jumlah");

document.getElementById("tambah").addEventListener("click", function () {
  jumlah = jumlah + 1;
  tampilanJumlah.textContent = jumlah;
});

document.getElementById("kurang").addEventListener("click", function () {
  if (jumlah > 1) {
    jumlah = jumlah - 1;
    tampilanJumlah.textContent = jumlah;
  }
});

// Favorit
document.getElementById("tombol-favorit").addEventListener("click", function () {
  this.classList.toggle("suka");
});

// Pesan kecil
const toast = document.getElementById("toast");

function tampilkanToast(teks) {
  toast.textContent = teks;
  toast.classList.add("tampil");
  setTimeout(function () {
    toast.classList.remove("tampil");
  }, 2000);
}

// Masukkan ke keranjang
function tambahKeKeranjang() {
  let keranjang = [];
  try {
    keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];
  } catch (e) {
    keranjang = [];
  }

  const sudahAda = keranjang.find(function (item) {
    return item.id === produk.id && item.ukuran === ukuran && item.bahan === bahan;
  });

  if (sudahAda) {
    sudahAda.jumlah = sudahAda.jumlah + jumlah;
  } else {
    keranjang.push({
      id: produk.id,
      nama: produk.nama,
      harga: hargaProduk(produk, ukuran),
      ukuran: ukuran,
      bahan: bahan,
      jumlah: jumlah
    });
  }

  localStorage.setItem("keranjang", JSON.stringify(keranjang));
}

document.getElementById("tombol-keranjang").addEventListener("click", function () {
  tambahKeKeranjang();
  tampilkanToast("Ditambahkan ke keranjang");
});

document.getElementById("tombol-pesan").addEventListener("click", function () {
  tambahKeKeranjang();
  window.location.href = "keranjang.html";
});
});