// ============================================================
//  CORE.JS  →  fungsi-fungsi dasar (bahasa, keranjang, helper)
//  Biasanya gak perlu diutak-atik. Yang sering diedit ada di folder data/
// ============================================================
const $ = (id) => document.getElementById(id);
const Bagian = {}; // tempat nampung semua bagian halaman (js/bagian/*.js)
let Halaman = {}; // diisi sama file halaman-*.js

// ---------- Bahasa ----------
let bahasa = localStorage.getItem("dn_lang") || "id";

// t("kunci") → ambil teks dari teks.js sesuai bahasa. {mdpl} & {wa} otomatis keisi
function t(kunci) {
  const s = (TEKS[bahasa] && TEKS[bahasa][kunci]) ?? TEKS.id[kunci] ?? kunci;
  return s.replace("{mdpl}", CONFIG.mdpl).replace("{wa}", CONFIG.waTampil);
}
// L({id:"..",en:".."}) → ambil versi bahasa yang aktif. Kalau teks biasa, dikembalikan apa adanya
function L(v) {
  if (v == null) return "";
  if (typeof v === "object" && !Array.isArray(v) && ("id" in v || "en" in v))
    return v[bahasa] ?? v.id ?? "";
  return v;
}

// ---------- Produk ----------
const produkById = (id) => PRODUK.find((p) => p.id === id);
// F(path, slot) → kalau saklar bagian itu nyala (gambar.js) atau path kosong, otomatis pakai placeholder
const F = (src, slot) =>
  PAKAI_PLACEHOLDER[slot] || !src ? PLACEHOLDER[slot] : src;
const fotoProduk = (p) => F(p.gambar, "produk");
// gambar rusak / belum ada → otomatis ganti placeholder
const imgProduk = (src, alt = "") =>
  `<img src="${src || PLACEHOLDER.produk}" alt="${alt}" onerror="this.onerror=null;this.src='${PLACEHOLDER.produk}'" />`;

// ---------- Channel pemesanan (Shopee, Tokopedia, dst — diatur di config.js) ----------
// Balikin daftar channel yang link-nya udah diisi. Kalau p (produk) dikasih, link khusus
// produk (p.beli) dipakai duluan, kalau kosong baru pakai link toko.
function channelAktif(p) {
  return Object.entries(CONFIG.channel)
    .map(([k, c]) => ({
      kunci: k,
      nama: c.nama,
      link: (p && p.beli && p.beli[k]) || c.link,
    }))
    .filter((c) => c.link);
}
// Tombol-tombol channel (kosong kalau belum ada link satupun)
function tombolChannel(p, kelas = "btn btn-dark") {
  const list = channelAktif(p);
  if (!list.length) return "";
  return `<div class="buy-channel"><p class="small">${t("beli_via")}</p><div>${list
    .map(
      (c) =>
        `<a class="${kelas}" href="${c.link}" target="_blank" rel="noopener">${t("beli_di").replace("{nama}", c.nama)}</a>`,
    )
    .join("")}</div></div>`;
}

// ---------- Keranjang (disimpan di browser) ----------
const Keranjang = {
  data: (() => {
    try {
      return JSON.parse(localStorage.getItem("dn_cart_v2") || "{}");
    } catch (e) {
      return {};
    }
  })(),
  simpan() {
    localStorage.setItem("dn_cart_v2", JSON.stringify(this.data));
  },
  ubah(id, delta) {
    const n = (this.data[id] || 0) + delta;
    if (n <= 0) delete this.data[id];
    else this.data[id] = n;
    this.simpan();
    segarkanKeranjang();
  },
  hapus(id) {
    delete this.data[id];
    this.simpan();
    segarkanKeranjang();
  },
  kosongkan() {
    this.data = {};
    this.simpan();
    segarkanKeranjang();
  },
  // daftar item valid → [{p: produk, q: jumlah}]
  item() {
    return Object.entries(this.data)
      .filter(([id]) => produkById(id))
      .map(([id, q]) => ({ p: produkById(id), q }));
  },
  total() {
    return this.item().reduce((s, x) => s + x.q, 0);
  },
  teks() {
    return this.item()
      .map((x) => `${x.q}× ${x.p.nama} (${x.p.berat})`)
      .join(", ");
  },
};

// Update semua yang nampilin isi keranjang (badge, footer, halaman keranjang)
function segarkanKeranjang() {
  const total = Keranjang.total();
  if ($("cartCount")) $("cartCount").textContent = total;
  if ($("orderNote"))
    $("orderNote").textContent = total ? Keranjang.teks() : t("order_empty");
  if ($("wa")) {
    const pesan = total
      ? t("wa_footer_order") + Keranjang.teks()
      : t("wa_footer_ask");
    $("wa").href =
      `https://wa.me/${CONFIG.wa}?text=${encodeURIComponent(pesan)}`;
  }
  if (Halaman.segarkanKeranjang) Halaman.segarkanKeranjang();
}

// Gambar rusak / file belum ada → otomatis diganti placeholder (gak bakal ada ikon gambar pecah)
document.addEventListener("error", (e) => {
  const img = e.target;
  if (!img || img.tagName !== "IMG" || img.dataset.fb) return;
  img.dataset.fb = "1";
  const slot = img.closest(".moods") ? "mood" : img.closest(".feed-grid") ? "feed" : img.closest(".story-img") ? "tentang"
    : img.closest(".hero") ? "hero" : img.closest(".process") ? "proses" : "produk";
  img.src = PLACEHOLDER[slot];
}, true);
