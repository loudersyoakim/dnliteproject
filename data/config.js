// ============================================================
//  CONFIG.JS  →  data-data dasar toko
//  Ganti-ganti di sini aja, gak perlu buka file lain.
// ============================================================
const CONFIG = {
  merek: "DN Lite",

  // Nomor WhatsApp: pakai awalan 62, tanpa 0 / + / spasi
  wa: "6285372777912",
  waTampil: "0853-7277-7912", // ini yang kelihatan di web

  // Email (tampil di footer / kontak). ← GANTI sama email asli ya, ini masih contoh
  email: "dnlitecoffee@gmail.com",

  // Instagram (tanpa @)
  ig: "dnlite.co",
  igLink: "https://www.instagram.com/dnlite.co",

  // Nomor izin, tampil di footer paling bawah
  pirt: "P-IRT 8081104010185-30",
  produsen: "DN Lite Coffee",

  // ============================================================
  //  CHANNEL PEMESANAN (selain WhatsApp)
  //  Link toko dikosongin dulu. Pas udah ada, ISI link-nya aja →
  //  tombol "Beli di Shopee / Tokopedia" otomatis muncul di halaman detail
  //  produk, keranjang, dan footer. Dikosongin lagi = tombolnya hilang.
  //  Mau channel lain (Lazada, TikTok Shop)? Copy 1 baris di bawah, ganti nama.
  //  Link khusus per produk diisi di data/produk.js (field "beli").
  // ============================================================
  channel: {
    shopee: { nama: "Shopee", link: "" }, // contoh: "https://shopee.co.id/dnlite.co"
    tokopedia: { nama: "Tokopedia", link: "" }, // contoh: "https://www.tokopedia.com/dnlite"
  },

  // Ketinggian kebun, dipakai di bar statistik (bagian Tentang)
  mdpl: "1.500",

  // ---- Tampilan (true = muncul, false = disembunyiin) ----
  fotoDiDetail: false, // galeri foto di halaman detail produk
  tampilRingkasDiKartu: false, // kalimat ringkas di kartu produk
};
