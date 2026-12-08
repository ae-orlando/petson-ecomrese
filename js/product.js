renderLayout("shop");

const params = new URLSearchParams(location.search);
const id = params.get("id");
const p = id ? getProduct(id) : null;
const container = document.getElementById("pd");

if (!p) {
    container.innerHTML =
        '<div class="empty"><div class="icon">😕</div><p>Product not found.</p><a href="shop.html" class="btn btn-primary" style="margin-top:12px">Back to shop</a></div>';
} else {
    let selectedSize = p.sizes[0];
    let selectedColor = p.colors[0];
    let qty = 1;

    function render() {
        const stock = p.stock;
        const stockClass =
            stock <= 0 ? "out-stock" : stock < 8 ? "low-stock" : "in-stock";
        const stockText =
            stock <= 0
                ? "Out of stock"
                : stock < 8
                  ? `Only ${stock} left`
                  : "In stock";
        const sizes = p.sizes
            .map(
                (s) =>
                    `<button class="size-btn ${s === selectedSize ? "active" : ""}" data-size="${s}" ${stock <= 0 ? "disabled" : ""}>${s}</button>`,
            )
            .join("");
        const colors = p.colors
            .map(
                (c) =>
                    `<button class="color-btn ${c === selectedColor ? "active" : ""}" data-color="${c}" style="background:${c}" title="${colorName(c)}" ${stock <= 0 ? "disabled" : ""}></button>`,
            )
            .join("");
        const oldPrice = p.oldPrice
            ? `<span class="old">${formatMoney(p.oldPrice)}</span>`
            : "";
        const badge =
            p.badge === "new"
                ? '<span class="badge badge-new">New</span>'
                : p.badge === "sale"
                  ? '<span class="badge badge-sale">Sale</span>'
                  : "";
        container.innerHTML = `
      <div style="color:var(--muted);font-size:.85rem;margin-bottom:18px">
        <a href="shop.html">Shop</a> / <a href="shop.html?cat=${p.category}">${p.category}</a> / <span>${p.name}</span>
      </div>
      <div class="pd-layout">
        <div class="pd-gallery">
          <div class="pd-main" style="background:${thumbBg(p)}">
            <img src="${productImage(p)}" alt="${p.name}" />
          </div>
        </div>
        <div>
          <div style="margin-bottom:8px">${badge}</div>
          <h1>${p.name}</h1>
          <div style="color:var(--muted);margin-bottom:8px">${p.category} · <span style="color:var(--accent-2)">${stars(p.rating)}</span> ${p.rating} (${p.reviews} reviews)</div>
          <div class="product-price" style="font-size:1.5rem;margin-bottom:12px">${formatMoney(p.price)}${oldPrice}</div>
          <p style="color:var(--muted)">${p.desc}</p>
          <div class="stock-line ${stockClass}">${stockText}</div>
          <div class="option-group">
            <h4>Size</h4>
            <div class="size-btns">${sizes}</div>
          </div>
          <div class="option-group">
            <h4>Colour</h4>
            <div class="color-btns">${colors}</div>
          </div>
          <div class="option-group">
            <h4>Quantity</h4>
            <div class="qty-control">
              <button id="qminus">−</button>
              <span id="qval">${qty}</span>
              <button id="qplus">+</button>
            </div>
          </div>
          <div style="display:flex;gap:12px;margin-top:20px;flex-wrap:wrap">
            <button id="addBtn" class="btn btn-primary btn-lg" ${stock <= 0 ? "disabled" : ""}>Add to cart</button>
            <a href="cart.html" class="btn btn-secondary btn-lg">View cart</a>
          </div>
          <p class="form-hint" style="margin-top:14px">Prefer to try it on? Visit us in Karatina — Plus Code G49F+VGC, Mon–Sat 8:00 AM – 6:00 PM.</p>
        </div>
      </div>

      <section style="margin-top:60px">
        <h2 class="section-title">You may also like</h2>
        <div id="related" class="grid grid-4" style="margin-top:16px"></div>
      </section>
    `;
        bindEvents();
        renderRelated();
    }

    function bindEvents() {
        document.querySelectorAll(".size-btn").forEach((b) =>
            b.addEventListener("click", () => {
                selectedSize = b.dataset.size;
                render();
            }),
        );
        document.querySelectorAll(".color-btn").forEach((b) =>
            b.addEventListener("click", () => {
                selectedColor = b.dataset.color;
                render();
            }),
        );
        document.getElementById("qminus").addEventListener("click", () => {
            if (qty > 1) {
                qty--;
                render();
            }
        });
        document.getElementById("qplus").addEventListener("click", () => {
            if (qty < p.stock) {
                qty++;
                render();
            }
        });
        document.getElementById("addBtn").addEventListener("click", () => {
            Cart.add(p.id, selectedSize, selectedColor, qty);
            toast(`${p.name} added to cart`, "success");
        });
    }

    function renderRelated() {
        const rel = loadProducts()
            .filter((x) => x.category === p.category && x.id !== p.id)
            .slice(0, 4);
        document.getElementById("related").innerHTML = rel
            .map((pp) => {
                const oldPrice = pp.oldPrice
                    ? `<span class="old">${formatMoney(pp.oldPrice)}</span>`
                    : "";
                return `<a href="product.html?id=${pp.id}" class="card product-card">
        <div class="product-thumb" style="background:${thumbBg(pp)}"><img src="${productImage(pp)}" alt="${pp.name}" loading="lazy" /></div>
        <div class="product-info"><div class="product-name">${pp.name}</div><div class="product-price">${formatMoney(pp.price)}${oldPrice}</div></div>
      </a>`;
            })
            .join("");
    }

    render();
}
