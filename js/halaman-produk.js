// HALAMAN DETAIL PRODUK (produk.html?id=fresh-wine-coffee)
// Isinya otomatis dari data/produk.js. Field yang kosong otomatis disembunyiin.
// Foto galeri cuma muncul kalau CONFIG.fotoDiDetail = true (data/config.js)
const dots = (n, total = 5) =>
  `<span class="dots" aria-label="${n} ${t("acid_of")} ${total}">` +
  Array.from({ length: total }, (_, i) => `<i class="${i < n ? "" : "off"}"></i>`).join("") + `</span>`;

function barisSpesifikasi(p) {
  const baris = [
    [t("th_ing"), L(p.komposisi)],
    [t("th_bean"), L(p.biji)],
    [t("th_grind"), L(p.giling)],
    [t("th_roast"), L(p.sangrai)],
    [t("th_acid"), p.acidity ? `${dots(p.acidity)} <small>${p.acidity} ${t("acid_of")}</small>` : ""],
    [t("th_weight"), p.berat],
  ];
  return baris.filter(([, v]) => v).map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("");
}

const produkDipilih = () => produkById(new URLSearchParams(location.search).get("id"));

Halaman = {
  footerWA: false,
  judul: () => { const p = produkDipilih(); return `${p ? p.nama : "Produk"} — ${CONFIG.merek}`; },
  main: () => {
    const p = produkDipilih();
    if (!p) return `<section class="detail-wrap"><p>${t("detail_notfound")}</p><a class="btn btn-dark" href="index.html#produk">${t("detail_back")}</a></section>`;
    const adaDetail = p.deskripsi || p.komposisi || p.biji || p.flavor || p.acidity;
    const flavor = p.flavor ? `<p class="small">${t("th_flavor")}</p><div class="chips">${L(p.flavor).map((f) => `<span>${f}</span>`).join("")}</div>` : "";
    let galeri = "";
    if (CONFIG.fotoDiDetail) {
      const foto = (p.galeri && p.galeri.length ? p.galeri : [p.gambar]).map((f) => F(f, "produk"));
      galeri = `<div class="gallery">
          <img id="mainImg" src="${foto[0]}" alt="${p.nama}" />
          ${foto.length > 1 ? `<div class="thumbs">${foto.map((f, i) => `<button class="${i ? "" : "on"}" data-aksi="thumb" data-src="${f}"><img src="${f}" alt="" /></button>`).join("")}</div>` : ""}
        </div>`;
    }
    return `
    <section class="page-banner">
      <p class="small">${t("detail_eyebrow")}</p>
      <h1>${p.nama}</h1>
    </section>
    <section class="detail-wrap">
      <div class="${galeri ? "products-detail" : "detail-only"}">
        ${galeri}
        <div class="info">
          <p class="lead">${L(p.deskripsi) || L(p.ringkas) || t("desc_soon")}</p>
          <table class="spec">${barisSpesifikasi(p)}</table>
          ${flavor}
          ${adaDetail ? "" : `<p class="lead">${t("detail_soon")}</p>`}
          <div class="buy">
            <button class="btn btn-gold-solid" data-add="${p.id}">${t("btn_add_long")}</button>
            <a class="btn btn-dark" href="index.html#produk">${t("detail_back")}</a>
          </div>
          ${tombolChannel(p)}
        </div>
      </div>
    </section>`;
  },
};
Mulai();
