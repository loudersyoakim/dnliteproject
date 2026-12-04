// ============================================================
//  TEKS.JS  →  SEMUA tulisan di web (Indonesia & Inggris)
//  Mau ganti kalimat? Cari kuncinya, ganti isinya di dua bahasa. Selesai.
//  Tanda <br /> = pindah baris. Jangan hapus koma / tanda kutip di ujungnya ya.
// ============================================================
const TEKS = {
  id: {
    // ----- Menu atas -----
    nav_home: "Beranda",
    nav_about: "Tentang",
    nav_products: "Produk",
    nav_process: "Proses",
    nav_contact: "Kontak",

    // ----- Hero (bagian paling atas) -----
    hero_eyebrow: "",
    hero_title: "Gayo Specialty<br />Premium Coffee",
    hero_sub:
      "100% Arabica Specialty Single Origin Gayo Coffee<br />Best quality of Gayo Coffee",
    hero_cta: "Belanja Sekarang",

    // ----- Tentang -----
    story_eyebrow: "Tentang Kami",
    story_title: "Dari Dataran Tinggi Gayo<br />ke Cangkir Anda",
    story_desc:
      "Kami menghadirkan kopi Gayo Arabika pilihan dari dataran tinggi Aceh untuk para penikmat kopi maupun pelaku industri roastery yang menghargai kualitas, keaslian, dan karakter rasa di setiap seduhan.",
    story_quote: "From Sip to Spark — Face Your Mind with a Cup of Coffee",
    story_cta: "Lihat Proses Kami",

    // ----- Bar statistik (3 kotak). b = tulisan besar, s = keterangan -----
    stat_1_b: "100%",
    stat_1_s: "Arabika Specialty Gayo",
    stat_2_b: "{mdpl} mdpl",
    stat_2_s: "Single Origin Dataran Tinggi Aceh",
    stat_3_b: "Fresh",
    stat_3_s: "Roast & Sortasi Ketat",

    // ----- Produk -----
    prod_eyebrow: "Koleksi Kopi Gayo",
    prod_title: "Varian Produk Kami",
    filter_all: "Semua",
    beli_via: "Atau beli lewat",
    beli_di: "Beli di {nama}",
    btn_detail: "Lihat Detail Produk",
    btn_add: "+ Pesan",
    btn_added: "Ditambahkan ✓",
    btn_add_long: "Tambah ke Pesanan",
    desc_soon: "Deskripsi segera hadir.",
    detail_eyebrow: "Detail Produk",
    detail_back: "← Kembali ke Produk",
    detail_soon: "Detail lengkap produk ini segera hadir.",
    detail_notfound: "Produk tidak ditemukan.",
    th_cat: "Kategori",
    th_ing: "Komposisi",
    th_bean: "Biji Kopi",
    th_grind: "Ukuran Giling",
    th_roast: "Level Sangrai",
    th_flavor: "Flavor Notes",
    th_acid: "Tingkat Keasaman",
    th_weight: "Berat Bersih",
    acid_of: "dari 5",

    // ----- 3 panel foto (caption) -----
    // ⏳ SEMENTARA: caption ini draft, nunggu materi final dari Nurra
    mood_1: "Good Coffee<br />Better Days",
    mood_2: "100% Gayo<br />Specialty Coffee",
    mood_3: "Berakar di<br />Dataran Tinggi Gayo",

    // ----- Proses (4 langkah) -----
    // ✅ Teks Proses sudah final dari Nurra
    proc_eyebrow: "Proses Kami",
    proc_title: "Dibuat dengan Cermat,<br />Berakar di Gayo",
    proc_sub: "Setiap cangkir terbaik berawal dari kopi yang luar biasa.",
    proc_p1: "Di DN Lite Coffee, kami percaya kopi yang hebat dibentuk oleh setiap langkah perjalanannya. Tumbuh di dataran tinggi Gayo, kopi Arabika kami dipilih dengan cermat dan diolah dengan penuh pertimbangan untuk menjaga karakter khas, kualitas alami, dan profil rasanya yang unik.",
    proc_p2: "Mulai dari buah kopi pilihan hingga pascapanen dan penyangraian yang presisi, setiap tahap dikerjakan dengan penuh ketelitian. Kami menjelajahi berbagai metode pengolahan dan profil sangrai untuk menggali yang terbaik dari setiap biji, menghadirkan pengalaman kopi yang khas dan mencerminkan karakter Gayo.",
    p_step1_t: "Dipilih dengan Cermat",
    p_step1_d:
      "Kami memulai dari biji Arabika Gayo pilihan yang bersumber dari dataran tinggi Aceh, tempat kondisi tumbuh yang unik membentuk karakter khasnya.",
    p_step2_t: "Diolah dengan Pertimbangan",
    p_step2_d:
      "Setiap batch melalui proses pascapanen yang dipertimbangkan dengan matang, mulai dari semi-washed tradisional, fully washed, hingga metode fermentasi pilihan, untuk mengembangkan karakter rasa masing-masing.",
    p_step3_t: "Disangrai dengan Cermat",
    p_step3_d:
      "Kopi kami disangrai dengan profil sangrai yang dikembangkan secara cermat, dari light-medium hingga medium-dark, untuk memunculkan manis alami, aroma, body, dan nuansa khas tiap kopi.",
    p_step4_t: "Dibuat untuk Dinikmati",
    p_step4_d:
      "Setiap cangkir adalah wujud apresiasi kami pada kopi Gayo. Entah Anda menyukai nuansa buah yang cerah, cokelat yang kaya, atau karakter wine yang kompleks, kami ingin menghadirkan pengalaman kopi yang berkesan di setiap seduhan.",

    // ----- Instagram -----
    feed_desc:
      "Kisah kebun dataran tinggi Gayo, ritual seduh harian, dan apresiasi untuk para petani lokal.",
    feed_cta: "Ikuti @dnlite.co",
    feed_t0: "Gayo Specialty<br />Premium",
    feed_t1: "The best coffee comes from healthy land &amp; happy farmers.",
    feed_t2: "Small Steps,<br />Big Impact",

    // ----- Footer -----
    foot_contact: "Kontak",
    foot_tag: "Cita Rasa<br />Dataran Tinggi Gayo",
    foot_order: "Pesanan Anda",
    order_empty: "Belum ada produk dipilih.",
    foot_wa: "Pesan via WhatsApp",
    foot_rights: "All rights reserved.",
    foot_by: "Diproduksi oleh",

    // ----- Halaman keranjang -----
    cart_eyebrow: "Ringkasan Pesanan",
    cart_title: "Keranjang Belanja Anda",
    cart_list_title: "Daftar Produk Dipilih",
    cart_clear: "Kosongkan Keranjang",
    cart_quick_title: "Tambah Varian Lain",
    cart_back: "← Kembali ke Produk",
    cart_empty_msg:
      "Keranjang belanja Anda masih kosong. Silakan pilih varian kopi di bawah atau kembali ke katalog.",
    btn_remove: "Hapus",
    chk_eyebrow: "Konfirmasi Pesanan",
    chk_title: "Detail Pengiriman",
    chk_total_label: "Total Item",
    chk_name_label: "Nama Pemesan",
    chk_method_label: "Metode Penerimaan",
    chk_note_label: "Catatan Pesanan (Opsional)",
    chk_submit: "Order Sekarang via WhatsApp",
    chk_hint:
      "Admin DN Lite akan mengonfirmasi total harga & ongkos kirim melalui WhatsApp ({wa}).",
    chk_m1: "Pengiriman Ekspedisi / Kurir",
    chk_m2: "Ambil Langsung di Roastery",
    chk_ph_name: "Contoh: Budi Santoso",
    chk_addr_label: "Alamat Pengiriman",
    chk_ph_addr: "Nama jalan, nomor, kelurahan, kecamatan, kota, kode pos",
    chk_ph_note:
      "Contoh: Giling halus untuk espresso / Whole bean / Alamat tujuan...",
    wa_hello: "Halo *DN Lite*, saya ingin melakukan pemesanan:",
    wa_list: "Daftar Pesanan",
    wa_name: "Nama Pemesan",
    wa_method: "Metode",
    wa_note: "Catatan",
    wa_addr: "Alamat",
    wa_bye: "Mohon info total harga & pembayarannya. Terima kasih.",
    wa_footer_order: "Halo DN Lite, saya ingin memesan: ",
    wa_footer_ask:
      "Halo DN Lite, saya ingin bertanya tentang produk kopi Gayo.",
  },

  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_products: "Products",
    nav_process: "Process",
    nav_contact: "Contact",

    hero_eyebrow: "",
    hero_title: "Gayo Specialty<br />Premium Coffee",
    hero_sub:
      "100% Arabica Specialty Single Origin Gayo Coffee<br />Best quality of Gayo Coffee",
    hero_cta: "Shop Now",

    story_eyebrow: "Our Story",
    story_title: "From Gayo Highlands<br />to Your Cup",
    story_desc:
      "We bring selected Gayo Arabica coffee from the highlands of Aceh to coffee lovers and roasteries who value quality, authenticity, and a richer experience in every cup.",
    story_quote: "From Sip to Spark — Face Your Mind with a Cup of Coffee",
    story_cta: "See Our Process",

    stat_1_b: "100%",
    stat_1_s: "Gayo Specialty Arabica",
    stat_2_b: "{mdpl} mdpl",
    stat_2_s: "Aceh Highlands Single Origin",
    stat_3_b: "Fresh",
    stat_3_s: "Roast & Strict Sorting",

    prod_eyebrow: "Gayo Coffee Collection",
    prod_title: "Our Product Variants",
    filter_all: "All",
    beli_via: "Or buy via",
    beli_di: "Buy on {nama}",
    btn_detail: "View Product Details",
    btn_add: "+ Order",
    btn_added: "Added ✓",
    btn_add_long: "Add to Order",
    desc_soon: "Description coming soon.",
    detail_eyebrow: "Product Details",
    detail_back: "← Back to Products",
    detail_soon: "Full details for this product are coming soon.",
    detail_notfound: "Product not found.",
    th_cat: "Category",
    th_ing: "Ingredients",
    th_bean: "Coffee Beans",
    th_grind: "Grind Size",
    th_roast: "Roast Level",
    th_flavor: "Flavor Notes",
    th_acid: "Acidity Level",
    th_weight: "Net Weight",
    acid_of: "out of 5",

    mood_1: "Good Coffee<br />Better Days",
    mood_2: "100% Gayo<br />Specialty Coffee",
    mood_3: "Rooted in<br />Gayo Highlands",

    proc_eyebrow: "Our Process",
    proc_title: "Crafted with Care,<br />Rooted in Gayo",
    proc_sub: "Every great cup begins with exceptional coffee.",
    proc_p1: "At DN Lite Coffee, we believe that great coffee is shaped by every step of its journey. Grown in the highlands of Gayo, our Arabica coffee is carefully selected and thoughtfully processed to preserve its distinctive character, natural qualities, and unique flavor profile.",
    proc_p2: "From carefully selected coffee cherries to precise post-harvest processing and roasting, every stage is approached with attention to detail. We explore different processing methods and roast profiles to bring out the best in every bean, creating distinctive coffee experiences that reflect the character of Gayo.",
    p_step1_t: "Carefully Selected",
    p_step1_d:
      "We begin with carefully selected Gayo Arabica beans, sourced from the highlands of Aceh, where unique growing conditions contribute to their distinctive character.",
    p_step2_t: "Thoughtfully Processed",
    p_step2_d:
      "Each batch undergoes a carefully considered post-harvest process, including traditional semi-washed, fully washed, and selected fermentation methods, to develop its individual flavor characteristics.",
    p_step3_t: "Carefully Roasted",
    p_step3_d:
      "Our coffee is roasted with carefully developed roast profiles, ranging from light-medium to medium-dark, bringing out the natural sweetness, aroma, body, and distinctive notes of each coffee.",
    p_step4_t: "Made to Be Experienced",
    p_step4_d:
      "Every cup represents our appreciation for Gayo coffee. Whether you enjoy bright fruity notes, rich chocolate undertones, or complex wine-like characteristics, we aim to deliver a memorable coffee experience in every brew.",

    feed_desc:
      "Stories from the Gayo highlands, daily brewing rituals, and appreciation for our local farmers.",
    feed_cta: "Follow @dnlite.co",
    feed_t0: "Gayo Specialty<br />Premium",
    feed_t1: "The best coffee comes from healthy land &amp; happy farmers.",
    feed_t2: "Small Steps,<br />Big Impact",

    foot_contact: "Contact",
    foot_tag: "Taste the<br />Gayo Highlands",
    foot_order: "Your Order",
    order_empty: "No products selected yet.",
    foot_wa: "Order via WhatsApp",
    foot_rights: "All rights reserved.",
    foot_by: "Produced by",

    cart_eyebrow: "Order Summary",
    cart_title: "Your Shopping Cart",
    cart_list_title: "Selected Products",
    cart_clear: "Clear Cart",
    cart_quick_title: "Add Other Variants",
    cart_back: "← Back to Products",
    cart_empty_msg:
      "Your shopping cart is currently empty. Add coffee variants below or return to the catalog.",
    btn_remove: "Remove",
    chk_eyebrow: "Order Confirmation",
    chk_title: "Delivery Details",
    chk_total_label: "Total Items",
    chk_name_label: "Customer Name",
    chk_method_label: "Receiving Method",
    chk_note_label: "Order Notes (Optional)",
    chk_submit: "Order Now via WhatsApp",
    chk_hint:
      "DN Lite admin will confirm the total price & shipping fee via WhatsApp ({wa}).",
    chk_m1: "Courier / Expedition Delivery",
    chk_m2: "Pick Up at the Roastery",
    chk_ph_name: "Example: John Smith",
    chk_addr_label: "Delivery Address",
    chk_ph_addr: "Street, number, district, city, postal code",
    chk_ph_note:
      "Example: Fine grind for espresso / Whole bean / Delivery address...",
    wa_hello: "Hello *DN Lite*, I would like to place an order:",
    wa_list: "Order List",
    wa_name: "Customer Name",
    wa_method: "Method",
    wa_note: "Notes",
    wa_addr: "Address",
    wa_bye: "Please let me know the total price & payment details. Thank you.",
    wa_footer_order: "Hello DN Lite, I would like to order: ",
    wa_footer_ask:
      "Hello DN Lite, I would like to ask about your Gayo coffee products.",
  },
};
