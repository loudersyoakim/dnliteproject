# DN Lite — Premium Gayo Coffee

Website statis (HTML + CSS + JavaScript biasa). Gak butuh server, gak butuh install apa-apa.
**Buka `index.html` langsung di browser** (klik 2x) udah jalan.

> Aturan emas: **90% edit cukup di folder `data/`**. Folder `js/` dan `css/` cuma disentuh kalau mau ubah tampilan / logika.

---

## 1. Isi folder

```
DNLite.co/
├─ index.html          halaman depan
├─ produk.html         halaman detail produk  (dibuka lewat produk.html?id=nama-produk)
├─ keranjang.html      halaman keranjang + form pesan
├─ 404.html · robots.txt · favicon.* · apple-touch-icon.png
│
├─ data/               YANG SERING DIEDIT
│   ├─ config.js       nomor WA, IG, email, P-IRT, link Shopee/Tokopedia
│   ├─ produk.js       daftar produk  (+ TEMPLATE buat nambah produk)
│   ├─ gambar.js       semua gambar NON-produk (hero, tentang, 3 panel, feed IG)
│   └─ teks.js         semua tulisan web, Indonesia & Inggris
│
├─ images/
│   ├─ hero.jpg · tentang.jpg · kabut.jpg · logo-light.png · logo-dark.png
│   ├─ kemasan/        foto kemasan Fresh Wine Coffee
│   └─ produk/         ← taruh foto produk baru di sini
│
├─ css/                tampilan, dipecah per bagian
│   base · nav · hero · tentang · produk · bagian-lain · footer · keranjang · responsive
│
└─ js/                 logika (jarang disentuh)
    core.js            bahasa, keranjang, helper
    layout.js          navbar, footer, tombol ID/EN
    halaman-*.js       isi tiap halaman
    bagian/            potongan halaman depan: hero, tentang, statistik,
                       produk-daftar, mood, proses, feed
```

---

## 2. Edit GAMBAR → `data/gambar.js`

### a. Ganti foto

1. Taruh file foto baru di folder `images/`.
2. Buka `data/gambar.js`, ganti nama file di bagian yang mau diganti.
3. Simpan, refresh browser.

| Mau ganti                      | Cari di `gambar.js`                                    | Ukuran saran                  |
| ------------------------------ | ------------------------------------------------------ | ----------------------------- |
| Foto besar paling atas         | `hero`                                                 | 2400×1350 (16:9), max ±700 KB |
| Foto gunung di "Tentang"       | `tentang`                                              | 1600×900                      |
| 3 foto panel (di bawah produk) | `mood` (ada 3 baris)                                   | 800×1000 (tegak)              |
| 9 kotak feed Instagram         | `feed` (ada 9 baris)                                   | 800×800 (kotak)               |
| Logo navbar / footer           | `logoTerang` (latar gelap), `logoGelap` (latar terang) | PNG transparan                |

**Foto kotak feed** punya 3 tipe: `foto`, `logo`, `teks` — contoh penulisannya ada di komentar atas `feed`.

**Atur bagian foto yang kepotong:** tiap foto mood/feed punya `posisi: "50% 40%"` (kiri-kanan, atas-bawah). Ubah angkanya sampai pas.

### b. Saklar placeholder (foto sementara)

Di paling atas `gambar.js`:

```js
const PAKAI_PLACEHOLDER = {
  hero: false, // false = pakai foto asli
  tentang: false,
  mood: false,
  feed: false,
  produk: false,
};
```

`true` = bagian itu tampil kotak "FOTO SEGERA HADIR" dulu. Berguna kalau foto final belum ada.

### c. Foto PRODUK → ada di `data/produk.js` (lihat bagian 3)

### d. Favicon (ikon di tab browser)

Ganti file `favicon.png`, `favicon.ico`, `apple-touch-icon.png` di root folder pakai logo baru (ukuran kotak, 192×192 / 180×180).

---

## 3. Edit PRODUK → `data/produk.js`

Semua produk (kartu di beranda, halaman detail, keranjang, form pesan) **otomatis** dibuat dari file ini. Gak ada tempat lain yang perlu diedit.

