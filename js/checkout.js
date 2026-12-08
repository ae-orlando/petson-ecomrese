renderLayout("cart");

const root = document.getElementById("checkoutRoot");
const MIN_DELIVERY = STORE.minDeliveryOrder;
const FREE_DELIVERY = STORE.freeShippingThreshold;
let submitting = false;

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
    const lines = items
        .map((i) => {
            const p = products.find((x) => x.id === i.productId);
            return `<div class="summary-row"><span>${p.name} × ${i.qty}</span><span>${formatMoney(p.price * i.qty)}</span></div>`;
        })
        .join("");

    root.innerHTML = `
    <div class="checkout-layout">
      <form id="checkoutForm">
        <div class="card" style="padding:20px;margin-bottom:16px">
          <h3 style="margin-bottom:12px">Contact details</h3>
          <div class="form-row">
            <div class="form-group"><label>First name</label><input class="form-control" required name="first" /></div>
            <div class="form-group"><label>Last name</label><input class="form-control" required name="last" /></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label>Phone (required)</label><input class="form-control" required name="phone" placeholder="07XX XXX XXX" inputmode="tel" /></div>
            <div class="form-group"><label>Email (optional)</label><input type="email" class="form-control" name="email" placeholder="you@example.com" /></div>
          </div>
          <h3 style="margin:18px 0 10px">Fulfilment</h3>
          <div class="choice-grid">
            <label class="choice">
              <input type="radio" name="fulfilment" value="delivery" ${deliverable ? "checked" : "disabled"} />
              <strong>Delivery</strong>
              <span>Karatina town · ${formatMoney(STORE.shippingFee)} (free over ${formatMoney(FREE_DELIVERY)})</span>
            </label>
            <label class="choice">
              <input type="radio" name="fulfilment" value="pickup" ${deliverable ? "" : "checked"} />
              <strong>Pickup</strong>
              <span>Collect at our shop in Karatina · free</span>
            </label>
          </div>
          ${!deliverable ? `<p class="form-hint" style="margin-top:8px">Delivery is available on orders of ${formatMoney(MIN_DELIVERY)} or more. Choose free pickup, or add more items to your cart.</p>` : ""}
          <div id="deliveryFields">
            <div class="form-row">
              <div class="form-group"><label>Town</label><input class="form-control" name="town" value="Karatina" required /></div>
              <div class="form-group"><label>Delivery address / landmark</label><input class="form-control" name="address" placeholder="e.g. near Karatina market" required /></div>
            </div>
          </div>
          <div class="form-group" style="margin-bottom:0"><label>Order notes (optional)</label><textarea class="form-control" name="notes" rows="2" placeholder="Sizes, delivery instructions..."></textarea></div>
        </div>
        <div class="card" style="padding:20px">
          <h3 style="margin-bottom:10px">Payment</h3>
          <div class="choice-grid">
            <label class="choice">
              <input type="radio" name="payment" value="mpesa" checked />
              <strong>M-Pesa</strong>
              <span>Pay from your phone</span>
            </label>
            <label class="choice">
              <input type="radio" name="payment" value="card" />
              <strong>Card</strong>
              <span>Visa or Mastercard</span>
            </label>
          </div>
          <div id="mpesaFields" class="payment-fields">
            <div class="form-group"><label>M-Pesa phone number</label><input class="form-control" name="mpesaPhone" placeholder="07XX XXX XXX" inputmode="tel" required /></div>
            <p class="form-hint">You will receive an M-Pesa prompt on this number. This is a demo store — no real payment is taken.</p>
          </div>
          <div id="cardFields" class="payment-fields" hidden>
            <div class="form-group"><label>Card number</label><input class="form-control" placeholder="4242 4242 4242 4242" name="card" required /></div>
            <div class="form-row">
              <div class="form-group"><label>Expiry</label><input class="form-control" placeholder="MM/YY" name="exp" required /></div>
              <div class="form-group"><label>CVC</label><input class="form-control" placeholder="123" name="cvc" required /></div>
            </div>
          </div>
          <button type="submit" id="placeBtn" class="btn btn-primary btn-lg" style="width:100%;margin-top:8px">Place order · ${formatMoney(subtotal + (deliverable ? deliveryFee(subtotal) : 0))}</button>
        </div>
      </form>
      <div class="summary-card">
        <h3 style="margin-bottom:12px">Order summary</h3>
        ${lines}
        <div class="summary-row" style="margin-top:8px"><span>Subtotal</span><span id="sumSubtotal">${formatMoney(subtotal)}</span></div>
        <div class="summary-row"><span id="sumFulfilmentLabel">${deliverable ? "Delivery" : "Pickup"}</span><span id="sumShipping">${deliverable && deliveryFee(subtotal) > 0 ? formatMoney(deliveryFee(subtotal)) : "Free"}</span></div>
        <div class="summary-row total"><span>Total</span><span id="sumTotal">${formatMoney(subtotal + (deliverable ? deliveryFee(subtotal) : 0))}</span></div>
        <p class="form-hint" style="margin-top:12px">Pickup is free. Delivery within Karatina costs ${formatMoney(STORE.shippingFee)} on orders of ${formatMoney(MIN_DELIVERY)} or more, and is free over ${formatMoney(FREE_DELIVERY)}.</p>
      </div>
    </div>`;

    const form = document.getElementById("checkoutForm");
    const deliveryFields = document.getElementById("deliveryFields");
    const mpesaFields = document.getElementById("mpesaFields");
    const cardFields = document.getElementById("cardFields");
    const placeBtn = document.getElementById("placeBtn");

    const fulfilment = () =>
        form.querySelector('input[name="fulfilment"]:checked').value;
    const payment = () =>
        form.querySelector('input[name="payment"]:checked').value;

    function updateTotals() {
        const isPickup = fulfilment() === "pickup" || !deliverable;
        const shipping = isPickup ? 0 : deliveryFee(subtotal);
        const total = subtotal + shipping;
        document.getElementById("sumFulfilmentLabel").textContent = isPickup
            ? "Pickup"
            : "Delivery";
        document.getElementById("sumShipping").textContent = isPickup
            ? "Free"
            : shipping === 0
              ? "Free"
              : formatMoney(shipping);
        document.getElementById("sumTotal").textContent = formatMoney(total);
        placeBtn.textContent = `Place order · ${formatMoney(total)}`;
    }

    function syncFulfilment() {
        const isDelivery = fulfilment() === "delivery" && deliverable;
        deliveryFields.hidden = !isDelivery;
        deliveryFields
            .querySelectorAll("input")
            .forEach((i) => (i.disabled = !isDelivery));
        updateTotals();
    }

    function syncPayment() {
        const isMpesa = payment() === "mpesa";
        mpesaFields.hidden = !isMpesa;
        mpesaFields
            .querySelectorAll("input")
            .forEach((i) => (i.disabled = !isMpesa));
        cardFields.hidden = isMpesa;
        cardFields
            .querySelectorAll("input")
            .forEach((i) => (i.disabled = isMpesa));
    }

    form
        .querySelectorAll('input[name="fulfilment"]')
        .forEach((r) => r.addEventListener("change", syncFulfilment));
    form
        .querySelectorAll('input[name="payment"]')
        .forEach((r) => r.addEventListener("change", syncPayment));
    syncFulfilment();
    syncPayment();

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (submitting) return;
        const fd = new FormData(form);
        const method = payment();
        const isDelivery = fulfilment() === "delivery" && deliverable;
        const phone = String(fd.get("phone")).trim();

        if (method === "mpesa") {
            const mpesaPhone = String(fd.get("mpesaPhone")).trim();
            if (mpesaPhone.replace(/\D/g, "").length < 9) {
                toast("Enter a valid M-Pesa phone number", "error");
                return;
            }
            submitting = true;
            placeBtn.disabled = true;
            placeBtn.innerHTML =
                '<span class="spinner" style="width:18px;height:18px;border-width:2px"></span> Sending M-Pesa request…';
            toast(`M-Pesa request sent to ${mpesaPhone}. Enter your PIN to confirm.`, "success");
            setTimeout(() => {
                completeOrder(fd, method, isDelivery, phone);
            }, 1600);
        } else {
            submitting = true;
            placeBtn.disabled = true;
            completeOrder(fd, method, isDelivery, phone);
        }
    });
}

