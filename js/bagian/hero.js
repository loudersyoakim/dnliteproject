// HERO → foto besar paling atas + judul. Tulisannya ada di teks.js (hero_*), fotonya di gambar.js (hero)
Bagian.hero = () => `
  <section class="hero" id="home">
    <img class="hero-bg" src="${F(GAMBAR.hero, "hero")}" alt="Fresh Wine Coffee ${CONFIG.merek}" />
    <div class="hero-overlay"></div>
    <div class="hero-text">
      ${t("hero_eyebrow") ? `<p class="small">${t("hero_eyebrow")}</p>` : ""}
      <h1>${t("hero_title")}</h1>
      <p class="sub">${t("hero_sub")}</p>
      <a href="#produk" class="btn btn-gold">${t("hero_cta")}</a>
    </div>
  </section>`;
