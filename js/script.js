// Menu hamburger
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

if (hamburger && menu) {
  hamburger.addEventListener("click", function () {
    menu.classList.toggle("tampil");
  });
}

// Highlight link menu sesuai halaman aktif
const halamanSekarang = window.location.pathname.split("/").pop() || "index.html";
const linkMenu = document.querySelectorAll("#menu a");

linkMenu.forEach(function (link) {
  const tujuan = link.getAttribute("href");
  if (tujuan === halamanSekarang) {
    link.classList.add("aktif");
  }
});

// Tombol kembali ke atas saat scroll > 300px
const btnKeAtas = document.createElement("button");
btnKeAtas.id = "btn-ke-atas";
btnKeAtas.type = "button";
btnKeAtas.textContent = "↑";
btnKeAtas.title = "Kembali ke atas";
btnKeAtas.style.cssText =
  "position:fixed;right:20px;bottom:20px;display:none;padding:10px 14px;border:none;border-radius:50%;background:#e66b00;color:#fff;font-size:18px;cursor:pointer;z-index:999;";
document.body.appendChild(btnKeAtas);

window.addEventListener("scroll", function () {
  btnKeAtas.style.display = window.scrollY > 300 ? "block" : "none";
});

btnKeAtas.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});