function completeOrder(fd, method, isDelivery, phone) {
    const items = Cart.get();
    const orders = loadOrders();
    const subtotal = Cart.subtotal();
    const delivery = isDelivery && canDeliver(subtotal);
    const shipping = delivery ? deliveryFee(subtotal) : 0;
    const total = subtotal + shipping;
    const newOrder = {
        id: "ORD-" + (1000 + orders.length + 1),
        customer: `${fd.get("first")} ${fd.get("last")}`.trim(),
        phone,
        email: fd.get("email") || "",
        items: items.map((i) => ({ ...i })),
        subtotal,
        shipping,
        total,
        payment: method === "mpesa" ? "M-Pesa" : "Card",
        fulfilment: delivery ? "Delivery" : "Pickup",
        notes: fd.get("notes") || "",
        status: "pending",
        date: new Date().toISOString().slice(0, 10),
    };
    orders.unshift(newOrder);
    saveOrders(orders);

    // decrement stock
    const prods = loadProducts();
    items.forEach((i) => {
        const p = prods.find((x) => x.id === i.productId);
        if (p) p.stock = Math.max(0, p.stock - i.qty);
    });
    saveProducts(prods);

    Cart.clear();
    document.getElementById("orderNum").textContent = newOrder.id;
    document.getElementById("orderNote").textContent = delivery
        ? `We will call or WhatsApp you on ${phone} to confirm delivery within Karatina.`
        : `We will call or WhatsApp you on ${phone} when your order is ready for pickup at the shop.`;
    openModal("successModal");
}

render();
