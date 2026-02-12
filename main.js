// ================= SCROLL =================
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// ================= DATA =================
let diamonds = [
  { nama: '5 Diamond', harga: '1.000' },
  { nama: '10 Diamond', harga: '1.800' },
  { nama: '12 Diamond', harga: '2.000' },
  { nama: '15 Diamond', harga: '2.700' },
  { nama: '20 Diamond', harga: '3.700' },
  { nama: '25 Diamond', harga: '3.800' },
  { nama: '30 Diamond', harga: '4.500' },
  { nama: '40 Diamond', harga: '6.500' },
  { nama: '50 Diamond', harga: '7.500' },
  { nama: '55 Diamond', harga: '8.000' },
  { nama: '70 Diamond', harga: '9.500' },
  { nama: '75 Diamond', harga: '10.000' },
  { nama: '80 Diamond', harga: '11.000' },
  { nama: '90 Diamond', harga: '12.500' },
  { nama: '100 Diamond', harga: '14.000' },
  { nama: '120 Diamond', harga: '15.900' },
  { nama: '140 Diamond', harga: '19.000' },
  { nama: '150 Diamond', harga: '20.500' },
  { nama: '200 Diamond', harga: '26.000' },
  { nama: '250 Diamond', harga: '34.000' },
  { nama: '300 Diamond', harga: '42.000' },
  { nama: '355 Diamond', harga: '48.500' },
    { nama: '375 Diamond', harga: '50.000' },
      { nama: '425 Diamond', harga: '54.000' },
      { nama: '475 Diamond', harga: '58.000' },
      {nama: '500 Diamond', harga: '60.000' },
      {nama: '565 Diamond', harga: '75.000' },
      { nama: '720 Diamond', harga: '93.000' },
];

let buyers = JSON.parse(localStorage.getItem('buyers')) || [];

let pilihanNama = '';
let pilihanHarga = '';

// ================= RENDER PRODUK =================
function renderDiamonds() {
  const container = document.getElementById('products');
  container.innerHTML = '';

  diamonds.forEach((d, i) => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
      <img src="ASET/diamond.png" alt="Diamond">
      <h3>${d.nama}</h3>
      <div class="price">Rp ${d.harga}</div>
    `;

    card.addEventListener("click", () => pilihDiamond(d.nama, d.harga));
    container.appendChild(card);
  });

  renderDiamondTable();
}
renderDiamonds();

// ================= PILIH DIAMOND =================
function pilihDiamond(nama, harga) {
  pilihanNama = nama;
  pilihanHarga = harga;

  document.getElementById('produk').value = `${nama} - Rp ${harga}`;
  document.getElementById('totalBayar').innerText = `Total: Rp ${harga}`;
}

// ================= ORDER =================
function orderNow() {
  const playerId = document.getElementById('playerId').value;

  if (!playerId || !pilihanNama) {
    alert("Lengkapi ID dan pilih diamond!");
    return;
  }

  buyers.push({
    player: playerId,
    diamond: pilihanNama
  });

  localStorage.setItem('buyers', JSON.stringify(buyers));
  renderBuyerTable();

  const pesan = `Halo FebzStore, saya ingin membeli ${pilihanNama}, ID Player: ${playerId}`;
  window.open(`https://wa.me/6283869704161?text=${encodeURIComponent(pesan)}`, '_blank');
}

// ================= QRIS =================
function konfirmasiBayar() {
  const playerId = document.getElementById('playerId').value;

  if (!playerId || !pilihanNama) {
    alert("Lengkapi data terlebih dahulu!");
    return;
  }

  const pesan = `Halo FebzStore, saya sudah transfer QRIS. ID: ${playerId}, Nominal: ${pilihanNama}`;
  window.open(`https://wa.me/6283869704161?text=${encodeURIComponent(pesan)}`, '_blank');
}

function bayarDana() {
  if (!pilihanNama) {
    alert("Pilih diamond dulu!");
    return;
  }

  window.open("https://link.dana.id", "_blank");
}

// ================= ADMIN LOGIN =================
const ADMIN_USER = "Febrii";
const ADMIN_PASS = "15022010";

function adminLogin() {
  document.getElementById("loginAdmin").classList.add("show");
}

function closeAdmin() {
  document.getElementById("loginAdmin").classList.remove("show");
  document.getElementById("loginError").innerText = "";
}

function cekAdmin() {
  const user = document.getElementById("adminUser").value;
  const pass = document.getElementById("adminPass").value;

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    closeAdmin();
    document.getElementById("adminPanel").style.display = "block";
    renderBuyerTable();
    renderDiamondTable();
  } else {
    document.getElementById("loginError").innerText = "Username atau Password salah!";
  }
}

