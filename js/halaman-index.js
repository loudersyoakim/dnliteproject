// HALAMAN DEPAN → urutan bagian dari atas ke bawah.
// Mau pindah urutan / hapus bagian? Tinggal geser / hapus barisnya.
Halaman = {
  index: true,
  footerWA: true, // tombol WhatsApp di footer
  judul: () => `${CONFIG.merek} — Premium Gayo Coffee`,
  main: () => [
    Bagian.hero(),
    Bagian.tentang(),
    Bagian.statistik(),
    Bagian.produk(),
    Bagian.mood(),
    Bagian.proses(),
    Bagian.feed(),
  ].join(""),
};
Mulai();
