renderLayout("admin");

const loginView = document.getElementById("loginView");
const adminView = document.getElementById("adminView");

const DEFAULT_COLORS = {
    Men: ["#1a1a1a", "#4a6fa5"],
    Women: ["#1a1a1a", "#b02030"],
    Shoes: ["#1a1a1a", "#5c3a21"],
    Accessories: ["#1a1a1a", "#8b5a2b"],
};

function checkAuth() {
    return localStorage.getItem(STORAGE_KEYS.user) === "admin";
}

document.getElementById("loginBtn").addEventListener("click", () => {
    const u = document.getElementById("u").value.trim();
    const pw = document.getElementById("pw").value;
    if (u === "admin" && pw === "petson123") {
        localStorage.setItem(STORAGE_KEYS.user, "admin");
        showAdmin();
    } else {
        document.getElementById("loginErr").style.display = "block";
    }
});

document.getElementById("logoutBtn").addEventListener("click", (e) => {
    e.preventDefault();
    localStorage.removeItem(STORAGE_KEYS.user);
    location.reload();
});

function showAdmin() {
    loginView.style.display = "none";
    adminView.style.display = "block";
    renderOverview();
    renderProducts();
    renderOrders();
    renderInventory();
}

// sidebar nav
document.querySelectorAll(".admin-sidebar a[data-panel]").forEach((a) => {
    a.addEventListener("click", (e) => {
        e.preventDefault();
        document
            .querySelectorAll(".admin-sidebar a")
            .forEach((x) => x.classList.remove("active"));
        a.classList.add("active");
        document
            .querySelectorAll(".admin-panel")
            .forEach((p) => p.classList.remove("active"));
        document
            .getElementById("panel-" + a.dataset.panel)
            .classList.add("active");
    });
});

function renderOverview() {
    const products = loadProducts();
    const orders = loadOrders();
    const revenue = orders.reduce((s, o) => s + o.total, 0);
    const lowStock = products.filter((p) => p.stock < 8).length;
    document.getElementById("panel-overview").innerHTML = `
    <div class="stat-grid">
      <div class="stat-card"><div class="label">Products</div><div class="value">${products.length}</div></div>
      <div class="stat-card"><div class="label">Orders</div><div class="value">${orders.length}</div></div>
      <div class="stat-card"><div class="label">Revenue</div><div class="value">${formatMoney(revenue)}</div></div>
      <div class="stat-card"><div class="label">Low stock</div><div class="value">${lowStock}</div></div>
    </div>
    <div class="card" style="padding:20px">
      <h3 style="margin-bottom:12px">Recent orders</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Order</th><th>Customer</th><th>Phone</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>
            ${orders
                .slice(0, 5)
                .map(
                    (o) => `<tr>
              <td>${o.id}</td><td>${o.customer}</td><td>${o.phone || "—"}</td><td>${formatMoney(o.total)}</td>
              <td><span class="status status-${o.status}">${o.status}</span></td><td>${o.date}</td>
            </tr>`,
                )
                .join("")}
          </tbody>
        </table>
      </div>
    </div>`;
}

