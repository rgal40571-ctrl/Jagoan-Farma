(() => {
    const wrap = document.querySelector(".wrap");
    if (!wrap || wrap.querySelector(".site-footer")) return;

    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
        <div class="footer-grid">
            <div>
                <div class="footer-brand">Jagoan Farma</div>
                <p style="margin-top:7px; max-width:330px;">Pilihan obat, vitamin, suplemen, dan panduan rawatan untuk kesehatan unggas.</p>
            </div>
            <div>
                <h3>Belanja</h3>
                <a href="katalog.html">Katalog Obat</a>
                <a href="checkout.html">Keranjang</a>
            </div>
            <div>
                <h3>Panduan</h3>
                <a href="panduan_rawatan.html">Rawatan & Luka</a>
                <a href="informasi_penyakit.html">Penyakit & Nutrisi</a>
            </div>
            <div>
                <h3>Bantuan & Tentang</h3>
                <a href="tentang_kami.html">Tentang Kami</a>
                <a href="pengaduan.html">Pengaduan</a>
                <a href="https://wa.me/6285790462722" target="_blank" rel="noopener">WhatsApp 0857-9046-2722</a>
            </div>
        </div>
        <div class="footer-copy">&copy; ${new Date().getFullYear()} Jagoan Farma. Semua hak dilindungi.</div>
    `;
    wrap.appendChild(footer);

    if (!document.querySelector(".floating-whatsapp")) {
        const whatsapp = document.createElement("a");
        whatsapp.className = "floating-whatsapp";
        whatsapp.href = "https://wa.me/6285790462722?text=Halo%20Jagoan%20Farma%2C%20saya%20ingin%20bertanya%20tentang%20produk.";
        whatsapp.target = "_blank";
        whatsapp.rel = "noopener";
        whatsapp.setAttribute("aria-label", "Chat Jagoan Farma melalui WhatsApp");
        whatsapp.innerHTML = '<span class="floating-whatsapp-icon" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M16 3.5a12 12 0 0 0-10.2 18.3l-1.2 4.4 4.6-1.2A12 12 0 1 0 16 3.5Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/><path d="M11.1 9.6c-.3-.7-.6-.7-.9-.7h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.8c.2.3 2.5 4.1 6.3 5.4 3.1 1 3.7.7 4.4.6.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.7.2-1.9-.1-.2-.4-.3-.8-.5l-2.5-1.2c-.3-.1-.6-.2-.8.2-.2.4-.9 1.2-1.2 1.5-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.8-1.1-1-1.8-2.1-2-2.5-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6-.1-.2-.7-1.7-.9-2.3Z" fill="currentColor"/></svg></span><span>Chat Jagoan Farma</span>';
        document.body.appendChild(whatsapp);
    }
})();
