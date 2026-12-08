renderLayout("shop");

const grid = document.getElementById("grid");
const countEl = document.getElementById("count");
const empty = document.getElementById("empty");
const priceInput = document.getElementById("price");
const priceVal = document.getElementById("priceVal");

function productCard(p) {
    const badge =
        p.badge === "new"
            ? '<span class="badge badge-new">New</span>'
            : p.badge === "sale"
              ? '<span class="badge badge-sale">Sale</span>'
              : "";
    const oldPrice = p.oldPrice
        ? `<span class="old">${formatMoney(p.oldPrice)}</span>`
        : "";
    const stockBadge =
        p.stock <= 0
            ? '<span class="badge badge-out" style="margin-left:6px">Out of stock</span>'
            : p.stock < 8
              ? `<span class="badge badge-low" style="margin-left:6px">Only ${p.stock} left</span>`
              : "";
    return `
    <a href="product.html?id=${p.id}" class="card product-card">
      <div class="product-thumb" style="background:${thumbBg(p)}">${badge}${stockBadge}<img src="${productImage(p)}" alt="${p.name}" loading="lazy" /></div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-cat">${p.category}</div>
        <div class="product-price">${formatMoney(p.price)}${oldPrice}</div>
      </div>
    </a>`;
}

function applyFilters() {
    const q = document.getElementById("search").value.toLowerCase();
    const cat = document.getElementById("cat").value;
    const sort = document.getElementById("sort").value;
    const maxPrice = +priceInput.value;
    priceVal.textContent = `Up to ${formatMoney(maxPrice)}`;

    let list = loadProducts().filter(
        (p) =>
            (!q ||
                p.name.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q)) &&
            (!cat || p.category === cat) &&
            p.price <= maxPrice,
    );

    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

    grid.innerHTML = list.map(productCard).join("");
    countEl.textContent = `${list.length} product${list.length !== 1 ? "s" : ""}`;
    empty.style.display = list.length ? "none" : "block";
}

const initCat = new URLSearchParams(location.search).get("cat");
if (initCat) document.getElementById("cat").value = initCat;

["search", "cat", "sort", "price"].forEach((id) =>
    document.getElementById(id).addEventListener("input", applyFilters),
);
document.getElementById("resetFilters").addEventListener("click", () => {
    document.getElementById("search").value = "";
    document.getElementById("cat").value = "";
    document.getElementById("sort").value = "featured";
    priceInput.value = 5000;
    history.replaceState(null, "", location.pathname);
    applyFilters();
});
applyFilters();
