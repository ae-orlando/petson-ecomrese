// Petson Clothing & Shoe Palace — mock catalogue and shop details.
// Persisted edits (admin) override via localStorage.

const STORE = {
    name: "Petson Clothing & Shoe Palace",
    shortName: "Petson",
    tagline: "Clothing & Shoe Palace",
    town: "Karatina",
    county: "Nyeri County",
    plusCode: "G49F+VGC",
    phoneDisplay: "0115 115039",
    phoneIntl: "+254 115 115039",
    phoneTel: "+254115115039",
    whatsapp: "254115115039",
    hours: "Mon–Sat · 8:00 AM – 6:00 PM",
    closed: "Sunday · Closed",
    rating: "5.0",
    mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=G49F%2BVGC%20Karatina",
    mapEmbed:
        "https://maps.google.com/maps?q=G49F%2BVGC%20Karatina&z=17&output=embed",
    shippingFee: 200,
    minDeliveryOrder: 2000,
    freeShippingThreshold: 5000,
};

const CATEGORIES = ["Men", "Women", "Shoes", "Accessories"];

const SEED_PRODUCTS = [
    {
        id: "p1",
        name: "Chambray Button-Down Shirt",
        category: "Men",
        price: 1850,
        oldPrice: 2300,
        stock: 24,
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["#4a6fa5", "#1a1a1a", "#d9d2c5"],
        badge: "sale",
        desc: "Soft-washed chambray shirt with a neat collar and subtle print. Breathable enough for Karatina afternoons, smart enough for the office.",
        rating: 4.7,
        reviews: 38,
        image: "assets/products/men-shirt.webp",
    },
    {
        id: "p2",
        name: "Slim-Fit Denim Jeans",
        category: "Men",
        price: 2200,
        stock: 18,
        sizes: ["30", "32", "34", "36", "38"],
        colors: ["#5b7fa6", "#2b2b2b"],
        badge: "new",
        desc: "Stretch denim with a clean slim leg and reinforced pockets. Holds its shape wash after wash.",
        rating: 4.6,
        reviews: 51,
        image: "assets/products/men-jeans.webp",
    },
    {
        id: "p3",
        name: "Everyday Bomber Jacket",
        category: "Men",
        price: 3200,
        oldPrice: 3900,
        stock: 4,
        sizes: ["S", "M", "L", "XL"],
        colors: ["#b5654a", "#1a1a1a"],
        badge: "sale",
        desc: "Lightweight bomber with ribbed cuffs and a zip pocket on the sleeve. Layers easily over a tee or shirt.",
        rating: 4.8,
        reviews: 26,
        image: "assets/products/men-jacket.webp",
    },
    {
        id: "p4",
        name: "Floral Midi Dress",
        category: "Women",
        price: 2450,
        stock: 15,
        sizes: ["S", "M", "L", "XL"],
        colors: ["#b02030", "#1a1a1a"],
        badge: "new",
        desc: "Belted midi dress in a bold floral print. Flattering V-neck and a full skirt that moves beautifully.",
        rating: 4.9,
        reviews: 44,
        image: "assets/products/women-dress.webp",
    },
    {
        id: "p5",
        name: "Pleated Mini Skirt",
        category: "Women",
        price: 1400,
        stock: 6,
        sizes: ["S", "M", "L"],
        colors: ["#f0ede8", "#1a1a1a"],
        desc: "Crisp pleats with a comfortable elastic waistband. Pairs with sneakers or heels for day-to-night wear.",
        rating: 4.5,
        reviews: 19,
        image: "assets/products/women-skirt.webp",
    },
    {
        id: "p6",
        name: "Embroidered Cotton Blouse",
        category: "Women",
        price: 1650,
        oldPrice: 1950,
        stock: 22,
        sizes: ["S", "M", "L", "XL"],
        colors: ["#f5f2ea", "#1a1a1a"],
        badge: "sale",
        desc: "Airy cotton blouse with delicate floral embroidery. Tie it at the waist or tuck it in for a polished look.",
        rating: 4.7,
        reviews: 33,
        image: "assets/products/women-blouse.webp",
    },
    {
        id: "p7",
        name: "Street Runner Sneakers",
        category: "Shoes",
        price: 2800,
        oldPrice: 3500,
        stock: 20,
        sizes: ["39", "40", "41", "42", "43", "44", "45"],
        colors: ["#f0ede8", "#2b2b2b"],
        badge: "sale",
        desc: "Chunky everyday sneakers with a cushioned footbed and grippy outsole. Comfortable from the first step.",
        rating: 4.8,
        reviews: 62,
        image: "assets/products/shoes-sneakers.webp",
    },
    {
        id: "p8",
        name: "Leather Official Shoes",
        category: "Shoes",
        price: 3600,
        stock: 3,
        sizes: ["39", "40", "41", "42", "43", "44", "45"],
        colors: ["#5c3a21", "#1a1a1a"],
        desc: "Polished leather monk-strap shoes with a cushioned insole. Made for church, office and everything formal.",
        rating: 4.7,
        reviews: 28,
        image: "assets/products/shoes-formal.webp",
    },
    {
        id: "p9",
        name: "Floral Print Heels",
        category: "Shoes",
        price: 2300,
        stock: 0,
        sizes: ["36", "37", "38", "39", "40", "41"],
        colors: ["#2f7fb5", "#1a1a1a"],
        badge: "new",
        desc: "Statement stiletto heels in a vibrant floral print. A bold finish for weddings, dinners and celebrations.",
        rating: 4.6,
        reviews: 17,
        image: "assets/products/shoes-heels.webp",
    },
    {
        id: "p10",
        name: "Structured Leather Handbag",
        category: "Accessories",
        price: 2950,
        stock: 7,
        sizes: ["One Size"],
        colors: ["#1f6f6b", "#1a1a1a"],
        desc: "Roomy top-handle handbag in textured leather with gold-tone hardware. Fits a tablet, purse and daily essentials.",
        rating: 4.9,
        reviews: 23,
        image: "assets/products/acc-handbag.webp",
    },
    {
        id: "p11",
        name: "Chain Clutch Purse",
        category: "Accessories",
        price: 1750,
        oldPrice: 2100,
        stock: 26,
        sizes: ["One Size"],
        colors: ["#e8a7b0", "#1a1a1a"],
        badge: "sale",
        desc: "Compact clutch with a detachable chain strap. Enough space for a phone, cards and lipstick.",
        rating: 4.5,
        reviews: 31,
        image: "assets/products/acc-clutch.webp",
    },
    {
        id: "p12",
        name: "Full-Grain Leather Belt",
        category: "Accessories",
        price: 950,
        stock: 2,
        sizes: ["S", "M", "L", "XL"],
        colors: ["#8b5a2b", "#1a1a1a"],
        desc: "Solid full-grain leather belt with a brushed buckle. A simple, durable finishing touch.",
        rating: 4.6,
        reviews: 47,
        image: "assets/products/acc-belt.webp",
    },
    {
        id: "p13",
        name: "Brown Leather Bomber Jacket",
        category: "Men",
        price: 4200,
        stock: 4,
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["#4a2c1a", "#1a1a1a"],
        badge: "new",
        desc: "Genuine-feel leather bomber with a soft lining, snap cuffs and roomy pockets. The statement layer for cold Karatina mornings.",
        rating: 4.8,
        reviews: 21,
        image: "assets/products/brown-lether-jacket.jpg",
    },
    {
        id: "p14",
        name: "Black Ribbed Polo Set",
        category: "Men",
        price: 3850,
        stock: 8,
        sizes: ["S", "M", "L", "XL"],
        colors: ["#1a1a1a", "#f3eef8"],
        badge: "new",
        desc: "Matching ribbed polo and tailored trousers in a clean monochrome finish. Smart-casual without trying too hard.",
        rating: 4.7,
        reviews: 18,
        image: "assets/products/black-outfit-with-white-accents.jpg",
    },
    {
        id: "p15",
        name: "Grey Denim Jacket Set",
        category: "Men",
        price: 3950,
        stock: 9,
        sizes: ["S", "M", "L", "XL"],
        colors: ["#6b7280", "#1a1a1a"],
        desc: "Washed grey denim jacket paired with black jeans and a white tee. An easy three-piece outfit for the weekend.",
        rating: 4.6,
        reviews: 14,
        image: "assets/products/grey-dening-jacket-outfit.jpg",
    },
    {
        id: "p19",
        name: "White Work Boots",
        category: "Shoes",
        price: 4800,
        stock: 9,
        sizes: ["39", "40", "41", "42", "43", "44", "45"],
        colors: ["#f5f2ea", "#1a1a1a"],
        badge: "new",
        desc: "Heavy-duty white work boots with a padded collar and lugged sole. Built to take on mud, distance and daily wear.",
        rating: 4.8,
        reviews: 19,
        image: "assets/products/all-white-boots.jpg",
    },
    {
        id: "p21",
        name: "Black Leather Loafers",
        category: "Shoes",
        price: 3200,
        stock: 14,
        sizes: ["39", "40", "41", "42", "43", "44", "45"],
        colors: ["#1a1a1a"],
        desc: "Smooth black loafers with a chunky commando sole. Slip them on for the office, church or an evening out.",
        rating: 4.8,
        reviews: 34,
        image: "assets/products/loafers-all-black.jpg",
    },
    {
        id: "p25",
        name: "Bow-Detail Women's Loafers",
        category: "Shoes",
        price: 2900,
        stock: 11,
        sizes: ["36", "37", "38", "39", "40", "41"],
        colors: ["#7a1f2b", "#d9b98a", "#1a1a1a"],
        badge: "new",
        desc: "Patent loafers with a gold-tipped bow and a cushioned sole. Comfortable enough for all-day wear, smart enough for work.",
        rating: 4.8,
        reviews: 26,
        image: "assets/products/women-loafer.jpg",
    },
    {
        id: "p26",
        name: "H-Buckle Sandals",
        category: "Shoes",
        price: 2200,
        stock: 10,
        sizes: ["36", "37", "38", "39", "40", "41"],
        colors: ["#c0392b", "#f3eef8", "#d9b98a", "#1a1a1a"],
        desc: "Flat slide sandals with a wide H-cut strap. Easy everyday footwear for warm afternoons and holiday packing.",
        rating: 4.6,
        reviews: 29,
        image: "assets/products/wome-shoes-1.jpg",
    },
    {
        id: "p27",
        name: "Shoulder Bag",
        category: "Accessories",
        price: 3300,
        stock: 9,
        sizes: ["One Size"],
        colors: ["#7a1f2b", "#2f5d8a", "#4a6b4a", "#1a1a1a"],
        badge: "new",
        desc: "Smooth shoulder bag with gold-tone hardware and a roomy lined interior. A compact, polished carry for day or evening.",
        rating: 4.7,
        reviews: 13,
        image: "assets/products/victorias-asthetic-purse.jpg",
    },
    {
        id: "p16",
        name: "Sacred Art Polo & Jeans",
        category: "Men",
        price: 3200,
        oldPrice: 3800,
        stock: 12,
        sizes: ["S", "M", "L", "XL"],
        colors: ["#f0ede8", "#3b6fb5"],
        badge: "sale",
        desc: "Striped-collar cotton polo with straight-leg denim. Laid-back street style that still looks put together.",
        rating: 4.7,
        reviews: 24,
        image: "assets/products/sacred-art-geans-comobo1.jpg",
    },
    {
        id: "p17",
        name: "Old Money Stripe Set",
        category: "Men",
        price: 3650,
        stock: 9,
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["#6b7f6a", "#f3eef8"],
        desc: "Half-zip striped top with matching trousers. Crisp lines and a relaxed fit for family days and Sunday lunches.",
        rating: 4.7,
        reviews: 16,
        image: "assets/products/old-money-men-fit1.jpg",
    },
    {
        id: "p18",
        name: "Winter Denim Set",
        category: "Men",
        price: 4100,
        stock: 10,
        sizes: ["S", "M", "L", "XL"],
        colors: ["#2f5d8a", "#f3eef8"],
        desc: "Sherpa-lined denim jacket with white jeans and a plain tee. Warm, structured and ready for the cold season.",
        rating: 4.6,
        reviews: 12,
        image: "assets/products/winter-style-1.jpg",
    },
    {
        id: "p20",
        name: "Brown Leather Jacket & Jeans",
        category: "Men",
        price: 4600,
        stock: 9,
        sizes: ["S", "M", "L", "XL"],
        colors: ["#4a2c1a", "#5b7fa6"],
        desc: "Buttery brown leather jacket paired with light-wash denim and white sneakers. An easy weekend uniform.",
        rating: 4.7,
        reviews: 18,
        image: "assets/products/brown-lether-jacket-combo.jpg",
    },
    {
        id: "p22",
        name: "Two-Tone Loafers",
        category: "Shoes",
        price: 3400,
        stock: 9,
        sizes: ["39", "40", "41", "42", "43", "44", "45"],
        colors: ["#1a1a1a", "#f3eef8"],
        desc: "Black-and-white leather loafers with a textured finish. A sharp, modern take on a classic formal shoe.",
        rating: 4.6,
        reviews: 22,
        image: "assets/products/loafers-black-white.jpg",
    },
    {
        id: "p23",
        name: "White & Black Brogues",
        category: "Shoes",
        price: 3600,
        stock: 8,
        sizes: ["39", "40", "41", "42", "43", "44", "45"],
        colors: ["#f3eef8", "#1a1a1a"],
        desc: "White leather brogues with black trim and a rugged sole. Detailing that lifts a plain outfit without shouting.",
        rating: 4.5,
        reviews: 11,
        image: "assets/products/loafers-white-black.jpg",
    },
    {
        id: "p24",
        name: "Sacred Art Polo — Black",
        category: "Men",
        price: 3200,
        stock: 10,
        sizes: ["S", "M", "L", "XL"],
        colors: ["#1a1a1a", "#f3eef8"],
        badge: "new",
        desc: "Black Sacred Art polo layered over a striped shirt, paired with white denim. Bold typography, clean lines.",
        rating: 4.7,
        reviews: 20,
        image: "assets/products/sacred-art-geans-black-comobo.jpg",
    },
    {
        id: "p28",
        name: "Sacred Art Polo — Light Denim",
        category: "Men",
        price: 3200,
        stock: 8,
        sizes: ["S", "M", "L", "XL"],
        colors: ["#f0ede8", "#5b7fa6"],
        desc: "Cream Sacred Art polo with striped cuffs, styled with light-wash straight jeans. Fresh and easy to wear.",
        rating: 4.6,
        reviews: 15,
        image: "assets/products/sacred-art-geans-comobo2.jpg",
    },
    {
        id: "p29",
        name: "Sacred Art Polo — Indigo",
        category: "Men",
        price: 3200,
        stock: 9,
        sizes: ["S", "M", "L", "XL"],
        colors: ["#1a1a1a", "#3b6fb5"],
        desc: "Black polo with a checked collar and cuffs, worn with indigo jeans. Smart-casual with a bit of character.",
        rating: 4.6,
        reviews: 17,
        image: "assets/products/sacred-art-geans-comobo3.jpg",
    },
    {
        id: "p30",
        name: "Cream Sacred Art Set",
        category: "Men",
        price: 3400,
        stock: 9,
        sizes: ["S", "M", "L", "XL"],
        colors: ["#f0ede8", "#f3eef8"],
        desc: "Cream Sacred Art top with striped cuffs and white jeans. A clean, tonal look for warmer days.",
        rating: 4.7,
        reviews: 14,
        image: "assets/products/sa.jpg",
    },
    {
        id: "p31",
        name: "Old Money Stripe Set — Maroon",
        category: "Men",
        price: 3650,
        stock: 8,
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["#7a1f2b", "#f3eef8"],
        desc: "Half-zip top in cream and maroon with matching trousers. Polished enough for lunch, relaxed enough for the weekend.",
        rating: 4.7,
        reviews: 13,
        image: "assets/products/old-money-men-fit2.jpg",
    },
    {
        id: "p32",
        name: "Classic Plaid Flannel Shirt",
        category: "Men",
        price: 1950,
        stock: 14,
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["#8b5a2b", "#6b7f6a", "#b02030"],
        badge: "new",
        desc: "Brushed cotton flannel in a classic check, cut for an easy boxy fit. Soft, warm and made for layering.",
        rating: 4.8,
        reviews: 31,
        image: "assets/products/box-shirts.jpg",
    },
];

