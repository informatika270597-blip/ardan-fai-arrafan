// Database 10 Produk NeoForge dengan Foto Nyata (Unsplash)
const PRODUCTS = [
    {
        id: 1,
        name: "Wooden Gymnastic Rings",
        category: "Kalistenik",
        price: 350000,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=600&q=80",
        desc: "Cincin senam kayu birch standar olimpiade dengan tali strap nilon ekstra kuat dan gesper pengunci cepat.",
        specs: ["Diameter ring: 28mm (Standar FIG)", "Panjang tali: 4.5 meter dengan penanda angka", "Beban maksimal: 300 kg"]
    },
    {
        id: 2,
        name: "Parallettes Kayu Solid",
        category: "Kalistenik",
        price: 280000,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80",
        desc: "Pegangan push-up dan handstand dari kayu ash solid anti-slip untuk melindungi pergelangan tangan saat latihan.",
        specs: ["Panjang: 50 cm, Tinggi: 10 cm", "Alas karet anti-geser di setiap kaki", "Finishing halus menyerap keringat"]
    },
    {
        id: 3,
        name: "Doorway Pull-Up Bar",
        category: "Kalistenik",
        price: 240000,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=600&q=80",
        desc: "Tiang pull-up kusen pintu tanpa baut. Pemasangan cepat dan aman untuk latihan punggung dan otot inti di rumah.",
        specs: ["Lebar adjustable: 72 - 95 cm", "Busa grip tebal ergonomis", "Kapasitas beban hingga 150 kg"]
    },
    {
        id: 4,
        name: "Heavy Duty Resistance Band Set",
        category: "Kalistenik",
        price: 150000,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=600&q=80",
        desc: "Karet elastis alami untuk membantu progresi muscle-up, pull-up, dan mobilitas sendi bahu.",
        specs: ["100% Natural Latex anti-putus", "Tahanan: 15 - 35 lbs", "Panjang keliling: 208 cm"]
    },
    {
        id: 5,
        name: "Isolated Soy Protein Natlab 1kg",
        category: "Nutrisi",
        price: 195000,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=600&q=80",
        desc: "Sumber protein nabati murni tinggi asam amino untuk pemulihan otot maksimal dengan harga ramah kantong.",
        specs: ["27g Protein per saji (30g)", "0g Gula & Bebas Laktosa", "Isi bersih: 1000 gram (33 sajian)"]
    },
    {
            id: 6,
            name: "Creatine Monohydrate Pure 300g",
            category: "Nutrisi",    
            price: 160000,
            rating: 4.8,
            image: "creatine.jpg",
            desc: "Meningkatkan tenaga eksplosif dan daya tahan otot saat melakukan set latihan kekuatan tingkat lanjut.",
            specs: ["100% Micronized Creatine Monohydrate", "Tanpa rasa (Unflavored) mudah dicampur", "60 sajian per kemasan"]
    },
    {
        id: 7,
        name: "Electrolyte Hydration Powder",
        category: "Nutrisi",
        price: 95000,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80",
        desc: "Menggantikan mineral penting yang hilang lewat keringat agar terhindar dari kram otot saat latihan intens.",
        specs: ["Tinggi Kalium, Magnesium, dan Natrium", "Rendah kalori tanpa pewarna buatan", "Isi 20 sachet praktis"]
    },
    {
        id: 8,
        name: "Premium Liquid Chalk 200ml",
        category: "Aksesoris",
        price: 85000,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
        desc: "Kapur cair cepat kering yang menjaga cengkeraman tangan tetap kering dan bebas debu berterbangan.",
        specs: ["Volume: 200ml + Karabiner gantung", "Tahan lama hingga 1 sesi penuh", "Formula ramah kulit tidak bikin pecah-pecah"]
    },
    {
        id: 9,
        name: "Wrist Wraps Support Earth Tone",
        category: "Aksesoris",
        price: 110000,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80",
        desc: "Pelindung pergelangan tangan elastis untuk stabilitas ekstra saat handstand push-up dan planche lean.",
        specs: ["Bahan katun elastis heavy-duty", "Velcro industri super rekat", "Warna Sage Green eksklusif"]
    },
    {
        id: 10,
        name: "Minimalist Stainless Shaker Bottle",
        category: "Aksesoris",
        price: 125000,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80",
        desc: "Botol shaker baja tahan karat bebas bau dengan bola pengaduk kawat untuk melarutkan protein tanpa menggumpal.",
        specs: ["Kapasitas: 750 ml", "Stainless Steel 304 Food Grade", "Tutup anti bocor 100%"]
    }
];

// Format Rupiah
function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

// Ambil & Simpan Keranjang di LocalStorage
function getCart() {
    return JSON.parse(localStorage.getItem("neoforge_cart")) || [];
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
    updateCartBadge(true);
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

document.addEventListener("DOMContentLoaded", () => {
    updateCartBadge();
    checkHeaderUser();
});