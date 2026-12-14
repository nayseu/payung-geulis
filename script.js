const lencana = document.getElementById("jumlah-keranjang");

let keranjang = [];
try {
  keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];
} catch (e) {
  keranjang = [];
}

let totalBarang = 0;
keranjang.forEach(function (item) {
  totalBarang = totalBarang + item.jumlah;
});

lencana.textContent = totalBarang;