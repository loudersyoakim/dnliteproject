// HALAMAN KERANJANG (keranjang.html) → daftar pesanan + form kirim ke WhatsApp
function barisKeranjang({ p, q }) {
  return `
  <div class="cart-row">
    ${imgProduk(fotoProduk(p), p.nama)}
    <div class="cart-row-info"><h3>${p.nama}</h3><p>${L(KATEGORI[p.kategori]?.judul)} · ${p.berat}</p></div>
    <div class="qty-control">
      <button type="button" data-aksi="dec" data-id="${p.id}" aria-label="-">−</button>
      <span>${q}</span>
      <button type="button" data-aksi="inc" data-id="${p.id}" aria-label="+">+</button>
    </div>
    <button type="button" class="remove-item-btn" data-aksi="del" data-id="${p.id}">${t("btn_remove")}</button>
  </div>`;
}

Halaman = {
  footerWA: false,
  judul: () => `${t("cart_title")} — ${CONFIG.merek}`,
  main: () => `
  <section class="page-banner"><p class="small">${t("cart_eyebrow")}</p><h1>${t("cart_title")}</h1></section>
  <section class="cart-section">
    <div class="cart-layout">
      <div class="cart-items-box">
        <div class="cart-box-head">
          <h2>${t("cart_list_title")}</h2>
          <button type="button" class="text-btn" data-aksi="clear">${t("cart_clear")}</button>
        </div>
        <div id="cartListContainer" class="cart-list"></div>
        <div class="quick-add-box">
          <p class="small">${t("cart_quick_title")}</p>
          ${Object.entries(KATEGORI)
            .map(([k, kat]) => {
              const isi = PRODUK.filter((p) => p.kategori === k);
              return isi.length
                ? `<p class="quick-grup">${L(kat.judul)} · ${kat.ket}</p><div class="quick-add-grid">${isi.map((p) => `<button type="button" class="quick-item" data-aksi="inc" data-id="${p.id}"><span>+ ${p.nama}</span><small>${p.berat}</small></button>`).join("")}</div>`
                : "";
            })
            .join("")}
        </div>
        <div style="margin-top:2rem"><a href="index.html#produk" class="btn btn-dark">${t("cart_back")}</a></div>
      </div>
      <aside class="checkout-box">
        <p class="small">${t("chk_eyebrow")}</p>
        <h2>${t("chk_title")}</h2>
        <div class="summary-row"><span>${t("chk_total_label")}</span><strong id="summaryTotalQty">0 item</strong></div>
        <form id="checkoutForm" class="chk-form" onsubmit="return kirimPesanan(event)">
          <label><span>${t("chk_name_label")}</span><input type="text" id="custName" placeholder="${t("chk_ph_name")}" required /></label>
          <label><span>${t("chk_method_label")}</span>
            <select id="custMethod" onchange="aturAlamat()"><option value="${t("chk_m1")}">${t("chk_m1")}</option><option value="${t("chk_m2")}">${t("chk_m2")}</option></select></label>
          <label id="alamatBox"><span>${t("chk_addr_label")}</span><textarea id="custAddr" rows="3" placeholder="${t("chk_ph_addr")}" required></textarea></label>
          <label><span>${t("chk_note_label")}</span><textarea id="custNote" rows="3" placeholder="${t("chk_ph_note")}"></textarea></label>
          <button type="submit" class="btn btn-gold-solid full-btn" id="orderWaBtn">${t("chk_submit")}</button>
        </form>
        <p class="chk-hint">${t("chk_hint")}</p>
        ${tombolChannel(null, "btn btn-gold")}
      </aside>
    </div>
  </section>`,

  // dipanggil tiap isi keranjang berubah
  segarkanKeranjang() {
    const box = $("cartListContainer");
    if (!box) return;
    const items = Keranjang.item();
    $("summaryTotalQty").textContent = `${Keranjang.total()} item`;
    $("orderWaBtn").disabled = items.length === 0;
    box.innerHTML = items.length
      ? items.map(barisKeranjang).join("")
      : `<div class="cart-empty-state">${t("cart_empty_msg")}</div>`;
  },
};

// Kolom alamat cuma muncul (& wajib) kalau pilih pengiriman kurir
function aturAlamat() {
  const kurir = $("custMethod").selectedIndex === 0;
  $("alamatBox").style.display = kurir ? "" : "none";
  $("custAddr").required = kurir;
}

// Kirim pesanan ke WhatsApp. Format pesannya bisa diubah di teks.js (wa_*)
function kirimPesanan(e) {
  e.preventDefault();
  const items = Keranjang.item();
  if (!items.length) return false;
  const daftar = items
    .map((x, i) => `${i + 1}. ${x.p.nama} - ${x.p.berat} (${x.q}×)`)
    .join("\n");
  const catatan = $("custNote").value.trim();
  const pesan =
    `${t("wa_hello")}\n\n*${t("wa_list")}:*\n${daftar}\n\n*${t("wa_name")}:* ${$("custName").value.trim()}\n*${t("wa_method")}:* ${$("custMethod").value}\n` +
    ($("custMethod").selectedIndex === 0
      ? `*${t("wa_addr")}:* ${$("custAddr").value.trim()}\n`
      : "") +
    (catatan ? `*${t("wa_note")}:* ${catatan}\n` : "") +
    `\n${t("wa_bye")}`;
  window.open(
    `https://wa.me/${CONFIG.wa}?text=${encodeURIComponent(pesan)}`,
    "_blank",
    "noopener",
  );
  return false;
}
Mulai();
