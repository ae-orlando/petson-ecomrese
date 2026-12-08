renderLayout("cart");

const root = document.getElementById("cartRoot");

function render() {
    const items = Cart.get();
    const products = loadProducts();
    if (!items.length) {
        root.innerHTML =
            '<div class="empty"><div class="icon">🛒</div><p>Your cart is empty.</p><a href="shop.html" class="btn btn-primary" style="margin-top:12px">Continue shopping</a></div>';
        return;
    }
    const subtotal = Cart.subtotal();
    const deliverable = canDeliver(subtotal);
    const shipping = deliveryFee(subtotal);
    const total = subtotal + shipping;
    const lines = items
        .map((i) => {
            const p = products.find((x) => x.id === i.productId);
            if (!p) return "";
            return `
      <div class="cart-item">
        <div class="cart-item-thumb" style="background:${thumbBg(p)}"><img src="${productImage(p)}" alt="${p.name}" loading="lazy" /></div>
        <div>
          <div style="font-weight:600">${p.name}</div>
          <div style="color:var(--muted);font-size:.85rem">Size: ${i.size} · Colour: ${colorName(i.color)}</div>
          <div style="color:var(--accent-2);font-weight:600;margin-top:4px">${formatMoney(p.price)}</div>
        </div>
        <div style="text-align:right">
          <div class="qty-control" style="margin-bottom:8px">
            <button data-act="dec" data-id="${i.productId}" data-size="${i.size}" data-color="${i.color}">−</button>
            <span>${i.qty}</span>
            <button data-act="inc" data-id="${i.productId}" data-size="${i.size}" data-color="${i.color}">+</button>
          </div>
          <div style="font-weight:600;margin-bottom:6px">${formatMoney(p.price * i.qty)}</div>
          <button class="btn btn-ghost btn-sm" data-act="rm" data-id="${i.productId}" data-size="${i.size}" data-color="${i.color}">Remove</button>
        </div>
      </div>`;
        })
        .join("");

    root.innerHTML = `
    <div class="cart-layout">
      <div>${lines}</div>
      <div class="summary-card">
        <h3 style="margin-bottom:12px">Order summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>${formatMoney(subtotal)}</span></div>
        <div class="summary-row"><span>Delivery</span><span>${!deliverable ? "Pickup only" : shipping === 0 ? "Free" : formatMoney(shipping)}</span></div>
        ${!deliverable ? `<div style="font-size:.8rem;color:var(--muted);margin-bottom:8px">Delivery is available on orders of ${formatMoney(STORE.minDeliveryOrder)} or more. Choose free pickup at checkout.</div>` : ""}
        <div class="summary-row total"><span>Total</span><span>${formatMoney(total)}</span></div>
        <a href="checkout.html" class="btn btn-primary btn-lg" style="width:100%;margin-top:12px">Proceed to checkout</a>
        <a href="shop.html" class="btn btn-ghost" style="width:100%;margin-top:8px">Continue shopping</a>
        <p class="form-hint" style="margin-top:12px">Delivery within Karatina is ${formatMoney(STORE.shippingFee)} on orders over ${formatMoney(STORE.minDeliveryOrder)}. Pickup at the shop is always free.</p>
      </div>
    </div>`;

    root.querySelectorAll("[data-act]").forEach((b) =>
        b.addEventListener("click", () => {
            const { id, size, color, act } = b.dataset;
            const item = Cart.get().find(
                (i) =>
                    i.productId === id && i.size === size && i.color === color,
            );
            if (!item) return;
            if (act === "inc") {
                const prod = products.find((x) => x.id === id);
                if (!prod || item.qty < prod.stock)
                    Cart.update(id, size, color, item.qty + 1);
            } else if (act === "dec")
                Cart.update(id, size, color, item.qty - 1);
            else if (act === "rm") Cart.remove(id, size, color);
            render();
        }),
    );
}

render();
