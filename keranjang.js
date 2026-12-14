// 1. Info tambahan tiap produk (kode dan foto)
const infoProduk = {
  "1": { kode: "PG-A1-Biru",   foto: "images/produk1.png" },
  "2": { kode: "PG-A2-Ungu",   foto: "images/produk2.png" },
  "3": { kode: "PG-B1-Kuning", foto: "images/produk3.png" },
  "4": { kode: "PG-B2-Putih",  foto: "images/produk4.png" }
};

// 2. Ambil isi keranjang dari browser
let keranjang = [];
try {
  keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];
} catch (e) {
  keranjang = [];
}

// Setiap barang punya status "dipilih" (awalnya dicentang semua)
keranjang.forEach(function (item) {
  if (item.dipilih === undefined) {
    item.dipilih = true;
  }
});

// 3. Elemen di halaman
const daftar = document.getElementById("daftar");
const kosong = document.getElementById("kosong");
const barisPilih = document.getElementById("baris-pilih");
const barTotal = document.getElementById("bar-total");
const nilaiTotal = document.getElementById("nilai-total");
const pilihSemua = document.getElementById("pilih-semua");
const toast = document.getElementById("toast");

// 4. Alat bantu kecil
function simpan() {
  localStorage.setItem("keranjang", JSON.stringify(keranjang));
}

function rupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function tampilkanToast(teks) {
  toast.textContent = teks;
  toast.classList.add("tampil");
  setTimeout(function () {
    toast.classList.remove("tampil");
  }, 2000);
}

// 5. Hitung total dari barang yang dicentang
function hitungTotal() {
  let total = 0;
  keranjang.forEach(function (item) {
    if (item.dipilih) {
      total = total + item.harga * item.jumlah;
    }
  });
  nilaiTotal.textContent = rupiah(total);

  // Kotak "Pilih Semua" tercentang kalau semua barang tercentang
  pilihSemua.checked = keranjang.length > 0 && keranjang.every(function (item) {
    return item.dipilih;
  });
}

// 6. Gambar ulang daftar barang
function gambar() {
  daftar.innerHTML = "";

  // Kalau keranjang kosong, tampilkan pesan kosong
  if (keranjang.length === 0) {
    kosong.style.display = "block";
    barisPilih.style.display = "none";
    barTotal.style.display = "none";
    return;
  }

  kosong.style.display = "none";
  barisPilih.style.display = "flex";
  barTotal.style.display = "block";

  keranjang.forEach(function (item, nomor) {
    const info = infoProduk[item.id] || { kode: item.nama, foto: "" };

    const kartu = document.createElement("div");
    kartu.className = "item";
    kartu.innerHTML = `
      <input type="checkbox" class="item-cek" data-aksi="pilih" data-nomor="${nomor}" ${item.dipilih ? "checked" : ""}>
      <div class="item-foto" style="background-image: url('${info.foto}');"></div>
      <div class="item-info">
        <p class="item-nama">${info.kode}</p>
        <p class="item-varian">${item.bahan} · ${item.ukuran}</p>
        <p class="item-harga">${rupiah(item.harga)}</p>
      </div>
      <div class="item-kanan">
        <button class="item-hapus" data-aksi="hapus" data-nomor="${nomor}" aria-label="Hapus barang">
          <svg class="ikon" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>
        </button>
        <div class="stepper-kecil">
          <button data-aksi="kurang" data-nomor="${nomor}" aria-label="Kurangi">−</button>
          <span>${item.jumlah}</span>
          <button data-aksi="tambah" data-nomor="${nomor}" aria-label="Tambah">+</button>
        </div>
      </div>
    `;
    daftar.appendChild(kartu);
  });

  hitungTotal();
}

// 7. Klik di dalam daftar: hapus, kurangi, tambah
daftar.addEventListener("click", function (e) {
  const tombol = e.target.closest("button[data-aksi]");
  if (!tombol) {
    return;
  }

  const nomor = Number(tombol.dataset.nomor);
  const aksi = tombol.dataset.aksi;

  if (aksi === "hapus") {
    keranjang.splice(nomor, 1);
  } else if (aksi === "kurang" && keranjang[nomor].jumlah > 1) {
    keranjang[nomor].jumlah = keranjang[nomor].jumlah - 1;
  } else if (aksi === "tambah") {
    keranjang[nomor].jumlah = keranjang[nomor].jumlah + 1;
  }

  simpan();
  gambar();
});

// Centang / hilangkan centang satu barang
daftar.addEventListener("change", function (e) {
  if (e.target.dataset.aksi === "pilih") {
    const nomor = Number(e.target.dataset.nomor);
    keranjang[nomor].dipilih = e.target.checked;
    simpan();
    hitungTotal();
  }
});

// 8. Pilih semua
pilihSemua.addEventListener("change", function () {
  keranjang.forEach(function (item) {
    item.dipilih = pilihSemua.checked;
  });
  simpan();
  gambar();
});

// 9. Hapus semua barang yang dicentang
document.getElementById("hapus-terpilih").addEventListener("click", function () {
  const adaYangDipilih = keranjang.some(function (item) {
    return item.dipilih;
  });

  if (!adaYangDipilih) {
    tampilkanToast("Belum ada barang yang dipilih");
    return;
  }

  keranjang = keranjang.filter(function (item) {
    return !item.dipilih;
  });
  simpan();
  gambar();
});

// 10. CheckOut
document.getElementById("tombol-checkout").addEventListener("click", function () {
  const dipilih = keranjang.filter(function (item) {
    return item.dipilih;
  });

  if (dipilih.length === 0) {
    tampilkanToast("Pilih barang dulu ya");
    return;
  }

  // Simpan barang yang dibeli untuk halaman berikutnya
  localStorage.setItem("pesanan", JSON.stringify(dipilih));
  window.location.href = "pengiriman.html";
});

// 11. Jalankan pertama kali
gambar();