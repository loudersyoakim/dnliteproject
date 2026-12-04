// TENTANG → foto gunung + cerita. Kalimat "From Sip to Spark" sekarang ada di sini (story_quote di teks.js)
Bagian.tentang = () => `
  <section class="story" id="tentang">
    <div class="story-img"><img src="${F(GAMBAR.tentang, "tentang")}" alt="Dataran tinggi Gayo berkabut" /></div>
    <div class="story-text">
      <p class="small">${t("story_eyebrow")}</p>
      <h2>${t("story_title")}</h2>
      <span class="rule"></span>
      <p>${t("story_desc")}</p>
      <blockquote class="story-quote">${t("story_quote")}</blockquote>
      <a href="#proses" class="btn btn-dark">${t("story_cta")}</a>
    </div>
  </section>`;
