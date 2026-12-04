// ============================================================
//  PRODUK.JS  →  daftar semua produk
//
//  CARA NAMBAH PRODUK:
//   1. Copy TEMPLATE di paling bawah file ini
//   2. Paste di dalam daftar PRODUK (sebelum tanda ];), kasih koma di belakangnya
//   3. Isi aja. Yang gak ada datanya? Hapus barisnya / biarin kosong, aman kok.
//   4. Foto produk taruh di images/produk/ terus tulis path-nya di "gambar"
//   Kartu di halaman depan, halaman detail & keranjang otomatis ikut muncul.
//
//  Teks dua bahasa ditulis gini: { id: "versi Indonesia", en: "English version" }
// ============================================================

// Kelompok produk. Mau nambah kelompok baru? Tambah satu baris di sini,
// terus isi "kategori" produknya sama kuncinya (specialty / blend / greenbeans / dst)
const KATEGORI = {
  specialty: { judul: { id: "Specialty", en: "Specialty" }, ket: "250 gr" },
  blend: { judul: { id: "Blend", en: "Blend" }, ket: "1 kg" },
  greenbeans: {
    judul: { id: "GB (Greenbeans)", en: "GB (Greenbeans)" },
    ket: "1 kg",
  },
};

const PRODUK = [
  // ---------- SPECIALTY / 250 gr ----------
  {
    id: "fresh-wine-coffee", // unik, huruf kecil, pakai strip. Dipakai di link detail
    kategori: "specialty",
    nama: "Fresh Wine Coffee",
    berat: "250 gr",
    badge: "Specialty", // label kecil di pojok foto
    gambar: "images/produk/fresh-wine-coffee/0.jpg", // foto di kartu
    galeri: [
      // foto-foto di halaman detail (boleh kosongin, nanti pakai "gambar")
      "images/produk/fresh-wine-coffee/1.jpg",
      "images/produk/fresh-wine-coffee/2.jpg",
      "images/produk/fresh-wine-coffee/3.jpg",
      "images/produk/fresh-wine-coffee/4.jpg",
    ],
    ringkas: {
      // 1 kalimat pendek di kartu
      id: "Fermentasi wine · Medium roast · Notes anggur & buah beri merah",
      en: "Wine process · Medium roast · Grape & red berry notes",
    },
    deskripsi: {
      id: "Kopi Arabika Gayo yang ekspresif dengan aroma anggur dan buah beri merah yang segar, dilengkapi karakter winey yang khas. Karamel manis, buah kering yang lembut, dan nuansa floral menciptakan secangkir kopi yang kompleks dan berkesan.",
      en: "An Expressive Gayo Arabica with vibrant grape and red berry notes, complemented by a distinctive winey character. Sweet caramel, delicate dried fruits, and floral nuances create a complex and memorable cup.",
    },
    komposisi: {
      id: "100% Arabika Specialty Coffee",
      en: "100% Arabica Specialty Coffee",
    },
    biji: {
      id: "Single Origin, Wine process (kopi fermentasi)",
      en: "Single Origin, Wine process (fermented coffee)",
    },
    giling: {
      id: "Medium (Tersedia Whole Bean)",
      en: "Medium (Whole Bean available)",
    },
    sangrai: { id: "Medium", en: "Medium" },
    flavor: {
      id: [
        "Anggur",
        "Buah beri merah",
        "Winey",
        "Karamel",
        "Buah kering",
        "Floral",
      ],
      en: [
        "Grape",
        "Red berries",
        "Winey",
        "Caramel",
        "Dried fruits",
        "Floral",
      ],
    },
    acidity: 4, // 1 sampai 5 (jumlah bulatan terisi)
  },
  {
    id: "classic-arabica-bold",
    kategori: "specialty",
    nama: "Classic Arabica Bold",
    berat: "250 gr",
    badge: "Bold",
    gambar: "", // ← isi nanti, contoh: "images/produk/classic-bold.jpg"
    ringkas: { id: "", en: "" }, // ← deskripsi dari kamu nanti
  },
  {
    id: "classic-arabica-lite",
    kategori: "specialty",
    nama: "Classic Arabica Lite",
    berat: "250 gr",
    badge: "Lite",
    gambar: "",
    ringkas: { id: "", en: "" },
  },

  // ---------- BLEND / 1 kg ----------
  {
    id: "blend-70-30",
    kategori: "blend",
    nama: "70% Arabica 30% Robusta",
    berat: "1 kg",
    badge: "Blend",
    gambar: "",
    ringkas: { id: "", en: "" },
  },
  {
    id: "blend-50-50",
    kategori: "blend",
    nama: "50% Arabica 50% Robusta",
    berat: "1 kg",
    badge: "Blend",
    gambar: "",
    ringkas: { id: "", en: "" },
  },
  {
    id: "robusta-100",
    kategori: "blend",
    nama: "Robusta 100%",
    berat: "1 kg",
    badge: "Robusta",
    gambar: "",
    ringkas: { id: "", en: "" },
  },

  // ---------- GREENBEANS / 1 kg ----------
  {
    id: "gb-wine-coffee",
    kategori: "greenbeans",
    nama: "Greenbeans Wine Coffee",
    berat: "1 kg",
    badge: "Green Beans",
    gambar: "",
    ringkas: { id: "", en: "" },
  },
  {
    id: "gb-arabica-classic",
    kategori: "greenbeans",
    nama: "Greenbeans Arabica Classic",
    berat: "1 kg",
    badge: "Green Beans",
    gambar: "",
    ringkas: { id: "", en: "" },
  },
];

/* ============================================================
   TEMPLATE  (copy dari sini ↓ , paste ke dalam daftar PRODUK di atas)
   Semua yang bertanda (opsional) boleh dihapus.

  {
    id: "nama-unik-pakai-strip",
    kategori: "specialty",            // specialty / blend / greenbeans (lihat KATEGORI)
    nama: "Nama Produk",
    berat: "250 gr",
    badge: "Specialty",               // label kecil di foto
    gambar: "images/produk/foto-produk.jpg",
    galeri: ["images/produk/foto-1.jpg", "images/produk/foto-2.jpg"],   // (opsional)
    ringkas:   { id: "Satu kalimat pendek", en: "One short sentence" },
    deskripsi: { id: "Deskripsi panjang di halaman detail", en: "Long description" },  // (opsional)
    komposisi: { id: "...", en: "..." },     // (opsional)
    biji:      { id: "...", en: "..." },     // (opsional)
    giling:    { id: "...", en: "..." },     // (opsional)
    sangrai:   { id: "...", en: "..." },     // (opsional)
    flavor: { id: ["Karamel", "Floral"], en: ["Caramel", "Floral"] },   // (opsional)
    acidity: 3,                              // (opsional) 1-5
  },
   ============================================================ */