function logoutAdmin() {
  document.getElementById("adminPanel").style.display = "none";
}

// ================= TAB SWITCH =================
function switchTab(tabId) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".tab-content").forEach(tc => tc.classList.remove("active"));

  document.getElementById(tabId).classList.add("active");

  if (tabId === "diamondTab") {
    document.querySelectorAll(".tab")[0].classList.add("active");
  } else {
    document.querySelectorAll(".tab")[1].classList.add("active");
  }
}

// ================= DIAMOND TABLE =================
function renderDiamondTable() {
  const tbody = document.querySelector("#diamondTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";

  diamonds.forEach((d, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${d.nama}</td>
        <td>Rp ${d.harga}</td>
        <td>
          <button class="admin-btn" onclick="hapusDiamond(${i})">Hapus</button>
        </td>
      </tr>
    `;
  });

  if (typeof Sortable !== "undefined") {
    Sortable.create(tbody, {
      animation: 150,
      onEnd: function () {
        const rows = tbody.querySelectorAll("tr");
        let newData = [];

        rows.forEach(row => {
          const nama = row.children[1].innerText;
          const harga = row.children[2].innerText.replace("Rp", "").trim();
          newData.push({ nama, harga });
        });

        diamonds = newData;
        renderDiamonds();
      }
    });
  }
}

function tambahDiamond() {
  const nama = prompt("Nama Diamond baru:");
  if (!nama) return;

  const harga = prompt("Harga Diamond baru:");
  if (!harga) return;

  diamonds.push({ nama, harga });
  renderDiamonds();
}

function hapusDiamond(index) {
  if (confirm("Hapus diamond ini?")) {
    diamonds.splice(index, 1);
    renderDiamonds();
  }
}

function resetDiamond() {
  if (confirm("Reset semua diamond?")) {
    diamonds = [];
    renderDiamonds();
  }
}

// ================= BUYER TABLE =================
function renderBuyerTable() {
  const tbody = document.querySelector("#buyerTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";

  buyers.forEach((b, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${b.player}</td>
        <td>${b.diamond}</td>
        <td>
          <button class="admin-btn" onclick="hapusBuyer(${i})">Hapus</button>
        </td>
      </tr>
    `;
  });
}

function hapusBuyer(index) {
  if (confirm("Hapus pembeli ini?")) {
    buyers.splice(index, 1);
    localStorage.setItem("buyers", JSON.stringify(buyers));
    renderBuyerTable();
  }
}

function resetBuyer() {
  if (confirm("Reset semua pembeli?")) {
    buyers = [];
    localStorage.setItem("buyers", JSON.stringify(buyers));
    renderBuyerTable();
  }
}


// ================= HERO ORDER BUTTON =================
document.addEventListener("DOMContentLoaded", function () {

  const heroBtn = document.querySelector(".btn-order");

  if (heroBtn) {
    heroBtn.addEventListener("click", function () {

      const nomor = "6283869704161"; // nomor WA kamu
      const pesan = "Halo FebzStore, saya ingin order diamond Free Fire.";

      const url = "https://wa.me/" + nomor + "?text=" + encodeURIComponent(pesan);

      window.open(url, "_blank");

    });
  }

});