### a. Nambah produk (cara cepat)

1. Buka `data/produk.js`, scroll ke paling bawah, **copy blok TEMPLATE**.
2. Paste di dalam daftar `PRODUK = [ ... ]`, sebelum tanda `];`. **Jangan lupa koma** di belakang `}` produk sebelumnya.
3. Isi. Yang gak ada datanya, hapus barisnya atau biarin kosong.
4. Foto produk taruh di `images/produk/`, tulis path-nya di `gambar`.
5. Simpan, refresh. Selesai — kartu, detail, dan keranjang langsung ikut muncul.

### b. Arti tiap field

| Field                                    | Wajib? | Fungsi                                                                            |
| ---------------------------------------- | ------ | --------------------------------------------------------------------------------- |
| `id`                                     | ✅     | nama unik, huruf kecil, pakai strip (`fresh-wine-coffee`). Dipakai di link detail |
| `kategori`                               | ✅     | `specialty` / `blend` / `greenbeans` (lihat bagian KATEGORI di atas file)         |
| `nama`                                   | ✅     | nama produk                                                                       |
| `berat`                                  | ✅     | contoh `"250 gr"`                                                                 |
| `badge`                                  | –      | label kecil di pojok foto                                                         |
| `gambar`                                 | –      | foto di kartu. Kosong = placeholder                                               |
| `galeri`                                 | –      | daftar foto di halaman detail. Kosong = pakai `gambar`                            |
| `ringkas`                                | –      | 1 kalimat di kartu `{ id: "...", en: "..." }`                                     |
| `deskripsi`                              | –      | paragraf di halaman detail                                                        |
| `komposisi`, `biji`, `giling`, `sangrai` | –      | baris tabel spesifikasi                                                           |
| `flavor`                                 | –      | daftar flavor notes (chip)                                                        |
| `acidity`                                | –      | angka 1–5 → bulatan ●●●●○                                                         |
| `beli`                                   | –      | link marketplace khusus produk ini (lihat bagian 6)                               |

Field yang **kosong otomatis disembunyiin** di halaman detail, jadi aman diisi bertahap.

### b2. Teks dua bahasa

Tulisnya gini: `{ id: "versi Indonesia", en: "English version" }`. Untuk daftar: `{ id: ["Anggur","Karamel"], en: ["Grape","Caramel"] }`.

### c. Contoh produk lengkap

```js
{
  id: "classic-arabica-bold",
  kategori: "specialty",
  nama: "Classic Arabica Bold",
  berat: "250 gr",
  badge: "Bold",
  gambar: "images/produk/classic-bold.jpg",
  ringkas: { id: "Body tebal, rasa cokelat pekat", en: "Full body, rich chocolate notes" },
  deskripsi: { id: "...", en: "..." },
  sangrai: { id: "Medium-Dark", en: "Medium-Dark" },
  flavor: { id: ["Cokelat", "Kacang"], en: ["Chocolate", "Nutty"] },
  acidity: 2,
},
```

### d. Hapus / pindah / urutkan

- **Hapus**: hapus seluruh blok `{ ... },` produknya.
- **Pindah kategori**: ganti nilai `kategori`.
- **Urutan di web**: ikut urutan di file (atas → bawah).

### e. Nambah / ganti nama KATEGORI (tab di beranda)

Di atas `produk.js` ada `KATEGORI`. Tambah 1 baris:

```js
paket: { judul: { id: "Paket Hadiah", en: "Gift Set" }, ket: "Box" },
```

Lalu pakai `kategori: "paket"` di produknya. Tab baru otomatis muncul.

---

## 4. Edit TEKS → `data/teks.js`

Semua tulisan di web ada di sini, **dua bahasa** (blok `id` dan blok `en`). Cari kuncinya, ganti isinya di **kedua** bahasa.

