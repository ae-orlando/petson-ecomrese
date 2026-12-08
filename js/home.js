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

// Hero image slider — a curated set of real catalogue products.
const HERO_FEATURED_IDS = [
    "p4",
    "p13",
    "p8",
    "p27",
    "p1",
    "p6",
    "p19",
    "p14",
    "p10",
    "p25",
    "p2",
    "p7",
];
const heroProducts = HERO_FEATURED_IDS.map((id) =>
    products.find((p) => p.id === id),
).filter(Boolean);

const heroSlider = document.getElementById("heroSlider");
const heroDots = document.getElementById("heroDots");
if (heroSlider) {
    // Build the slides from the featured products so the markup stays short.
    heroProducts.forEach((product, i) => {
        const src = productImage(product);
        const slide = document.createElement("div");
        slide.className = `hero-slide${i === 0 ? " active" : ""}`;
        slide.innerHTML = `
            <img class="hero-blur" src="${src}" alt="" aria-hidden="true" loading="${i === 0 ? "eager" : "lazy"}" />
            <img class="hero-sharp" src="${src}" alt="${product.name}" loading="${i === 0 ? "eager" : "lazy"}" />`;
        heroSlider.insertBefore(slide, heroDots);
    });

    const slides = [...heroSlider.querySelectorAll(".hero-slide")];
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
    ).matches;
    let index = 0;
    let timer;
    const dots = [];

    function show(next) {
        index = (next + slides.length) % slides.length;
        slides.forEach((slide, i) =>
            slide.classList.toggle("active", i === index),
        );
        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === index);
            dot.setAttribute("aria-selected", i === index ? "true" : "false");
        });
    }

    function start() {
        if (reduceMotion) return;
        stop();
        timer = setInterval(() => show(index + 1), 4000);
    }

    function stop() {
        if (timer) clearInterval(timer);
    }

    if (heroDots) {
        slides.forEach((_, i) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.dataset.slide = String(i);
            dot.setAttribute(
                "aria-label",
                `Show slide ${i + 1} of ${slides.length}`,
            );
            dot.setAttribute("aria-selected", i === 0 ? "true" : "false");
            if (i === 0) dot.classList.add("active");
            dot.addEventListener("click", () => {
                show(i);
                start();
            });
            heroDots.appendChild(dot);
            dots.push(dot);
        });
    }

    heroSlider.addEventListener("mouseenter", stop);
    heroSlider.addEventListener("mouseleave", start);
    heroSlider.addEventListener("focusin", stop);
    heroSlider.addEventListener("focusout", start);
    start();
}