function renderProducts() {
    const products = loadProducts();
    document.getElementById("panel-products").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
      <h3 style="margin:0">Products (${products.length})</h3>
      <button id="addProductBtn" class="btn btn-primary btn-sm">+ Add product</button>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
        <tbody>
          ${products
              .map(
                  (p) => `<tr>
            <td><div style="display:flex;align-items:center;gap:10px"><img class="thumb-sm" src="${productImage(p)}" alt="" loading="lazy" />${p.name}</div></td>
            <td>${p.category}</td><td>${formatMoney(p.price)}</td>
            <td>${p.stock <= 0 ? '<span class="badge badge-out">0</span>' : p.stock < 8 ? `<span class="badge badge-low">${p.stock}</span>` : p.stock}</td>
            <td>
              <button class="btn btn-ghost btn-sm" data-edit="${p.id}">Edit</button>
              <button class="btn btn-danger btn-sm" data-del="${p.id}">Delete</button>
            </td>
          </tr>`,
              )
              .join("")}
        </tbody>
      </table>
    </div>`;

    document
        .getElementById("addProductBtn")
        .addEventListener("click", () => openProductModal());
    document
        .querySelectorAll("[data-edit]")
        .forEach((b) =>
            b.addEventListener("click", () => openProductModal(b.dataset.edit)),
        );
    document.querySelectorAll("[data-del]").forEach((b) =>
        b.addEventListener("click", () => {
            if (!confirm("Delete this product?")) return;
            const list = loadProducts().filter((p) => p.id !== b.dataset.del);
            saveProducts(list);
            renderProducts();
            renderOverview();
            renderInventory();
            toast("Product deleted", "success");
        }),
    );
}

function openProductModal(editId) {
    const form = document.getElementById("productForm");
    form.reset();
    document.getElementById("modalTitle").textContent = editId
        ? "Edit product"
        : "Add product";
    if (editId) {
        const p = getProduct(editId);
        form.id.value = p.id;
        form.name.value = p.name;
        form.category.value = p.category;
        form.price.value = p.price;
        form.stock.value = p.stock;
        form.oldPrice.value = p.oldPrice || "";
        form.sizes.value = p.sizes.join(",");
        form.image.value = p.image || "";
        form.desc.value = p.desc || "";
    } else {
        form.id.value = "";
    }
    openModal("productModal");
}

document.getElementById("productForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    const list = loadProducts();
    const category = f.category.value;
    const data = {
        id: f.id.value || "p" + Date.now(),
        name: f.name.value.trim(),
        category,
        price: parseFloat(f.price.value),
        stock: parseInt(f.stock.value, 10),
        oldPrice: f.oldPrice.value ? parseFloat(f.oldPrice.value) : null,
        sizes: f.sizes.value
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
        colors: DEFAULT_COLORS[category] || ["#1a1a1a"],
        image: f.image.value.trim() || CATEGORY_IMAGE[category] || "",
        desc: f.desc.value.trim(),
        rating: 4.5,
        reviews: 0,
        badge: null,
    };
    if (f.id.value) {
        const idx = list.findIndex((p) => p.id === f.id.value);
        if (idx >= 0) {
            data.colors = list[idx].colors;
            data.badge = list[idx].badge;
            data.rating = list[idx].rating;
            data.reviews = list[idx].reviews;
            list[idx] = data;
        }
    } else {
        list.push(data);
    }
    saveProducts(list);
    closeModal("productModal");
    renderProducts();
    renderOverview();
    renderInventory();
    toast("Product saved", "success");
});

function renderOrders() {
    const orders = loadOrders();
    document.getElementById("panel-orders").innerHTML = `
    <h3 style="margin-bottom:12px">Orders (${orders.length})</h3>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Order</th><th>Customer</th><th>Phone</th><th>Items</th><th>Total</th><th>Payment</th><th>Fulfilment</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          ${orders
              .map(
                  (o) => `<tr>
            <td>${o.id}</td><td>${o.customer}</td><td>${o.phone || "—"}</td>
            <td>${o.items.reduce((s, i) => s + i.qty, 0)}</td><td>${formatMoney(o.total)}</td>
            <td>${o.payment || "—"}</td><td>${o.fulfilment || "—"}</td>
            <td><span class="status status-${o.status}">${o.status}</span></td>
            <td>
              <select data-order="${o.id}" class="form-control" style="width:130px;padding:4px">
                <option value="pending" ${o.status === "pending" ? "selected" : ""}>Pending</option>
                <option value="processing" ${o.status === "processing" ? "selected" : ""}>Processing</option>
                <option value="shipped" ${o.status === "shipped" ? "selected" : ""}>Shipped</option>
                <option value="delivered" ${o.status === "delivered" ? "selected" : ""}>Delivered</option>
              </select>
            </td>
          </tr>`,
              )
              .join("")}
        </tbody>
      </table>
    </div>`;
    document.querySelectorAll("[data-order]").forEach((s) =>
        s.addEventListener("change", () => {
            const orders = loadOrders();
            const o = orders.find((x) => x.id === s.dataset.order);
            if (o) {
                o.status = s.value;
                saveOrders(orders);
                renderOverview();
                toast("Order updated", "success");
            }
        }),
    );
}

function renderInventory() {
    const products = loadProducts();
    document.getElementById("panel-inventory").innerHTML = `
    <h3 style="margin-bottom:12px">Inventory</h3>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Product</th><th>Category</th><th>Stock</th><th>Status</th><th>Adjust</th></tr></thead>
        <tbody>
          ${products
              .map(
                  (p) => `<tr>
            <td>${p.name}</td><td>${p.category}</td><td>${p.stock}</td>
            <td>${p.stock <= 0 ? '<span class="badge badge-out">Out</span>' : p.stock < 8 ? '<span class="badge badge-low">Low</span>' : '<span class="badge badge-new">OK</span>'}</td>
            <td>
              <button class="btn btn-ghost btn-sm" data-inv="${p.id}" data-delta="-1">−</button>
              <button class="btn btn-ghost btn-sm" data-inv="${p.id}" data-delta="1">+</button>
            </td>
          </tr>`,
              )
              .join("")}
        </tbody>
      </table>
    </div>`;
    document.querySelectorAll("[data-inv]").forEach((b) =>
        b.addEventListener("click", () => {
            const list = loadProducts();
            const p = list.find((x) => x.id === b.dataset.inv);
            if (p) {
                p.stock = Math.max(0, p.stock + parseInt(b.dataset.delta, 10));
                saveProducts(list);
                renderInventory();
                renderProducts();
                renderOverview();
            }
        }),
    );
}

if (checkAuth()) showAdmin();
