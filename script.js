// Database 10 Produk NeoForge dengan Foto Nyata (Unsplash)
const PRODUCTS = [
    {
        id: 1,
        name: "Wooden Gymnastic Rings",
        category: "Kalistenik",
        price: 350000,
        rating: 4.9,
        image: "assets/images/gymnastic-wooden-rings.webp",
        desc: "Cincin senam kayu birch standar olimpiade dengan tali strap nilon ekstra kuat dan gesper pengunci cepat.",
        specs: ["Diameter ring: 28mm (Standar FIG)", "Panjang tali: 4.5 meter dengan penanda angka", "Beban maksimal: 300 kg"]
    },
    {
        id: 2,
        name: "Parallettes Kayu Solid",
        category: "Kalistenik",
        price: 280000,
        rating: 4.8,
        image: "assets/images/wooden-parallettes.webp",
        desc: "Pegangan push-up dan handstand dari kayu ash solid anti-slip untuk melindungi pergelangan tangan saat latihan.",
        specs: ["Panjang: 50 cm, Tinggi: 10 cm", "Alas karet anti-geser di setiap kaki", "Finishing halus menyerap keringat"]
    },
    {
        id: 3,
        name: "Wall-Mounted Pull-Up Bar",
        category: "Kalistenik",
        price: 240000,
        rating: 4.7,
        image: "assets/images/wall-mounted-pull-up-bar.webp",
        desc: "Tiang pull-up kusen pintu tanpa baut. Pemasangan cepat dan aman untuk latihan punggung dan otot inti di rumah.",
        specs: ["Lebar adjustable: 72 - 95 cm", "Busa grip tebal ergonomis", "Kapasitas beban hingga 150 kg"]
    },
    {
        id: 4,
        name: "Heavy Duty Resistance Band Set",
        category: "Kalistenik",
        price: 150000,
        rating: 4.9,
        image: "assets/images/heavy-duty-resistance-bands.webp",
        desc: "Karet elastis alami untuk membantu progresi muscle-up, pull-up, dan mobilitas sendi bahu.",
        specs: ["100% Natural Latex anti-putus", "Tahanan: 15 - 35 lbs", "Panjang keliling: 208 cm"]
    },
    {
        id: 5,
        name: "Whey Protein Isolate Chocolate Peanut Butter",
        category: "Nutrisi",
        price: 195000,
        rating: 4.9,
        image: "assets/images/whey-protein-isolate.webp",
        desc: "Whey protein isolate dengan rasa chocolate peanut butter untuk membantu memenuhi kebutuhan protein harian.",
        specs: ["Whey Protein Isolate", "25g protein per sajian", "6.9g total BCAA"]
    },
    {
            id: 6,
            name: "Creatine Monohydrate Pure 300g",
            category: "Nutrisi",    
            price: 160000,
            rating: 4.8,
            image: "assets/images/creatine-monohydrate.webp",
            desc: "Meningkatkan tenaga eksplosif dan daya tahan otot saat melakukan set latihan kekuatan tingkat lanjut.",
            specs: ["100% Micronized Creatine Monohydrate", "Tanpa rasa (Unflavored) mudah dicampur", "60 sajian per kemasan"]
    },
    {
        id: 7,
        name: "Electrolyte Hydration Powder",
        category: "Nutrisi",
        price: 95000,
        rating: 4.7,
        image: "assets/images/electrolyte-hydration-powder.webp",
        desc: "Menggantikan mineral penting yang hilang lewat keringat agar terhindar dari kram otot saat latihan intens.",
        specs: ["Tinggi Kalium, Magnesium, dan Natrium", "Rendah kalori tanpa pewarna buatan", "Isi 20 sachet praktis"]
    },
    {
        id: 8,
        name: "Premium Liquid Chalk 200ml",
        category: "Aksesoris",
        price: 85000,
        rating: 4.9,
        image: "assets/images/premium-liquid-chalk.webp",
        desc: "Kapur cair cepat kering yang menjaga cengkeraman tangan tetap kering dan bebas debu berterbangan.",
        specs: ["Volume: 200ml + Karabiner gantung", "Tahan lama hingga 1 sesi penuh", "Formula ramah kulit tidak bikin pecah-pecah"]
    },
    {
        id: 9,
        name: "Wrist Wraps Support Earth Tone",
        category: "Aksesoris",
        price: 110000,
        rating: 4.8,
        image: "assets/images/wrist-wrap-support.webp",
        desc: "Pelindung pergelangan tangan elastis untuk stabilitas ekstra saat handstand push-up dan planche lean.",
        specs: ["Bahan katun elastis heavy-duty", "Velcro industri super rekat", "Warna Sage Green eksklusif"]
    },
    {
        id: 10,
        name: "Minimalist Training Shaker",
        category: "Aksesoris",
        price: 125000,
        rating: 4.9,
        image: "assets/images/minimalist-training-shaker.webp",
        desc: "Shaker minimalis berwarna hitam dengan desain praktis untuk membawa minuman saat latihan.",
        specs: ["Desain hitam minimalis", "Tutup minum praktis", "Cocok untuk minuman latihan"]
    }
];


