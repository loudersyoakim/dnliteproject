// STATISTIK → bar gelap 3 kotak di bawah Tentang. Mau nambah kotak? Tambah stat_4_b & stat_4_s di teks.js,
// terus tambah angka 4 di daftar [1, 2, 3] ini.
Bagian.statistik = () => `
  <section class="stats" aria-label="Keunggulan">
    ${[1, 2, 3].map((n) => `<div><b>${t(`stat_${n}_b`)}</b><span>${t(`stat_${n}_s`)}</span></div>`).join("")}
  </section>`;
