renderLayout("home");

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
    return `
    <a href="product.html?id=${p.id}" class="card product-card">
      <div class="product-thumb" style="background:${thumbBg(p)}">${badge}<img src="${productImage(p)}" alt="${p.name}" loading="lazy" /></div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-cat">${p.category}</div>
        <div class="product-price">${formatMoney(p.price)}${oldPrice}</div>
      </div>
    </a>`;
}

const products = loadProducts();
const featured = products
    .filter((p) => p.badge)
    .concat(products.filter((p) => !p.badge))
    .slice(0, 8);
document.getElementById("featured").innerHTML = featured
    .map(productCard)
    .join("");