// Promo Big Sale NeoForge — aktif sampai 31 Desember 2026 pukul 23.59 WIB.
const PROMO = {
    name: "NEOFORGE BIG SALE",
    percent: 15,
    endsAt: new Date("2026-12-31T23:59:59+07:00").getTime()
};
function isPromoActive() {
    return Date.now() < PROMO.endsAt;
}
function getSalePrice(product) {
    return isPromoActive() ? Math.round(product.price * (1 - PROMO.percent / 100)) : product.price;
}
function productPriceMarkup(product) {
    const salePrice = getSalePrice(product);
    if (!isPromoActive()) return `<div class="card-price">${formatRupiah(product.price)}</div>`;
    return `<div class="sale-price-wrap"><span class="sale-badge">-${PROMO.percent}%</span><span class="sale-old-price">${formatRupiah(product.price)}</span><div class="card-price">${formatRupiah(salePrice)}</div></div>`;
}
function mountPromoBanner() {
    if (document.getElementById("neo-promo-banner")) return;
    const header = document.querySelector("header");
    if (!header || !isPromoActive()) return;
    const banner = document.createElement("section");
    banner.id = "neo-promo-banner";
    banner.className = "promo-banner";
    banner.innerHTML = `
        <div class="promo-copy">
            <span class="promo-kicker">LIMITED TIME OFFER</span>
            <strong>NEOFORGE BIG SALE <em>-${PROMO.percent}%</em></strong>
            <span class="promo-note">Diskon spesial untuk perlengkapan latihan pilihan. Berakhir dalam:</span>
        </div>
        <div class="promo-countdown" aria-label="Waktu promo tersisa">
            <div><b data-time="days">00</b><small>HARI</small></div><i>:</i>
            <div><b data-time="hours">00</b><small>JAM</small></div><i>:</i>
            <div><b data-time="minutes">00</b><small>MENIT</small></div><i>:</i>
            <div><b data-time="seconds">00</b><small>DETIK</small></div>
        </div>
        <a class="promo-cta" href="belanja.html">Lihat Promo <span>→</span></a>`;
    header.insertAdjacentElement("afterend", banner);
    const update = () => {
        let remaining = Math.max(0, PROMO.endsAt - Date.now());
        const values = {
            days: Math.floor(remaining / 86400000),
            hours: Math.floor((remaining % 86400000) / 3600000),
            minutes: Math.floor((remaining % 3600000) / 60000),
            seconds: Math.floor((remaining % 60000) / 1000)
        };
        Object.entries(values).forEach(([key, value]) => {
            const node = banner.querySelector(`[data-time="${key}"]`);
            if (node) {
                const text = String(value).padStart(2, "0");
                if (node.textContent !== text) {
                    node.textContent = text;
                    node.classList.remove("tick");
                    void node.offsetWidth; // restart animasi
                    node.classList.add("tick");
                }
            }
        });
        if (!remaining) {
            window.clearInterval(promoTimer);
            window.location.reload();
        }
    };
    update();
    const promoTimer = window.setInterval(update, 1000);
}
// Format Rupiah
function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

