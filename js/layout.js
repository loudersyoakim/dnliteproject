// ============================================================
//  LAYOUT.JS  →  navbar, footer, tombol bahasa (dipakai semua halaman)
//  Mau ubah menu / isi footer? Di sini tempatnya.
// ============================================================
function renderHeader() {
  const home = Halaman.index ? "" : "index.html"; // di halaman lain, link menu balik ke index.html
  const solid = Halaman.index ? "" : "always-solid";
  return `
  <header class="nav ${solid}" id="nav">
    <a href="${home || "index.html"}#home" class="logo" aria-label="${CONFIG.merek}">
      <img class="mark" src="${GAMBAR.logoTerang}" alt="Logo ${CONFIG.merek}" /><span>LITE</span>
    </a>
    <nav id="menu">
      <a href="${home}#home">${t("nav_home")}</a>
      <a href="${home}#tentang">${t("nav_about")}</a>
      <a href="${home}#produk">${t("nav_products")}</a>
      <a href="${home}#proses">${t("nav_process")}</a>
      <a href="#kontak">${t("nav_contact")}</a>
    </nav>
    <div class="nav-right">
      <a href="${home}#produk" class="icon-btn" aria-label="Produk">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      </a>
      <a href="keranjang.html" class="cart" aria-label="Keranjang">
        <svg viewBox="0 0 24 24"><path d="M6 6h15l-1.5 9h-12z" /><circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" /><path d="M6 6 5 3H2" /></svg>
        <b id="cartCount">0</b>
      </a>
      <button class="burger" id="burger" aria-label="Menu">Menu</button>
    </div>
  </header>`;
}

function renderFooter() {
  const tombolWA = Halaman.footerWA
    ? `<a href="#" class="btn btn-gold" id="wa">${t("foot_wa")}</a>`
    : "";
  return `
  <footer id="kontak">
    <div class="f-brand">
      <a href="index.html" class="logo"><img class="mark" src="${GAMBAR.logoTerang}" alt="" /><span>LITE</span></a>
      <p class="tag">Classic<br />Simple Luxury</p>
    </div>
    <div class="f-col">
      <h4>${t("foot_contact")}</h4>
      <p>WhatsApp: ${CONFIG.waTampil}</p>
      <p>Instagram: <a href="${CONFIG.igLink}" target="_blank" rel="noopener">@${CONFIG.ig}</a></p>
      <p>Email: <a href="mailto:${CONFIG.email}">${CONFIG.email}</a></p>
      <p class="mini">${t("foot_by")} ${CONFIG.produsen}<br />${CONFIG.pirt}</p>
    </div>
    <div class="f-col">
      <h4>${t("foot_order")}</h4>
      <p id="orderNote">${t("order_empty")}</p>
      ${tombolWA}
      ${tombolChannel(null, "btn btn-gold")}
    </div>
    <p class="copy">© 2026 ${CONFIG.merek} — Premium Gayo Coffee. ${t("foot_rights")}</p>
  </footer>`;
}

function renderBahasa() {
  return `
  <div class="lang-float" role="group" aria-label="Language">
    <button type="button" class="lang-btn ${bahasa === "id" ? "active" : ""}" data-lang="id">ID</button>
    <span class="lang-sep">/</span>
    <button type="button" class="lang-btn ${bahasa === "en" ? "active" : ""}" data-lang="en">EN</button>
  </div>`;
}

// Gambar ulang semua halaman (dipanggil pas awal & pas ganti bahasa)
function gambarHalaman() {
  document.documentElement.lang = bahasa;
  $("site-header").innerHTML = renderHeader();
  $("app").innerHTML = Halaman.main();
  $("site-footer").innerHTML = renderFooter();
  $("site-lang").innerHTML = renderBahasa();
  if (Halaman.judul) document.title = Halaman.judul();
  segarkanKeranjang();
  aturNavbar();
}

// Navbar jadi solid pas di-scroll + menu HP
function aturNavbar() {
  const nav = $("nav"),
    menu = $("menu");
  const cek = () =>
    nav.classList.toggle(
      "solid",
      (window.scrollY || 0) > 15 || nav.classList.contains("always-solid"),
    );
  window.onscroll = cek;
  cek();
  $("burger").onclick = () => {
    menu.classList.toggle("open");
    nav.classList.add("solid");
  };
  menu.onclick = (e) => {
    if (e.target.tagName === "A") {
      menu.classList.remove("open");
      cek();
    }
  };
}

// Semua klik tombol ditangani di sini (pakai atribut data-...)
document.addEventListener("click", (e) => {
  const lang = e.target.closest("[data-lang]");
  if (lang) {
    bahasa = lang.dataset.lang;
    localStorage.setItem("dn_lang", bahasa);
    gambarHalaman();
    return;
  }

  const add = e.target.closest("[data-add]");
  if (add) {
    Keranjang.ubah(add.dataset.add, 1);
    const awal = add.dataset.label || add.textContent;
    add.dataset.label = awal;
    add.textContent = t("btn_added");
    setTimeout(() => (add.textContent = awal), 1000);
    return;
  }
  const aksi = e.target.closest("[data-aksi]");
  if (aksi) {
    const { aksi: a, id } = aksi.dataset;
    if (a === "inc") Keranjang.ubah(id, 1);
    if (a === "dec") Keranjang.ubah(id, -1);
    if (a === "del") Keranjang.hapus(id);
    if (a === "clear") Keranjang.kosongkan();
    if (a === "thumb") {
      $("mainImg").src = aksi.dataset.src;
      document
        .querySelectorAll(".thumbs button")
        .forEach((x) => x.classList.toggle("on", x === aksi));
    }
  }
});

// Dipanggil di akhir tiap file halaman-*.js
function Mulai() {
  gambarHalaman();
  if (location.hash) {
    const el = document.querySelector(location.hash);
    if (el) el.scrollIntoView();
  }
}