const SEED_ORDERS = [
    {
        id: "ORD-1001",
        customer: "Wanjiku Mwangi",
        phone: "0712 345 678",
        items: [{ id: "p1", size: "M", color: "#4a6fa5", qty: 1 }],
        total: 2050,
        payment: "M-Pesa",
        fulfilment: "Delivery",
        status: "shipped",
        date: "2026-11-18",
    },
    {
        id: "ORD-1002",
        customer: "Brian Kamau",
        phone: "0722 987 654",
        items: [
            { id: "p7", size: "42", color: "#f0ede8", qty: 1 },
            { id: "p12", size: "M", color: "#8b5a2b", qty: 1 },
        ],
        total: 3950,
        payment: "M-Pesa",
        fulfilment: "Delivery",
        status: "processing",
        date: "2026-11-20",
    },
    {
        id: "ORD-1003",
        customer: "Faith Achieng",
        phone: "0733 456 789",
        items: [{ id: "p4", size: "M", color: "#b02030", qty: 1 }],
        total: 2450,
        payment: "Card",
        fulfilment: "Pickup",
        status: "pending",
        date: "2026-11-22",
    },
    {
        id: "ORD-1004",
        customer: "Peter Njoroge",
        phone: "0700 123 456",
        items: [
            { id: "p8", size: "42", color: "#5c3a21", qty: 1 },
            { id: "p12", size: "L", color: "#1a1a1a", qty: 1 },
        ],
        total: 4750,
        payment: "M-Pesa",
        fulfilment: "Delivery",
        status: "delivered",
        date: "2026-11-10",
    },
];

