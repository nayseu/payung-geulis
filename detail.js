// 1. Data produk (nanti bisa diganti dari database)
const daftarProduk = {
  "1": { nama: "Payung Geulis A1 Biru",   harga: 250000, foto: "images/produk1.png" },
  "2": { nama: "Payung Geulis A2 Ungu",   harga: 275000, foto: "images/produk2.png" },
  "3": { nama: "Payung Geulis B1 Kuning", harga: 300000, foto: "images/produk3.png" },
  "4": { nama: "Payung Geulis B2 Putih",  harga: 280000, foto: "images/produk4.png" }
};

// 2. Baca produk mana yang diklik, dari alamat (contoh: detail.html?id=2)
const parameter = new URLSearchParams(window.location.search);
const idProduk = parameter.get("id") || "1";
const produk = daftarProduk[idProduk] || daftarProduk["1"];

// 3. Tampilkan data produk di halaman
document.title = produk.nama + " | Payung Geulis";
document.getElementById("nama-produk").textContent = produk.nama;
document.getElementById("harga-produk").textContent = "Rp " + produk.harga.toLocaleString("id-ID");
document.getElementById("foto-besar").style.backgroundImage = "url('" + produk.foto + "')";

// 4. Pilihan pembeli (nilai awal)
let ukuran = "M";
let bahan = "Kertas";
let jumlah = 1;

// Pilih ukuran
const tombolUkuran = document.querySelectorAll("#pilihan-ukuran button");
tombolUkuran.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    tombolUkuran.forEach(function (t) { t.classList.remove("aktif"); });
    tombol.classList.add("aktif");
    ukuran = tombol.dataset.ukuran;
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

// Favorit (hati berubah merah)
document.getElementById("tombol-favorit").addEventListener("click", function () {
  this.classList.toggle("suka");
});

// 5. Pesan kecil yang muncul sebentar
const toast = document.getElementById("toast");

function tampilkanToast(teks) {
  toast.textContent = teks;
  toast.classList.add("tampil");
  setTimeout(function () {
    toast.classList.remove("tampil");
  }, 2000);
}

// 6. Masukkan ke keranjang (disimpan di browser, jadi tidak hilang saat pindah halaman)
function tambahKeKeranjang() {
  let keranjang = [];
  try {
    keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];
  } catch (e) {
    keranjang = [];
  }

  // Kalau barang yang sama persis sudah ada, tambah jumlahnya saja
  const sudahAda = keranjang.find(function (item) {
    return item.id === idProduk && item.ukuran === ukuran && item.bahan === bahan;
  });

  if (sudahAda) {
    sudahAda.jumlah = sudahAda.jumlah + jumlah;
  } else {
    keranjang.push({
      id: idProduk,
      nama: produk.nama,
      harga: produk.harga,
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