const Cart = {
    key: STORAGE_KEYS.cart,
    get() {
        try {
            return JSON.parse(localStorage.getItem(this.key)) || [];
        } catch (e) {
            return [];
        }
    },
    save(items) {
        localStorage.setItem(this.key, JSON.stringify(items));
        this.updateBadge();
    },
    add(productId, size, color, qty = 1) {
        const items = this.get();
        const existing = items.find(
            (i) =>
                i.productId === productId &&
                i.size === size &&
                i.color === color,
        );
        if (existing) existing.qty += qty;
        else items.push({ productId, size, color, qty });
        this.save(items);
    },
    update(productId, size, color, qty) {
        const items = this.get();
        const it = items.find(
            (i) =>
                i.productId === productId &&
                i.size === size &&
                i.color === color,
        );
        if (!it) return;
        if (qty <= 0) this.remove(productId, size, color);
        else {
            it.qty = qty;
            this.save(items);
        }
    },
    remove(productId, size, color) {
        const items = this.get().filter(
            (i) =>
                !(
                    i.productId === productId &&
                    i.size === size &&
                    i.color === color
                ),
        );
        this.save(items);
    },
    clear() {
        this.save([]);
    },
    count() {
        return this.get().reduce((s, i) => s + i.qty, 0);
    },
    subtotal() {
        const products = loadProducts();
        return this.get().reduce((s, i) => {
            const p = products.find((x) => x.id === i.productId);
            return s + (p ? p.price * i.qty : 0);
        }, 0);
    },
    updateBadge() {
        const badge = document.querySelector(".cart-badge");
        if (!badge) return;
        const c = this.count();
        badge.textContent = c;
        badge.classList.toggle("show", c > 0);
    },
};

function formatMoney(n) {
    return (
        "KSh " +
        new Intl.NumberFormat("en-KE", {
            maximumFractionDigits: 0,
        }).format(n)
    );
}

// Delivery is only offered from the minimum order value upwards.
function canDeliver(subtotal) {
    return subtotal >= STORE.minDeliveryOrder;
}

// Delivery is free above the threshold, otherwise a flat town-wide fee.
function deliveryFee(subtotal) {
    if (!canDeliver(subtotal)) return 0;
    return subtotal >= STORE.freeShippingThreshold ? 0 : STORE.shippingFee;
}
