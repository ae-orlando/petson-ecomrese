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
    reviewCount: 1,
    mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=G49F%2BVGC%20Karatina",
    mapEmbed:
        "https://maps.google.com/maps?q=G49F%2BVGC%20Karatina&z=17&output=embed",
    shippingFee: 200,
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
        stock: 9,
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
        stock: 30,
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
        stock: 11,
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
        stock: 8,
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
        stock: 14,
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
        stock: 40,
        sizes: ["S", "M", "L", "XL"],
        colors: ["#8b5a2b", "#1a1a1a"],
        desc: "Solid full-grain leather belt with a brushed buckle. A simple, durable finishing touch.",
        rating: 4.6,
        reviews: 47,
        image: "assets/products/acc-belt.webp",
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
