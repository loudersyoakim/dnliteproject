# DN Lite — Premium Gayo Coffee

Website statis (HTML + CSS + JavaScript biasa). Gak butuh server atau install apa-apa.
**Buka `index.html` langsung di browser (klik 2x), udah jalan.**

> Aturan emas: hampir semua edit cukup di folder **`data/`**. Folder `js/` dan `css/` cuma dibuka kalau mau ubah tampilan atau logika.

---

## 1. CONTEKAN CEPAT — mau ngapain, buka file mana

| Mau…                                               | Buka                  | Cari                                         |
| -------------------------------------------------- | --------------------- | -------------------------------------------- |
| Ganti nomor WA / IG / email / P-IRT                | `data/config.js`      | bagian paling atas                           |
| Isi link Shopee / Tokopedia                        | `data/config.js`      | `channel`                                    |
| **Nambah produk**                                  | `data/produk.js`      | copy **TEMPLATE** di paling bawah            |
| Edit deskripsi / spesifikasi produk                | `data/produk.js`      | produknya                                    |
| Ganti foto produk                                  | `data/produk.js`      | `gambar:` (foto ditaruh di `images/produk/`) |
| Ganti foto hero, Tentang, 3 panel, Proses, feed IG | `data/gambar.js`      | nama bagiannya                               |
| Ganti tulisan apa pun (ID / EN)                    | `data/teks.js`        | kuncinya (lihat tabel bagian 5)              |
| Ganti warna / font                                 | `css/base.css`        | `:root` paling atas                          |
| Ubah urutan bagian di beranda                      | `js/halaman-index.js` | geser barisnya                               |
| Ubah menu atas / isi footer                        | `js/layout.js`        |                                              |

Habis edit: simpan, lalu **Ctrl + F5** di browser.

---

## 2. Isi folder

```
DNLite.co/
├─ index.html          halaman depan
├─ produk.html         halaman detail produk (dibuka lewat produk.html?id=...)
├─ keranjang.html      keranjang + form pesan
├─ 404.html · robots.txt · favicon.* · apple-touch-icon.png
│
├─ data/               ⭐ YANG SERING DIEDIT
│   ├─ config.js       kontak, channel Shopee/Tokopedia, pengaturan tampilan
│   ├─ produk.js       daftar produk (+ TEMPLATE)
│   ├─ gambar.js       gambar non-produk (hero, tentang, panel, proses, feed IG)
│   └─ teks.js         semua tulisan, Indonesia & Inggris
│
├─ images/             foto & logo
│   ├─ hero.jpg · tentang.jpg · logo-light.png · logo-dark.png
│   ├─ produk/         foto produk (satu folder per produk)
│   └─ proses/         foto bagian Our Process
│
├─ css/                tampilan, dipecah per bagian
└─ js/                 logika (core, layout, halaman-*, bagian/)
```

---

## 3. Edit GAMBAR → `data/gambar.js`

Caranya selalu sama: **taruh foto di folder `images/` → tulis nama file-nya di `gambar.js` → simpan.**

| Bagian                                | Di `gambar.js`                                         | Ukuran saran                            |
| ------------------------------------- | ------------------------------------------------------ | --------------------------------------- |
| Foto besar paling atas                | `hero`                                                 | 2400×1350, ±700 KB                      |
| Foto gunung "Tentang"                 | `tentang`                                              | 1600×900                                |
| 3 panel foto (di bawah produk)        | `mood` (3 baris: `panel1/2/3.jpg`)                     | 800×1000 tegak                          |
| Our Process: foto lanskap + 4 langkah | `proses` (`banner` + `langkah`)                        | banner ≥2000 px lebar, langkah 800×1000 |
| 9 kotak feed Instagram                | `feed` (`feed2.jpg` dst)                               | 800×800                                 |
| Logo                                  | `logoTerang` (latar gelap), `logoGelap` (latar terang) | PNG transparan                          |