| Bagian web                            | Kunci                                                                |
| ------------------------------------- | -------------------------------------------------------------------- |
| Menu atas                             | `nav_*`                                                              |
| Hero (judul, sub, tombol)             | `hero_*`                                                             |
| Tentang + kalimat "From Sip to Spark" | `story_*`                                                            |
| Bar statistik 3 kotak                 | `stat_1_b` / `stat_1_s`, dst (`b` = tulisan besar, `s` = keterangan) |
| Judul bagian produk, tombol           | `prod_*`, `btn_*`                                                    |
| Label tabel detail produk             | `th_*`                                                               |
| 3 panel foto (caption)                | `mood_1`, `mood_2`, `mood_3`                                         |
| 4 langkah proses                      | `p_step1_t` / `p_step1_d` … `p_step4_*`                              |
| Feed Instagram                        | `feed_*`                                                             |
| Footer                                | `foot_*`                                                             |
| Halaman keranjang & form              | `cart_*`, `chk_*`                                                    |
| Format pesan WhatsApp                 | `wa_*`                                                               |

Tips:

- `<br />` = pindah baris.
- Jangan hapus tanda kutip `"` dan koma `,` di ujung baris.
- Tanda `⏳ SEMENTARA` = teks draft, nunggu materi final dari Nurra.
- Bahasa default web ada di `js/core.js` (cari `let bahasa`). Pilihan pengunjung otomatis diingat browser.

---

## 5. Edit KONTAK & DATA TOKO → `data/config.js`

```js
wa: "6285372777912",          // awalan 62, tanpa 0 / + / spasi
waTampil: "0853-7277-7912",   // yang kelihatan di web
ig: "dnlite.co",              // tanpa @
igLink: "https://www.instagram.com/dnlite.co",
email: "info@dnlite.co",      // ⚠️ MASIH CONTOH, GANTI!
pirt: "P-IRT 8081104010185-30",
produsen: "DN Lite Coffee & Ito Roastery",
mdpl: "1.500",                // dipakai di bar statistik
```

---

## 6. Pemesanan: WhatsApp, Shopee, Tokopedia

### WhatsApp (selalu aktif)

Pengunjung klik **+ Pesan** → masuk keranjang → di halaman keranjang isi nama, metode, **alamat** (khusus kurir), catatan → klik **Order via WhatsApp** → WhatsApp kebuka berisi pesan rapi ke nomor di `config.js`.

- Kolom alamat otomatis hilang kalau pilih "Ambil di Roastery".
- Isi keranjang disimpan di browser pengunjung (hilang kalau data browser dihapus).
- Mau ubah bunyi pesan WhatsApp? Edit kunci `wa_*` di `teks.js`.

### Shopee / Tokopedia (kosong dulu)

Di `data/config.js`:

```js
channel: {
  shopee:    { nama: "Shopee",    link: "" },   // ← isi link toko
  tokopedia: { nama: "Tokopedia", link: "" },
},
```

Isi `link` → tombol **"Beli di Shopee / Tokopedia"** otomatis muncul di halaman detail produk, keranjang, dan footer. Kosongin lagi → tombolnya hilang.

- **Link khusus per produk**: isi `beli: { shopee: "...", tokopedia: "..." }` di produknya (`produk.js`). Kosong = pakai link toko.
- **Channel baru** (Lazada, TikTok Shop): copy 1 baris di `channel`, ganti kuncinya + nama.
- Catatan: marketplace gak bisa nerima isi keranjang, tombolnya cuma buka tokonya.

---

## 7. Edit TAMPILAN

| Mau ubah                                  | Buka                                                                                                           |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Warna** web                             | `css/base.css`, bagian `:root` paling atas (`--ink`, `--gold`, `--paper`, dll). Ganti sekali, kepakai di semua |
| **Font**                                  | `css/base.css` (`--serif`, `--sans`) + link Google Fonts di `<head>` ketiga file `.html`                       |
| Hero (tinggi, overlay gelap, posisi foto) | `css/hero.css` + `css/responsive.css`                                                                          |
| Tentang / bar statistik                   | `css/tentang.css`                                                                                              |
| Kartu produk, tab, halaman detail         | `css/produk.css`                                                                                               |
| 3 panel, proses, feed IG                  | `css/bagian-lain.css`                                                                                          |
| Navbar, tombol ID/EN                      | `css/nav.css`                                                                                                  |
| Footer                                    | `css/footer.css`                                                                                               |
| Halaman keranjang                         | `css/keranjang.css`                                                                                            |
| Ukuran layar HP / tablet                  | `css/responsive.css`                                                                                           |