// Ambil & Simpan Keranjang di LocalStorage
function getCart() {
    const cart = JSON.parse(localStorage.getItem("neoforge_cart")) || [];
    // Sinkronkan data keranjang lama dengan nama dan foto produk terbaru.
    return cart.map(item => {
        const currentProduct = PRODUCTS.find(p => p.id === item.id);
        return currentProduct
            ? { ...item, name: currentProduct.name, image: currentProduct.image, price: getSalePrice(currentProduct) }
            : item;
    });
}

function saveCart(cart) {
    localStorage.setItem("neoforge_cart", JSON.stringify(cart));
    updateCartBadge();
}

// Update Angka Keranjang di Header dengan Animasi Pop
function updateCartBadge(animate = false) {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const badges = document.querySelectorAll("#cart-count");
    badges.forEach(badge => {
        badge.textContent = totalItems;
        if (animate) {
            badge.classList.remove("pop");
            void badge.offsetWidth; // trigger reflow
            badge.classList.add("pop");
            setTimeout(() => badge.classList.remove("pop"), 400);
        }
    });
}

// Tampilkan Notifikasi Toast
function showToast(message) {
    let toast = document.getElementById("toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// Fungsi Tambah ke Keranjang + Animasi Tombol
function addToCart(productId, btnElement = null, qty = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    let cart = getCart();
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty: qty });
    }

    saveCart(cart);
    // Titik kecil terbang ke ikon keranjang; badge "pop" saat titik tiba.
    const flew = typeof flyToCart === "function" && flyToCart(btnElement, () => updateCartBadge(true));
    if (!flew) updateCartBadge(true);
    showToast(`✓ ${product.name} (${qty}x) masuk keranjang!`);

    if (btnElement) {
        const originalText = btnElement.textContent;
        btnElement.textContent = "✓ Ditambahkan";
        btnElement.style.backgroundColor = "#2F3027";
        setTimeout(() => {
            btnElement.textContent = originalText;
            btnElement.style.backgroundColor = "";
        }, 1000);
    }
}

// Cek Status Login di Header
function checkHeaderUser() {
    const user = JSON.parse(localStorage.getItem("neoforge_user"));
    const shortcut = document.getElementById("account-shortcut");
    if (shortcut && user) {
        shortcut.textContent = `Halo, ${user.name}`;
    }
}

