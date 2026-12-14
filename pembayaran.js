// 1. Alat bantu kecil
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

// 2. Ambil data dari langkah sebelumnya
const pesanan = bacaData("pesanan", []);
const pengiriman = bacaData("pengiriman", { subtotal: 0, ongkir: 0, total: 0, catatan: "" });

// Kalau datanya tidak ada, kembali ke halaman Pengiriman
if (pesanan.length === 0 || !localStorage.getItem("pengiriman")) {
  window.location.href = "pengiriman.html";
}

document.getElementById("subtotal").textContent = rupiah(pengiriman.subtotal);
document.getElementById("ongkir").textContent = rupiah(pengiriman.ongkir);
document.getElementById("nilai-total").textContent = rupiah(pengiriman.total);

// 3. Pilih metode pembayaran
const pilihanMetode = document.querySelectorAll('input[name="metode"]');
const panel = document.getElementById("panel-instruksi");
const judulInstruksi = document.getElementById("judul-instruksi");
const isiInstruksi = document.getElementById("isi-instruksi");
const kotakKode = document.getElementById("kotak-kode");

let metode = "";
let kodeBayar = "";

// Membuat nomor Virtual Account CONTOH (bukan nomor sungguhan)
function buatNomorVA() {
  let angka = "8808";
  for (let i = 0; i < 12; i++) {
    angka = angka + Math.floor(Math.random() * 10);
  }
  return angka.match(/.{1,4}/g).join(" ");
}

pilihanMetode.forEach(function (pilihan) {
  pilihan.addEventListener("change", function () {
    metode = pilihan.value;
    panel.style.display = "block";
    kotakKode.innerHTML = "";

    if (metode === "QRIS") {
      kodeBayar = "QRIS";
      judulInstruksi.textContent = "Bayar dengan QRIS";
      isiInstruksi.textContent = "Pindai kode QR di bawah lewat aplikasi bank atau e-wallet kamu. (Kode contoh: belum terhubung ke penyedia pembayaran.)";
      kotakKode.innerHTML = '<div class="qr-contoh">QR contoh</div>';
    } else {
      kodeBayar = buatNomorVA();
      judulInstruksi.textContent = "Virtual Account " + metode.replace("VA ", "");
      isiInstruksi.textContent = "Transfer ke nomor Virtual Account berikut. (Nomor contoh: belum terhubung ke bank.)";
      kotakKode.innerHTML = '<p class="nomor-va">' + kodeBayar + "</p>";
    }
  });
});

// 4. Tombol Bayar Sekarang
document.getElementById("tombol-bayar").addEventListener("click", function () {
  if (metode === "") {
    tampilkanToast("Pilih metode pembayaran dulu");
    return;
  }

  // Buat nomor pesanan, misalnya PG20261215-4821
  const sekarang = new Date();
  const bulan = String(sekarang.getMonth() + 1).padStart(2, "0");
  const tanggal = String(sekarang.getDate()).padStart(2, "0");
  const nomor = "PG" + sekarang.getFullYear() + bulan + tanggal + "-" + Math.floor(1000 + Math.random() * 9000);

  // Simpan ke riwayat pesanan
  const riwayat = bacaData("riwayat", []);
  riwayat.push({
    nomor: nomor,
    tanggal: sekarang.toISOString(),
    barang: pesanan,
    alamat: pengiriman.alamat,
    catatan: pengiriman.catatan,
    subtotal: pengiriman.subtotal,
    ongkir: pengiriman.ongkir,
    total: pengiriman.total,
    metode: metode,
    kodeBayar: kodeBayar,
    status: "Diproses"
  });
  localStorage.setItem("riwayat", JSON.stringify(riwayat));

  // Buang barang yang sudah dibeli dari keranjang (yang tidak dicentang tetap ada)
  const keranjang = bacaData("keranjang", []);
  const sisa = keranjang.filter(function (item) {
    return item.dipilih === false;
  });
  localStorage.setItem("keranjang", JSON.stringify(sisa));

  // Bersihkan data sementara
  localStorage.removeItem("pesanan");
  localStorage.removeItem("pengiriman");
  localStorage.setItem("pesananTerakhir", nomor);

  window.location.href = "berhasil.html";
});