**Mengubah menu navbar / isi footer** → `js/layout.js`.
**Mengubah urutan / menghapus bagian di beranda** → `js/halaman-index.js` (geser atau hapus barisnya).

---

## 8. Hosting (upload ke internet)

Upload **seluruh isi folder** (jangan lupa folder `images`, `css`, `js`, `data`). `index.html` harus ada di paling luar.

⚠️ **Sebelum online, cek:**

- [ ] Email di `config.js` sudah diganti
- [ ] Link Shopee / Tokopedia diisi (kalau sudah ada)
- [ ] Saklar placeholder di `gambar.js` sesuai kebutuhan
- [ ] Foto produk lain + deskripsi sudah masuk
- [ ] Caption `⏳ SEMENTARA` di `teks.js` sudah diganti materi final
- [ ] Kalau sudah punya domain: di `<head>` ketiga `.html`, ubah `content="images/hero.jpg"` (og:image) jadi alamat lengkap, contoh `https://dnlite.co/images/hero.jpg`, biar preview link muncul di WhatsApp/IG

---

## 9. Kalau ada masalah

| Masalah                            | Kemungkinan penyebab / solusi                                                                                                            |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Perubahan gak kelihatan            | Refresh keras: **Ctrl + F5** (HP: hapus cache)                                                                                           |
| Gambar gak muncul                  | Cek nama file & path. **Di hosting, huruf besar/kecil beda!** (`Hero.jpg` ≠ `hero.jpg`). Pastikan seluruh folder `images` ikut ke-upload |
| Web kosong / putih                 | Ada salah ketik di file `data/*.js` (kurang koma, kurang kutip). Tekan **F12 → Console**, lihat merah-merahnya nunjukin file & baris     |
| Produk baru gak muncul             | Lupa koma di produk sebelumnya, atau `id` sama dengan produk lain                                                                        |
| Detail produk "tidak ditemukan"    | `id` di link beda dengan `id` di `produk.js`                                                                                             |
| Font kelihatan beda                | Font diambil dari Google Fonts, butuh internet. Offline = font cadangan                                                                  |
| Keranjang keisi produk lama        | Data tersimpan di browser. Klik "Kosongkan Keranjang"                                                                                    |
| Tombol Shopee/Tokopedia gak muncul | Normal kalau `link` masih kosong di `config.js`                                                                                          |

---

## 10. Catatan teknis (buat yang penasaran)

- Halaman dirakit lewat JavaScript dari file `data/` + `js/bagian/`. Karena itu nambah produk / ganti teks gak perlu nyentuh HTML.
- Semua JS ditulis biasa (bukan module), jadi bisa dibuka langsung dari folder tanpa server.
- Bahasa & isi keranjang disimpan di `localStorage` browser (`dn_lang`, `dn_cart_v2`).

---

## Update terbaru (revisi Nurra)
- **Detail produk** sekarang cuma teks + tabel (tanpa foto & tanpa baris Kategori). Mau foto galeri muncul lagi? `data/config.js` → `fotoDiDetail: true`.
- **Kartu produk**: label kecil di foto (badge) dihapus. Kalimat ringkas disembunyiin; mau dimunculin lagi → `tampilRingkasDiKartu: true`.
- **Proses (Our Process)**: teks final ID/EN ada di `data/teks.js` (`proc_*`, `p_step1_t` … `p_step4_d`). Foto di `data/gambar.js` → `proses` (1 banner + 4 langkah), file di `images/proses/`. Foto `cadangan-*.jpg` di folder itu belum dipakai.
- **Footer**: "Ito Roastery" dihapus, tagline ganti ke kunci `foot_tag` di `teks.js`.
- **Gambar yang file-nya belum ada** otomatis jadi placeholder (gak ada ikon gambar rusak).