- **Foto kepotong?** Tiap foto punya `posisi: "50% 40%"` (kiri-kanan, atas-bawah). Ubah angkanya sampai pas.
- **Kotak feed IG** ada 3 tipe: `foto`, `logo`, `teks`. Contoh penulisannya ada di komentar atas `feed`.
- **Foto belum ada / salah nama?** Otomatis tampil placeholder, jadi web gak akan menampilkan ikon gambar pecah.
- **Foto produk** ada di `data/produk.js`, bukan di sini (lihat bagian 4).
- **Favicon**: ganti `favicon.png`, `favicon.ico`, `apple-touch-icon.png` di folder paling luar.

### Saklar placeholder

Di paling atas `gambar.js`:

```js
const PAKAI_PLACEHOLDER = {
  hero: false,
  tentang: false,
  mood: false,
  feed: false,
  produk: false,
  proses: false,
};
```

`true` = bagian itu tampil kotak "FOTO SEGERA HADIR" dulu. Berguna kalau foto final belum ada.

---

## 4. Edit PRODUK → `data/produk.js`

Kartu di beranda, halaman detail, dan keranjang **semuanya otomatis** dibuat dari file ini.

### Nambah produk (5 langkah)

1. Buka `data/produk.js`, scroll ke paling bawah, **copy blok TEMPLATE**.
2. Paste di dalam daftar `PRODUK = [ ... ]`, sebelum tanda `];`.
3. **Pastikan ada koma `,`** di belakang `}` produk sebelumnya.
4. Isi datanya. Yang kosong, hapus barisnya atau biarin, aman.
5. Foto produk taruh di `images/produk/`, tulis path-nya di `gambar`. Simpan, refresh. Selesai.

### Arti tiap field

| Field                                    | Wajib? | Fungsi                                                        |
| ---------------------------------------- | ------ | ------------------------------------------------------------- |
| `id`                                     | ✅     | nama unik, huruf kecil, pakai strip. Dipakai di link detail   |
| `kategori`                               | ✅     | kelompok / tab filter (lihat `KATEGORI` di atas file)         |
| `nama`, `berat`                          | ✅     | nama produk, contoh `"250 gr"`                                |
| `gambar`                                 | –      | foto di kartu. Kosong = placeholder                           |
| `deskripsi`                              | –      | paragraf di halaman detail                                    |
| `komposisi`, `biji`, `giling`, `sangrai` | –      | baris tabel spesifikasi                                       |
| `flavor`                                 | –      | daftar flavor notes (muncul sebagai chip)                     |
| `acidity`                                | –      | angka 1–5, tampil ●●●●○                                       |
| `ringkas`                                | –      | 1 kalimat. Dipakai di halaman detail kalau `deskripsi` kosong |
| `beli`                                   | –      | link marketplace khusus produk ini (lihat bagian 7)           |
| `badge`, `galeri`                        | –      | **sekarang gak ditampilkan** (lihat catatan di bawah)         |

Field yang kosong **otomatis disembunyiin** di halaman detail, jadi aman diisi bertahap.

**Teks dua bahasa:** `{ id: "versi Indonesia", en: "English version" }`. Untuk daftar: `{ id: ["Anggur","Karamel"], en: ["Grape","Caramel"] }`.

### Contoh produk

```js
{
  id: "classic-arabica-bold",
  kategori: "specialty",
  nama: "Classic Arabica Bold",
  berat: "250 gr",
  gambar: "images/produk/classic-bold.jpg",
  deskripsi: { id: "Body tebal, rasa cokelat pekat.", en: "Full body, rich chocolate notes." },
  sangrai: { id: "Medium-Dark", en: "Medium-Dark" },
  flavor: { id: ["Cokelat", "Kacang"], en: ["Chocolate", "Nutty"] },
  acidity: 2,
},
```

### Hapus / pindah / urutkan

- **Hapus**: hapus seluruh blok `{ ... },` produknya.
- **Pindah kelompok**: ganti nilai `kategori`.
- **Urutan di web**: ikut urutan di file (atas → bawah).

### Tab filter di beranda (KATEGORI)

Tab di beranda otomatis dari `KATEGORI` di atas `produk.js`, dan angka di tab = jumlah produk di kelompok itu. Mau tab baru? Tambah 1 baris:

```js
paket: { judul: { id: "Paket Hadiah", en: "Gift Set" }, ket: "Box" },
```

lalu pakai `kategori: "paket"` di produknya. Biarkan `ket` tetap ada (kosong juga boleh).

### Mau munculin lagi foto galeri / ringkasan di kartu?

Di `data/config.js` ada dua saklar:

```js
fotoDiDetail: false,         // true = galeri foto muncul di halaman detail (pakai field galeri)
tampilRingkasDiKartu: false, // true = kalimat ringkas muncul di kartu
```

---

## 5. Edit TEKS → `data/teks.js`

Semua tulisan web ada di sini, dalam **dua blok bahasa** (`id` dan `en`). Cari kuncinya, ganti isinya **di kedua bahasa**.

| Bagian web                                 | Kunci                                                             |
| ------------------------------------------ | ----------------------------------------------------------------- |
| Menu atas                                  | `nav_*`                                                           |
| Hero                                       | `hero_*`                                                          |
| Tentang + "From Sip to Spark"              | `story_*`                                                         |
| Bar statistik (3 kotak)                    | `stat_1_b` / `stat_1_s` … (`b` = tulisan besar, `s` = keterangan) |
| Judul & tombol produk                      | `prod_*`, `btn_*`                                                 |
| Label tabel detail produk                  | `th_*`                                                            |
| 3 panel foto (caption)                     | `mood_1`, `mood_2`, `mood_3`                                      |
| Our Process (judul, 2 paragraf, 4 langkah) | `proc_*`, `p_step1_t` / `p_step1_d` … `p_step4_*`                 |
| Feed Instagram                             | `feed_*`                                                          |
| Footer (tagline, dll)                      | `foot_*` (tagline = `foot_tag`)                                   |
| Keranjang & form pesan                     | `cart_*`, `chk_*`                                                 |
| Format pesan WhatsApp                      | `wa_*`                                                            |

Tips:

- `<br />` = pindah baris.
- Jangan hapus tanda kutip `"` dan koma `,` di ujung baris.
- Pilihan bahasa pengunjung (ID/EN) diingat browser. Bahasa awal diatur di `js/core.js` (`let bahasa`).

---

## 6. Edit KONTAK & DATA TOKO → `data/config.js`

```js
wa: "6285372777912",            // awalan 62, tanpa 0 / + / spasi
waTampil: "0853-7277-7912",     // yang kelihatan di web
email: "dnlitecoffee@gmail.com",
ig: "dnlite.co",                // tanpa @
igLink: "https://www.instagram.com/dnlite.co",
pirt: "P-IRT 8081104010185-30", // tampil di footer paling bawah
produsen: "DN Lite Coffee",
mdpl: "1.500",                  // dipakai di bar statistik
```

---

## 7. Pemesanan: WhatsApp, Shopee, Tokopedia

**WhatsApp (selalu aktif):** pengunjung klik **+ Pesan** → masuk keranjang → di halaman keranjang isi nama, metode, **alamat** (khusus kurir), catatan → **Order via WhatsApp** → WhatsApp terbuka berisi pesan rapi ke nomor di `config.js`.

- Kolom alamat hilang otomatis kalau pilih "Ambil di Roastery".
- Isi keranjang disimpan di browser pengunjung.
- Mau ubah bunyi pesan? Edit kunci `wa_*` di `teks.js`.

**Shopee / Tokopedia (kosong dulu).** Di `data/config.js`:

```js
channel: {
  shopee:    { nama: "Shopee",    link: "" },   // ← isi link toko
  tokopedia: { nama: "Tokopedia", link: "" },
},
```

Isi `link` → tombol **"Beli di Shopee / Tokopedia"** otomatis muncul di halaman detail produk, keranjang, dan footer. Kosongin lagi → tombolnya hilang.

- **Link per produk:** isi `beli: { shopee: "...", tokopedia: "..." }` di produknya. Kosong = pakai link toko.
- **Channel baru** (Lazada, TikTok Shop): copy 1 baris di `channel`, ganti kunci dan namanya.
- Marketplace gak bisa nerima isi keranjang, jadi tombolnya cuma buka tokonya.