// ---- Data access layer (localStorage-backed) ----
const STORAGE_KEYS = {
    products: "petson_products",
    orders: "petson_orders",
    cart: "petson_cart",
    user: "petson_user",
};

function loadProducts() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.products);
        if (raw) return JSON.parse(raw);
    } catch (e) {}
    saveProducts(SEED_PRODUCTS);
    return [...SEED_PRODUCTS];
}
function saveProducts(list) {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(list));
}

function loadOrders() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.orders);
        if (raw) return JSON.parse(raw);
    } catch (e) {}
    saveOrders(SEED_ORDERS);
    return [...SEED_ORDERS];
}
function saveOrders(list) {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(list));
}

function getProduct(id) {
    return loadProducts().find((p) => p.id === id);
}

function colorName(hex) {
    const map = {
        "#1a1a1a": "Black",
        "#000000": "Black",
        "#ffffff": "White",
        "#f5f0e6": "Cream",
        "#d4c5b0": "Sand",
        "#4a6fa5": "Denim blue",
        "#5b7fa6": "Light denim",
        "#b5654a": "Terracotta",
        "#b02030": "Red",
        "#f0ede8": "Off-white",
        "#f5f2ea": "Ivory",
        "#2b2b2b": "Charcoal",
        "#5c3a21": "Brown",
        "#2f7fb5": "Blue floral",
        "#1f6f6b": "Teal",
        "#e8a7b0": "Blush pink",
        "#8b5a2b": "Tan",
        "#d9d2c5": "Stone",
        "#4a2c1a": "Brown",
        "#f3eef8": "Off-white",
        "#6b7280": "Grey",
        "#3b6fb5": "Denim blue",
        "#6b7f6a": "Sage",
        "#2f5d8a": "Denim",
        "#d9b98a": "Sand",
        "#7a1f2b": "Burgundy",
        "#c0392b": "Red",
        "#4a6b4a": "Green",
    };
    return map[hex] || hex;
}

