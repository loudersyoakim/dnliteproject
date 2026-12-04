// FEED INSTAGRAM → 9 kotak. Isinya diatur di gambar.js (GAMBAR.feed)
Bagian.feed = () => {
  const kotak = GAMBAR.feed.map((k) => {
    if (k.tipe === "foto") return `<div class="f"><img src="${F(k.src, "feed")}" alt="" style="object-position:${k.posisi || "50% 50%"}" /></div>`;
    if (k.tipe === "logo") return `<div class="f ${k.gelap ? "dark" : "light"}"><img class="lg" src="${k.gelap ? GAMBAR.logoTerang : GAMBAR.logoGelap}" alt="" /></div>`;
    return `<div class="f ${k.gelap ? "dark" : "light"}">${k.logo ? `<img class="lg" src="${GAMBAR.logoTerang}" alt="" />` : ""}<span>${t(k.kunci)}</span></div>`;
  }).join("");
  return `
  <section class="feed" aria-label="Instagram">
    <div class="feed-head">
      <p class="small">Instagram</p>
      <h2>@${CONFIG.ig}</h2>
      <p>${t("feed_desc")}</p>
      <a href="${CONFIG.igLink}" target="_blank" rel="noopener" class="btn btn-dark" style="margin-top:1.8rem">${t("feed_cta")}</a>
    </div>
    <div class="feed-grid">${kotak}</div>
  </section>`;
};