// NeoForge motion system: cinematic intro, navigation transitions and scroll reveals.
(function initNeoForgeMotion() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Insert the loader before the DOMContentLoaded event so it covers the first render.
    const hasEnteredSite = sessionStorage.getItem("neoforge_intro_seen") === "1";
    if (!reduceMotion && !hasEnteredSite && !document.getElementById("neo-loader")) {
        sessionStorage.setItem("neoforge_intro_seen", "1");
        const loader = document.createElement("div");
        loader.id = "neo-loader";
        loader.setAttribute("aria-label", "NeoForge sedang memuat");
        loader.innerHTML = `
            <div class="neo-loader-content">
                <div class="neo-loader-logo">NEO<span>FORGE.</span></div>
                <div class="neo-loader-caption">Built for the work</div>
                <div class="neo-loader-line"></div>
            </div>`;
        document.body.prepend(loader);
        window.addEventListener("load", () => {
            window.setTimeout(() => loader.classList.add("is-hidden"), 850);
            window.setTimeout(() => loader.remove(), 1650);
        }, { once: true });
        // Prevent a stuck cover if an external image or resource is slow.
        window.setTimeout(() => {
            loader.classList.add("is-hidden");
            window.setTimeout(() => loader.remove(), 750);
        }, 2600);
    }

    // Reveal meaningful page sections and dynamically rendered product cards.
    function setupReveals() {
        const targets = document.querySelectorAll("main h1, main h2, main .hero-section, main > section, main .card, main form, main > div > .pill");
        targets.forEach((el, index) => {
            if (el.closest("#neo-loader") || el.classList.contains("js-reveal")) return;
            el.classList.add("js-reveal");
            if (el.classList.contains("card")) el.dataset.reveal = "scale";
            el.style.transitionDelay = `${Math.min(index % 5, 4) * 65}ms`;
        });
        if (reduceMotion || !("IntersectionObserver" in window)) {
            targets.forEach(el => el.classList.add("is-visible"));
            return;
        }
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
        targets.forEach(el => { if (!el.classList.contains("is-visible")) observer.observe(el); });

        // Product grids are populated by inline page scripts after script.js executes.
        const grids = document.querySelectorAll(".grid-products");
        grids.forEach(grid => {
            const cardObserver = new MutationObserver(() => {
                grid.querySelectorAll(".card:not(.js-reveal)").forEach((card, i) => {
                    card.classList.add("js-reveal");
                    card.dataset.reveal = "scale";
                    card.style.transitionDelay = `${(i % 4) * 65}ms`;
                    if (reduceMotion) card.classList.add("is-visible");
                    else observer.observe(card);
                });
            });
            cardObserver.observe(grid, { childList: true, subtree: true });
        });
    }

    // Smoothly fade between local HTML pages without interfering with forms or external links.
    document.addEventListener("click", event => {
        const link = event.target.closest("a[href]");
        if (!link || reduceMotion || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (link.target || link.hasAttribute("download")) return;
        const url = new URL(link.href, window.location.href);
        if (url.origin !== window.location.origin || !/\.html?$/i.test(url.pathname) || url.href === window.location.href) return;
        event.preventDefault();
        document.body.classList.add("neo-leaving");
        window.setTimeout(() => { window.location.href = url.href; }, 230);
    });

    window.addEventListener("scroll", () => {
        const header = document.querySelector("header");
        if (header) header.classList.toggle("scrolled", window.scrollY > 8);
    }, { passive: true });

    document.addEventListener("DOMContentLoaded", () => {
        updateCartBadge();
        checkHeaderUser();
        mountPromoBanner();
        setupReveals();
    });
})();


/* =========================================================
   NEOFORGE EFFECTS v2 — dinamis, simpel, elegan.
   Ditambahkan di atas sistem motion lama (loader, reveal,
   transisi halaman tetap berjalan seperti sebelumnya).
   ========================================================= */
const NEO_REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const NEO_FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// Titik yang terbang dari tombol ke badge keranjang (Web Animations API).
function flyToCart(fromEl, onArrive) {
    if (NEO_REDUCED || !fromEl || !fromEl.animate) return false;
    const target = Array.from(document.querySelectorAll("#cart-count")).find(el => el.offsetParent !== null);
    if (!target) return false;
    const a = fromEl.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const size = 14;
    const x0 = a.left + a.width / 2 - size / 2, y0 = a.top + a.height / 2 - size / 2;
    const x1 = b.left + b.width / 2 - size / 2, y1 = b.top + b.height / 2 - size / 2;
    const dot = document.createElement("span");
    dot.className = "fly-dot";
    document.body.appendChild(dot);
    const lift = Math.max(70, Math.abs(y1 - y0) * 0.35); // tinggi lengkungan
    const anim = dot.animate([
        { transform: `translate(${x0}px, ${y0}px) scale(1)`, opacity: 1 },
        { transform: `translate(${x0 + (x1 - x0) * 0.55}px, ${Math.min(y0, y1) - lift}px) scale(.9)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${x1}px, ${y1}px) scale(.35)`, opacity: .6 }
    ], { duration: 720, easing: "cubic-bezier(.45,.05,.35,1)" });
    anim.onfinish = () => { dot.remove(); if (onArrive) onArrive(); };
    anim.oncancel = () => { dot.remove(); if (onArrive) onArrive(); };
    return true;
}