const CATEGORY_IMAGE = {
    Men: "assets/products/men-shirt.webp",
    Women: "assets/products/women-dress.webp",
    Shoes: "assets/products/shoes-sneakers.webp",
    Accessories: "assets/products/acc-handbag.webp",
};

function productImage(p) {
    return p.image || CATEGORY_IMAGE[p.category] || "";
}

// Fallback colours/icons if a product photo is missing.
function thumbBg(p) {
    const map = {
        Men: "linear-gradient(135deg,#2a2540,#1a1a2e)",
        Women: "linear-gradient(135deg,#3a2a3a,#2e1a2e)",
        Shoes: "linear-gradient(135deg,#2a3a2a,#1a2e1a)",
        Accessories: "linear-gradient(135deg,#3a2a2a,#2e1a1a)",
    };
    return map[p.category] || "var(--bg-soft)";
}
function thumbIcon(p) {
    const map = { Men: "👔", Women: "👗", Shoes: "👞", Accessories: "👜" };
    return map[p.category] || "📦";
}

// Bump DATA_VERSION whenever the seed catalogue changes, so browsers that
// already have demo data saved pick up the new seed on their next visit.
const DATA_VERSION = "2026-12-08-6";
const DATA_VERSION_KEY = "petson_seed_version";

function refreshSeedIfNeeded() {
    try {
        if (localStorage.getItem(DATA_VERSION_KEY) === DATA_VERSION) return;
        localStorage.setItem(
            STORAGE_KEYS.products,
            JSON.stringify(SEED_PRODUCTS),
        );
        localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(SEED_ORDERS));
        localStorage.removeItem(STORAGE_KEYS.cart);
        localStorage.setItem(DATA_VERSION_KEY, DATA_VERSION);
    } catch (e) {}
}

refreshSeedIfNeeded();
