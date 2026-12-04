// 3 PANEL FOTO → foto di gambar.js (GAMBAR.mood), caption di teks.js (mood_1 / mood_2 / mood_3)
Bagian.mood = () => `
  <section class="moods" id="cerita">
    ${GAMBAR.mood.map((m, i) => `
      <figure>
        <img src="${F(m.src, "mood")}" alt="" style="object-position:${m.posisi || "50% 50%"}" />
        <figcaption>${t(`mood_${i + 1}`)}</figcaption>
      </figure>`).join("")}
  </section>`;
