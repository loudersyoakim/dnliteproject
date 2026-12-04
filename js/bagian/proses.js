// PROSES (Our Process) → foto lanskap FULL satu layar + judul & 2 paragraf di atasnya, lalu 4 langkah berfoto.
// Teks: data/teks.js (proc_*, p_step1_t / p_step1_d … p_step4_*)
// Foto: data/gambar.js → GAMBAR.proses (banner + langkah)
Bagian.proses = () => `
  <section class="process" id="proses">
    <div class="proc-hero">
      <img class="proc-bg" src="${F(GAMBAR.proses.banner, "proses")}" alt="Kebun kopi dataran tinggi Gayo" loading="lazy" />
      <div class="proc-overlay"></div>
      <div class="proc-text">
        <p class="small">${t("proc_eyebrow")}</p>
        <h2>${t("proc_title")}</h2>
        <p class="proc-sub">${t("proc_sub")}</p>
        <p>${t("proc_p1")}</p>
        <p>${t("proc_p2")}</p>
      </div>
    </div>
    <div class="proc-body">
      <div class="proc-steps">
        ${[1, 2, 3, 4]
          .map(
            (n) => `
          <article class="proc-step">
            <div class="proc-img"><img src="${F(GAMBAR.proses.langkah[n - 1], "proses")}" alt="${t(`p_step${n}_t`)}" loading="lazy" /></div>
            <span>0${n}</span>
            <h3>${t(`p_step${n}_t`)}</h3>
            <p>${t(`p_step${n}_d`)}</p>
          </article>`,
          )
          .join("")}
      </div>
    </div>
  </section>`;
