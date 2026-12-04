// DAFTAR PRODUK → tab filter + grid kartu kecil (4 kolom di laptop, 2 kolom di HP).
// Datanya dari data/produk.js. Nambah produk / kategori di sana, di sini gak perlu diedit.

let filterProduk = "semua"; // tab yang lagi aktif

// 1 kartu produk. Tombol "Lihat Detail Produk" ada DI ATAS tombol "+ Pesan"
function kartuProduk(p) {
  const kat = KATEGORI[p.kategori];
  return `
    <article class="p-card">
      <a class="p-thumb" href="produk.html?id=${p.id}" aria-label="${p.nama}">
        ${imgProduk(fotoProduk(p), p.nama)}
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      </a>
      <div class="p-meta">
        <div>
          <p class="p-kat">${kat ? L(kat.judul) + " · " : ""}${p.berat}</p>
          <h3>${p.nama}</h3>
          ${L(p.ringkas) ? `<p class="p-sub">${L(p.ringkas)}</p>` : ""}
        </div>
        <div class="p-actions">
          <a class="btn btn-dark" href="produk.html?id=${p.id}">${t("btn_detail")}</a>
          <button class="btn btn-gold-solid" data-add="${p.id}">${t("btn_add")}</button>
        </div>
      </div>
    </article>`;
}

// tab: "Semua" + 1 tab per kategori (otomatis dari KATEGORI)
function tabsProduk() {
  const tabs = [["semua", t("filter_all"), PRODUK.length]].concat(
    Object.entries(KATEGORI).map(([k, v]) => [
      k,
      L(v.judul),
      PRODUK.filter((p) => p.kategori === k).length,
    ]),
  );
  return `<div class="tabs-produk" role="tablist">${tabs
    .map(
      ([k, label, kecil]) =>
        `<button class="tab-produk ${filterProduk === k ? "on" : ""}" data-filter="${k}">${label}<small>${kecil}</small></button>`,
    )
    .join("")}</div>`;
}

const isiProduk = () => {
  const list =
    filterProduk === "semua"
      ? PRODUK
      : PRODUK.filter((p) => p.kategori === filterProduk);
  return (
    tabsProduk() +
    `<div class="grid-produk">${list.map(kartuProduk).join("")}</div>`
  );
};

Bagian.produk = () => `
  <section class="products-wrap" id="produk">
    <div class="section-head">
      <p class="small">${t("prod_eyebrow")}</p>
      <h2>${t("prod_title")}</h2>
    </div>
    <div id="produk-isi">${isiProduk()}</div>
  </section>`;

// klik tab → cuma isi produk yang diganti (halaman gak ke-reload)
document.addEventListener("click", (e) => {
  const f = e.target.closest("[data-filter]");
  if (!f || !$("produk-isi")) return;
  filterProduk = f.dataset.filter;
  $("produk-isi").innerHTML = isiProduk();
});
