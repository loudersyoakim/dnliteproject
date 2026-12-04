// PROSES → 4 langkah. Teksnya di teks.js (p_step1_t / p_step1_d dst)
Bagian.proses = () => `
  <section class="process" id="proses">
    <p class="small">${t("proc_eyebrow")}</p>
    <h2>${t("proc_title")}</h2>
    <ol>
      ${[1, 2, 3, 4].map((n) => `
        <li><span>0${n}</span><h3>${t(`p_step${n}_t`)}</h3><p>${t(`p_step${n}_d`)}</p></li>`).join("")}
    </ol>
  </section>`;
