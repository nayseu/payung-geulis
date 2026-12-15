muatProduk().then(function () {

  // ===== Angka di ikon keranjang =====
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

  // ===== Kartu produk (dibuat dari data Supabase) =====
  const wadah = document.getElementById("daftar-produk");

  DAFTAR_PRODUK.forEach(function (produk) {
    const kartu = document.createElement("div");
    kartu.className = "kartu";
    kartu.innerHTML = `
      <div class="foto" style="background-image: url('${produk.foto}');"></div>
      <h3>${produk.id}</h3>
      <p class="harga">RP ${hargaTerendah(produk).toLocaleString("id-ID")}+</p>
      <a class="detail" href="detail.html?id=${produk.id}">Detail</a>
    `;
    wadah.appendChild(kartu);
  });

});