(function initNeoForgeEffects() {
    const raf = window.requestAnimationFrame.bind(window);

    // 1) Progress bar scroll + tombol kembali ke atas (cincin progres)
    function setupScrollUI() {
        const bar = document.createElement("div");
        bar.id = "neo-progress";
        bar.setAttribute("aria-hidden", "true");
        document.body.appendChild(bar);

        const top = document.createElement("button");
        top.id = "neo-top";
        top.type = "button";
        top.setAttribute("aria-label", "Kembali ke atas");
        top.innerHTML = `<svg viewBox="0 0 44 44" aria-hidden="true"><circle class="ring-bg" cx="22" cy="22" r="19"/><circle class="ring-fg" cx="22" cy="22" r="19"/></svg><span>↑</span>`;
        top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: NEO_REDUCED ? "auto" : "smooth" }));
        document.body.appendChild(top);
        const ring = top.querySelector(".ring-fg");
        const C = 2 * Math.PI * 19;
        ring.style.strokeDasharray = C;

        let ticking = false;
        function update() {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
            bar.style.transform = `scaleX(${p})`;
            ring.style.strokeDashoffset = C * (1 - p);
            top.classList.toggle("show", window.scrollY > 500);
            ticking = false;
        }
        window.addEventListener("scroll", () => { if (!ticking) { ticking = true; raf(update); } }, { passive: true });
        window.addEventListener("resize", update);
        update();
    }

    // 2) Judul hero muncul kata demi kata
    function splitHeroTitle() {
        const title = document.querySelector(".hero-title");
        if (!title || NEO_REDUCED || title.dataset.split) return;
        const text = title.textContent.trim();
        title.dataset.split = "1";
        title.setAttribute("aria-label", text);
        title.classList.add("split-words");
        title.innerHTML = text.split(/\s+/).map((w, i) =>
            `<span class="w" aria-hidden="true" style="--i:${i}">${w}</span>`).join(" ");
    }

    // 3) Efek mengikuti kursor (hanya perangkat dengan mouse)
    function setupPointerEffects() {
        if (NEO_REDUCED || !NEO_FINE_POINTER) return;
        let activeCard = null, activeMagnet = null, pending = null;

        function resetCard(c) {
            c.classList.remove("is-tilting");
            c.style.removeProperty("--rx"); c.style.removeProperty("--ry");
        }
        function resetMagnet(m) { m.style.removeProperty("--bx"); m.style.removeProperty("--by"); }

        function handle(e) {
            pending = null;
            const t = e.target instanceof Element ? e.target : null;
            if (!t) return;

            // Kartu produk: tilt 3D halus + kilau cahaya
            const card = t.closest(".card");
            if (activeCard && activeCard !== card) { resetCard(activeCard); activeCard = null; }
            if (card) {
                const r = card.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
                card.classList.add("is-tilting");
                card.style.setProperty("--rx", `${((0.5 - y) * 4).toFixed(2)}deg`);
                card.style.setProperty("--ry", `${((x - 0.5) * 5).toFixed(2)}deg`);
                card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
                card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
                activeCard = card;
            }

            // Tombol utama: tarikan magnetis ringan
            const magnet = t.closest(".btn-primary, .promo-cta");
            const magnetOk = magnet && !magnet.closest(".card, form, #product-detail-container");
            if (activeMagnet && activeMagnet !== magnet) { resetMagnet(activeMagnet); activeMagnet = null; }
            if (magnetOk) {
                const r = magnet.getBoundingClientRect();
                const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
                const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
                magnet.style.setProperty("--bx", `${(dx * 10).toFixed(1)}px`);
                magnet.style.setProperty("--by", `${(dy * 8).toFixed(1)}px`);
                activeMagnet = magnet;
            }

            // Hero: sorotan cahaya + parallax foto
            const hero = t.closest(".hero-section");
            if (hero) {
                const r = hero.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
                hero.style.setProperty("--sx", `${(x * 100).toFixed(1)}%`);
                hero.style.setProperty("--sy", `${(y * 100).toFixed(1)}%`);
                hero.style.setProperty("--px", ((x - 0.5) * 2).toFixed(3));
                hero.style.setProperty("--py", ((y - 0.5) * 2).toFixed(3));
            }

            // Detail produk: zoom mengikuti kursor
            const zoomBox = t.closest("#product-detail-container > div:first-child");
            if (zoomBox) {
                const img = zoomBox.querySelector("img");
                if (img) {
                    const r = zoomBox.getBoundingClientRect();
                    img.style.setProperty("--zx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
                    img.style.setProperty("--zy", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
                }
            }
        }
        document.addEventListener("pointermove", e => {
            if (e.pointerType !== "mouse") return;
            if (!pending) pending = raf(() => handle(e));
        }, { passive: true });

        document.addEventListener("pointerleave", () => {
            if (activeCard) resetCard(activeCard);
            if (activeMagnet) resetMagnet(activeMagnet);
            activeCard = activeMagnet = null;
            document.querySelectorAll(".hero-section").forEach(h => {
                ["--px", "--py"].forEach(k => h.style.setProperty(k, "0"));
            });
        });
        document.addEventListener("pointerout", e => {
            const hero = e.target instanceof Element && e.target.closest(".hero-section");
            if (hero && !hero.contains(e.relatedTarget)) {
                hero.style.setProperty("--px", "0"); hero.style.setProperty("--py", "0");
            }
        });
    }

    // 4) Riak (ripple) lembut saat tombol ditekan
    function setupRipple() {
        if (NEO_REDUCED) return;
        document.addEventListener("pointerdown", e => {
            const btn = e.target instanceof Element && e.target.closest(".btn-primary, .btn-outline");
            if (!btn || e.button > 0) return;
            const r = btn.getBoundingClientRect();
            const size = Math.max(r.width, r.height) * 2;
            const ripple = document.createElement("span");
            ripple.className = "neo-ripple";
            ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
            btn.appendChild(ripple);
            ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        setupScrollUI();
        splitHeroTitle();
        setupPointerEffects();
        setupRipple();
    });
})();


/* =========================================================
   NEOFORGE TOOLS v3 — helper bersama untuk Forge Finder,
   Kit Builder, Training Log, dan checkout.
   ========================================================= */
// GANTI dengan nomor WhatsApp toko (format internasional tanpa "+", mis. 6281234567890).
const NEOFORGE_WA = "6281234567890";

// Diskon paket bertingkat berdasarkan jumlah produk BERBEDA di keranjang.
const BUNDLE_TIERS = [{ min: 2, pct: 5 }, { min: 3, pct: 8 }, { min: 4, pct: 12 }];
function bundleRate(distinctCount) {
    return BUNDLE_TIERS.reduce((rate, t) => distinctCount >= t.min ? t.pct : rate, 0);
}
function nextBundleTier(distinctCount) {
    return BUNDLE_TIERS.find(t => distinctCount < t.min) || null;
}
function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Satu menu "Progress Tracker" di navigasi semua halaman (isinya: Log, Finder, Kit Builder).
document.addEventListener("DOMContentLoaded", () => {
    const nav = document.querySelector("header nav");
    const shop = nav && nav.querySelector('a[href="belanja.html"]');
    if (!shop || nav.querySelector('a[href="progress.html"]')) return;
    const a = document.createElement("a");
    a.href = "progress.html"; a.textContent = "Progress Tracker";
    a.className = "nav-link" + (location.pathname.endsWith("progress.html") ? " active" : "");
    shop.insertAdjacentElement("afterend", a);
});
