// HALAMAN DETAIL PRODUK (produk.html?id=fresh-wine-coffee)
// Semua isinya otomatis dari data/produk.js. Field yang kosong otomatis disembunyiin.
const dots = (n, total = 5) =>
  `<span class="dots" aria-label="${n} ${t("acid_of")} ${total}">` +
  Array.from(
    { length: total },
    (_, i) => `<i class="${i < n ? "" : "off"}"></i>`,
  ).join("") +
  `</span>`;

function barisSpesifikasi(p) {
  const baris = [
    [t("th_cat"), L(KATEGORI[p.kategori]?.judul)],
    [t("th_ing"), L(p.komposisi)],
    [t("th_bean"), L(p.biji)],
    [t("th_grind"), L(p.giling)],
    [t("th_roast"), L(p.sangrai)],
    [
      t("th_acid"),
      p.acidity
        ? `${dots(p.acidity)} <small>${p.acidity} ${t("acid_of")}</small>`
        : "",
    ],
    [t("th_weight"), p.berat],
  ];
  return baris
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
    .join("");
}

Halaman = {
  footerWA: false,
  judul: () => {
    const p = produkById(new URLSearchParams(location.search).get("id"));
    return `${p ? p.nama : "Produk"} — ${CONFIG.merek}`;
  },
  main: () => {
    const p = produkById(new URLSearchParams(location.search).get("id"));
    if (!p)
      return `<section class="detail-wrap"><p>${t("detail_notfound")}</p><a class="btn btn-dark" href="index.html#produk">${t("detail_back")}</a></section>`;
    const foto = (p.galeri && p.galeri.length ? p.galeri : [p.gambar]).map(
      (f) => F(f, "produk"),
    );
    const adaDetail =
      p.deskripsi || p.komposisi || p.biji || p.flavor || p.acidity;
    const flavor = p.flavor
      ? `<p class="small">${t("th_flavor")}</p><div class="chips">${L(p.flavor)
          .map((f) => `<span>${f}</span>`)
          .join("")}</div>`
      : "";
    return `
    <section class="page-banner">
      <p class="small">${t("detail_eyebrow")}</p>
      <h1>${p.nama}</h1>
    </section>
    <section class="detail-wrap">
      <div class="products-detail">
        <div class="gallery">
          <img id="mainImg" src="${foto[0]}" alt="${p.nama}" onerror="this.onerror=null;this.src='${PLACEHOLDER.produk}'" />
          ${foto.length > 1 ? `<div class="thumbs">${foto.map((f, i) => `<button class="${i ? "" : "on"}" data-aksi="thumb" data-src="${f}"><img src="${f}" alt="" /></button>`).join("")}</div>` : ""}
        </div>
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
