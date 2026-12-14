// 1. Info tambahan tiap produk (kode dan foto)
const infoProduk = {
  "1": { kode: "PG-A1-Biru",   foto: "images/produk1.png" },
  "2": { kode: "PG-A2-Ungu",   foto: "images/produk2.png" },
  "3": { kode: "PG-B1-Kuning", foto: "images/produk3.png" },
  "4": { kode: "PG-B2-Putih",  foto: "images/produk4.png" }
};

// Ongkos kirim: ANGKA CONTOH, nanti diganti hitungan asli (RajaOngkir, dll.)
const ONGKIR = 15000;

// 2. Alat bantu kecil
function bacaData(kunci, cadangan) {
  try {
    const hasil = JSON.parse(localStorage.getItem(kunci));
    return hasil === null ? cadangan : hasil;
  } catch (e) {
    return cadangan;
  }
}

function rupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

const toast = document.getElementById("toast");
function tampilkanToast(teks) {
  toast.textContent = teks;
  toast.classList.add("tampil");
  setTimeout(function () {
    toast.classList.remove("tampil");
  }, 2000);
}

// 3. Ambil barang yang dibeli (dari tombol CheckOut di Keranjang)
const pesanan = bacaData("pesanan", []);

// Kalau tidak ada pesanan, kembalikan ke Keranjang
if (pesanan.length === 0) {
  window.location.href = "keranjang.html";
}

// 4. Tampilkan ringkasan pesanan dan hitung biaya
const daftarPesanan = document.getElementById("daftar-pesanan");
let subtotal = 0;

pesanan.forEach(function (item) {
  const info = infoProduk[item.id] || { kode: item.nama, foto: "" };
  const hargaBaris = item.harga * item.jumlah;
  subtotal = subtotal + hargaBaris;

  const baris = document.createElement("div");
  baris.className = "baris-pesanan";
  baris.innerHTML = `
    <div class="pesanan-foto" style="background-image: url('${info.foto}');"></div>
    <div class="pesanan-info">
      <p class="nama">${info.kode}</p>
      <p>${item.bahan} · ${item.ukuran}</p>
      <p>${item.jumlah} × ${rupiah(item.harga)}</p>
    </div>
    <p class="pesanan-harga">${rupiah(hargaBaris)}</p>
  `;
  daftarPesanan.appendChild(baris);
});

const total = subtotal + ONGKIR;
document.getElementById("subtotal").textContent = rupiah(subtotal);
document.getElementById("ongkir").textContent = rupiah(ONGKIR);
document.getElementById("nilai-total").textContent = rupiah(total);

// 5. Alamat pengiriman
const alamatRingkas = document.getElementById("alamat-ringkas");
const alamatIsian = document.getElementById("alamat-isian");
const tombolUbah = document.getElementById("tombol-ubah");

const isianNama = document.getElementById("i-nama");
const isianTelp = document.getElementById("i-telp");
const isianAlamat = document.getElementById("i-alamat");

let alamat = bacaData("alamat", null);

function tampilkanAlamat() {
  if (alamat) {
    // Teks dari pengguna dimasukkan dengan textContent (lebih aman)
    document.getElementById("r-nama").textContent = alamat.nama;
    document.getElementById("r-telp").textContent = alamat.telp;
    document.getElementById("r-alamat").textContent = alamat.alamat;
    alamatRingkas.style.display = "block";
    alamatIsian.style.display = "none";
    tombolUbah.style.display = "inline";
  } else {
    alamatRingkas.style.display = "none";
    alamatIsian.style.display = "block";
    tombolUbah.style.display = "none";
  }
}

tombolUbah.addEventListener("click", function () {
  isianNama.value = alamat.nama;
  isianTelp.value = alamat.telp;
  isianAlamat.value = alamat.alamat;
  alamatRingkas.style.display = "none";
  alamatIsian.style.display = "block";
  tombolUbah.style.display = "none";
});

document.getElementById("tombol-simpan").addEventListener("click", function () {
  const nama = isianNama.value.trim();
  const telp = isianTelp.value.trim();
  const teksAlamat = isianAlamat.value.trim();

  if (nama === "" || telp === "" || teksAlamat === "") {
    tampilkanToast("Lengkapi nama, nomor HP, dan alamat");
    return;
  }

  // Nomor HP: hanya angka (boleh diawali +), 9 sampai 15 karakter
  if (!/^\+?[0-9]{9,15}$/.test(telp)) {
    tampilkanToast("Nomor HP belum benar");
    return;
  }

  alamat = { nama: nama, telp: telp, alamat: teksAlamat };
  localStorage.setItem("alamat", JSON.stringify(alamat));
  tampilkanAlamat();
  tampilkanToast("Alamat disimpan");
});

tampilkanAlamat();

// 6. Lanjut ke pembayaran
document.getElementById("tombol-lanjut").addEventListener("click", function () {
  if (!alamat) {
    tampilkanToast("Isi dan simpan alamat dulu ya");
    return;
  }

  const dataPengiriman = {
    alamat: alamat,
    catatan: document.getElementById("catatan").value.trim(),
    subtotal: subtotal,
    ongkir: ONGKIR,
    total: total
  };
  localStorage.setItem("pengiriman", JSON.stringify(dataPengiriman));

  window.location.href = "pembayaran.html";
});