---

## 8. Edit TAMPILAN

| Mau ubah                          | Buka                                                                                               |
| --------------------------------- | -------------------------------------------------------------------------------------------------- |
| **Warna**                         | `css/base.css`, bagian `:root` (`--ink`, `--gold`, `--paper`, dll). Ganti sekali, kepakai di semua |
| **Font**                          | `css/base.css` (`--serif`, `--sans`) + link Google Fonts di `<head>` ketiga file `.html`           |
| Hero                              | `css/hero.css` + `css/responsive.css`                                                              |
| Tentang / bar statistik           | `css/tentang.css`                                                                                  |
| Kartu produk, tab, halaman detail | `css/produk.css`                                                                                   |
| 3 panel, Our Process, feed IG     | `css/bagian-lain.css`                                                                              |
| Navbar, tombol ID/EN              | `css/nav.css`                                                                                      |
| Footer                            | `css/footer.css`                                                                                   |
| Keranjang                         | `css/keranjang.css`                                                                                |
| Ukuran layar HP / tablet          | `css/responsive.css`                                                                               |

Tinggi dan gelapnya foto di Our Process diatur di `css/bagian-lain.css`: `.proc-overlay` (gelapnya) dan `.proc-text` (padding, makin kecil makin pendek).

---

## 9. Hosting (upload ke internet)

Upload **seluruh isi folder** (termasuk `images`, `css`, `js`, `data`). `index.html` harus ada di paling luar.

- **GitHub Pages**: upload ke repo → Settings → Pages → branch `main`.
- **Hosting biasa (cPanel)**: upload ke `public_html`.

**Cek sebelum online:**

- [ ] Link Shopee / Tokopedia diisi (kalau sudah ada)
- [ ] Foto panel & feed (`panel1-3.jpg`, `feed4.jpg`, `feed6.jpg`) sudah ditaruh di `images/`
- [ ] Foto + deskripsi produk lain sudah masuk
- [ ] Caption 3 panel foto (`mood_*`) dan teks hero sudah final
- [ ] Kalau sudah punya domain: di `<head>` ketiga `.html`, ubah `content="images/hero.jpg"` (og:image) jadi alamat lengkap, contoh `https://dnlite.co/images/hero.jpg`, biar preview link muncul di WhatsApp/IG

---

## 10. Kalau ada masalah

| Masalah                               | Penyebab / solusi                                                                                                                  |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Perubahan gak kelihatan               | Refresh keras **Ctrl + F5** (HP: hapus cache)                                                                                      |
| Gambar gak muncul                     | Cek nama file & path. **Di hosting, huruf besar/kecil beda** (`Hero.jpg` ≠ `hero.jpg`). Pastikan seluruh folder `images` ke-upload |
| Gambar jadi kotak "FOTO SEGERA HADIR" | File-nya belum ada / salah nama di `gambar.js` atau `produk.js`                                                                    |
| Web kosong / putih                    | Ada salah ketik di `data/*.js` (kurang koma / kutip). Tekan **F12 → Console**, lihat yang merah: ada nama file & baris             |
| Produk baru gak muncul                | Lupa koma di produk sebelumnya, atau `id` sama dengan produk lain                                                                  |
| Detail produk "tidak ditemukan"       | `id` di link beda dengan `id` di `produk.js`                                                                                       |
| Font kelihatan beda                   | Font dari Google Fonts, butuh internet. Offline = font cadangan                                                                    |
| Keranjang keisi produk lama           | Tersimpan di browser. Klik "Kosongkan Keranjang"                                                                                   |
| Tombol Shopee/Tokopedia gak muncul    | Normal kalau `link` masih kosong di `config.js`                                                                                    |

---

## 11. Catatan teknis

- Halaman dirakit lewat JavaScript dari file `data/` dan `js/bagian/`, jadi nambah produk atau ganti teks gak perlu nyentuh HTML.
- JS ditulis biasa (bukan module), jadi bisa dibuka langsung dari folder tanpa server.
- Bahasa dan isi keranjang disimpan di `localStorage` browser (`dn_lang`, `dn_cart_v2`).
