function bacaData(kunci, cadangan) {
  try {
    const hasil = JSON.parse(localStorage.getItem(kunci));
    return hasil === null ? cadangan : hasil;
  } catch (e) {
    return cadangan;
  }
}

const nomorTerakhir = localStorage.getItem("pesananTerakhir");
const riwayat = bacaData("riwayat", []);

// Cari pesanan dengan nomor terakhir
const pesanan = riwayat.find(function (p) {
  return p.nomor === nomorTerakhir;
});

if (pesanan) {
  document.getElementById("h-nomor").textContent = pesanan.nomor;
  document.getElementById("h-metode").textContent = pesanan.metode;
  document.getElementById("h-total").textContent = "Rp " + pesanan.total.toLocaleString("id-ID");
  document.getElementById("h-status").textContent = pesanan.status;
} else {
  // Kalau tidak ada pesanan, kembali ke Beranda
  window.location.href = "index.html";
}