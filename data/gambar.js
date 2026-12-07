// ============================================================
//  GAMBAR.JS  →  semua gambar NON-produk ada di sini
//  Mau ganti gambar? Taruh file barunya di folder images/,
//  terus ganti nama file di sini. Beres. (Gambar produk ada di produk.js)
// ============================================================
// ⏳ SAKLAR PLACEHOLDER (per bagian)
//  true  = bagian itu tampil placeholder dulu (nunggu foto terbaik dari Nurra)
//  false = bagian itu pakai foto asli yang path-nya ada di bawah
//  Foto final udah masuk? Tinggal ganti path-nya terus set false.
const PAKAI_PLACEHOLDER = {
  hero: false,
  tentang: false,
  mood: false,
  feed: false,
  produk: false,
  proses: false,
};

// Placeholder dibikin langsung di sini (gak butuh file), jadi gak bakal "gambar rusak"
const _ph = (w, h, c1, c2, fg) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/><text x="${w / 2}" y="${h / 2}" text-anchor="middle" font-family="Georgia,serif" font-size="${Math.min(w, h) / 5}" fill="${fg}" opacity=".35">DN</text><text x="${w / 2}" y="${h / 2 + Math.min(w, h) / 7}" text-anchor="middle" font-family="Arial,sans-serif" font-size="${Math.min(w, h) / 38}" letter-spacing="4" fill="${fg}" opacity=".55">FOTO SEGERA HADIR</text></svg>`,
  );
const PLACEHOLDER = {
  hero: _ph(1600, 900, "#2b241d", "#171310", "#e6dccb"),
  tentang: _ph(1600, 900, "#e9e1d3", "#d6ccba", "#5b5146"),
  mood: _ph(800, 1000, "#d9cfbd", "#c7bba6", "#4f463c"),
  feed: _ph(800, 800, "#e4dccd", "#d3c8b4", "#4f463c"),
  produk: _ph(800, 1000, "#e4dccd", "#d3c8b4", "#4f463c"),
  proses: _ph(1280, 577, "#e9e1d3", "#d6ccba", "#5b5146"),
};

const GAMBAR = {
  logoTerang: "images/logo-light.png", // logo buat latar gelap (navbar, footer)
  logoGelap: "images/logo-dark.png", // logo buat latar terang

  hero: "images/hero.jpg", // foto besar paling atas (box kemasan asli udah ditempel)
  tentang: "images/tentang.jpg", // foto gunung di bagian Tentang

  // 3 panel foto di bawah produk. Caption-nya ada di teks.js (mood_1, mood_2, mood_3)
  mood: [
    { src: "images/panel1.jpg", posisi: "50% 50%" },
    { src: "images/panel2.jpg", posisi: "50% 50%" },
    { src: "images/panel3.jpg", posisi: "50% 42%" },
  ],

  // Bagian Proses (Our Process): 1 foto lanskap + 4 foto langkah (urut 01 → 04)
  proses: {
    banner: "images/proses/lanskap.jpg",
    langkah: [
      "images/proses/1-dipilih.jpg",
      "images/proses/2-diolah-warm.jpg",
      "images/proses/3-disangrai-warm.jpg",
      "images/proses/4-dinikmati-warm.jpg",
    ],
  },

  // Kotak-kotak feed Instagram (9 kotak). Urutannya dari kiri-atas ke kanan-bawah.
  //  tipe "foto"  → { tipe:"foto",  src:"...", posisi:"50% 50%" }
  //  tipe "logo"  → { tipe:"logo",  gelap:true/false }  (gelap:true = latar gelap)
  //  tipe "teks"  → { tipe:"teks",  kunci:"feed_t1", gelap:true/false }  (isi teks di teks.js)
  feed: [
    { tipe: "teks", kunci: "feed_t0", gelap: true, logo: true },
    { tipe: "foto", src: "images/feed2.jpg" },
    { tipe: "foto", src: "images/feed3.jpg" },
    { tipe: "foto", src: "images/feed4.jpg" },
    { tipe: "logo", gelap: false },
    { tipe: "foto", src: "images/feed6.jpg", posisi: "50% 35%" },
    { tipe: "teks", kunci: "feed_t1", gelap: true },
    { tipe: "foto", src: "images/feed8.jpg" },
    { tipe: "teks", kunci: "feed_t2", gelap: false },
  ],
};
