// 1. Info tambahan tiap produk (kode dan foto)
const infoProduk = {
  "1": { kode: "PG-A1-Biru",   foto: "images/produk1.png" },
  "2": { kode: "PG-A2-Ungu",   foto: "images/produk2.png" },
  "3": { kode: "PG-B1-Kuning", foto: "images/produk3.png" },
  "4": { kode: "PG-B2-Putih",  foto: "images/produk4.png" }
};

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

function formatTanggal(teksTanggal) {
  const tanggal = new Date(teksTanggal);
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }) + ", " + tanggal.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

// 3. Ambil riwayat pesanan
const riwayat = bacaData("riwayat", []);
const daftar = document.getElementById("daftar");
const kosong = document.getElementById("kosong");

if (riwayat.length === 0) {
  kosong.style.display = "block";
}

// 4. Tampilkan pesanan, yang terbaru di atas
riwayat.slice().reverse().forEach(function (p) {
  // Baris-baris barang
  let barisBarang = "";
  let jumlahBarang = 0;

  p.barang.forEach(function (item) {
    const info = infoProduk[item.id] || { kode: item.nama, foto: "" };
    jumlahBarang = jumlahBarang + item.jumlah;

    barisBarang += `
      <div class="baris-pesanan">
        <div class="pesanan-foto" style="background-image: url('${info.foto}');"></div>
        <div class="pesanan-info">
          <p class="nama">${info.kode}</p>
          <p>${item.bahan} · ${item.ukuran}</p>
          <p>${item.jumlah} × ${rupiah(item.harga)}</p>
        </div>
        <p class="pesanan-harga">${rupiah(item.harga * item.jumlah)}</p>
      </div>
    `;
  });

  const kelasStatus = p.status.toLowerCase();

  const kartu = document.createElement("section");
  kartu.className = "pesanan";
  kartu.innerHTML = `
    <div class="pesanan-atas">
      <div>
        <p class="p-nomor">${p.nomor}</p>
        <p class="p-tanggal">${formatTanggal(p.tanggal)}</p>
      </div>
      <span class="status ${kelasStatus}">${p.status}</span>
    </div>

    ${barisBarang}

    <div class="p-total">
      <span>Total (${jumlahBarang} barang)</span>
      <span class="tebal">${rupiah(p.total)}</span>
    </div>

    <button class="lihat-detail">Lihat detail</button>

    <div class="p-detail">
      <p class="judul-kecil">Pembayaran</p>
      <p>${p.metode}</p>
      <div class="baris-biaya"><span>Subtotal</span><span>${rupiah(p.subtotal)}</span></div>
      <div class="baris-biaya"><span>Ongkos kirim</span><span>${rupiah(p.ongkir)}</span></div>

      <p class="judul-kecil">Dikirim ke</p>
      <p class="d-nama"></p>
      <p class="d-telp"></p>
      <p class="d-alamat"></p>

      <p class="judul-kecil d-judul-catatan">Catatan untuk penjual</p>
      <p class="d-catatan"></p>
    </div>
  `;

  // Teks yang diketik pembeli dimasukkan dengan textContent (lebih aman)
  kartu.querySelector(".d-nama").textContent = p.alamat.nama;
  kartu.querySelector(".d-telp").textContent = p.alamat.telp;
  kartu.querySelector(".d-alamat").textContent = p.alamat.alamat;

  if (p.catatan) {
    kartu.querySelector(".d-catatan").textContent = p.catatan;
  } else {
    kartu.querySelector(".d-judul-catatan").style.display = "none";
  }

  // Tombol "Lihat detail" membuka/menutup bagian detail
  const tombolDetail = kartu.querySelector(".lihat-detail");
  tombolDetail.addEventListener("click", function () {
    kartu.classList.toggle("terbuka");
    if (kartu.classList.contains("terbuka")) {
      tombolDetail.textContent = "Sembunyikan detail";
    } else {
      tombolDetail.textContent = "Lihat detail";
    }
  });

  daftar.appendChild(kartu);
});