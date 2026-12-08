function renderLayout(activePage) {
    const header = document.querySelector("#site-header");
    if (header) {
        header.className = "site-header";
        header.innerHTML = `
      <div class="header-inner container">
        <a href="index.html" class="logo" aria-label="${STORE.name} — home">
          <span class="logo-name">Petson<span class="logo-dot">.</span></span>
          <span class="logo-tag">Clothing &amp; Shoe Palace</span>
        </a>
        <nav class="nav" aria-label="Main navigation">
          <a href="index.html" class="${activePage === "home" ? "active" : ""}">Home</a>
          <a href="shop.html" class="${activePage === "shop" ? "active" : ""}">Shop</a>
          <a href="contact.html" class="${activePage === "contact" ? "active" : ""}">Contact</a>
          <a href="cart.html" class="cart-link ${activePage === "cart" ? "active" : ""}">
            Cart <span class="cart-badge"></span>
          </a>
          <a href="admin.html" class="${activePage === "admin" ? "active" : ""}">Admin</a>
        </nav>
      </div>`;
    }

    // Compact contact-us section shown on every page except the contact page itself.
    if (activePage !== "contact") {
        const footerEl = document.querySelector("#site-footer");
        if (footerEl && !document.querySelector(".contact-band")) {
            const band = document.createElement("section");
            band.className = "contact-band";
            band.innerHTML = `
        <div class="container contact-band-inner">
          <div class="contact-band-copy">
            <span class="eyebrow">Visit us in ${STORE.town}</span>
            <h2>${STORE.name}</h2>
            <p>Plus Code ${STORE.plusCode} · ${STORE.county} · ${STORE.hours} · ${STORE.closed}</p>
            <div class="google-rating">
              <span class="stars" aria-hidden="true">★★★★★</span>
              <span><strong>${STORE.rating}</strong> on Google · ${STORE.reviewCount} review</span>
            </div>
          </div>
          <div class="contact-band-actions">
            <a class="btn btn-primary" href="tel:${STORE.phoneTel}">Call ${STORE.phoneDisplay}</a>
            <a class="btn btn-secondary" href="https://wa.me/${STORE.whatsapp}" target="_blank" rel="noopener">WhatsApp us</a>
            <a class="btn btn-ghost" href="contact.html">Contact page →</a>
          </div>
        </div>`;
            footerEl.parentNode.insertBefore(band, footerEl);
        }
    }

    const footer = document.querySelector("#site-footer");
    if (footer) {
        footer.className = "site-footer";
        footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="logo logo-footer">
              <span class="logo-name">Petson<span class="logo-dot">.</span></span>
              <span class="logo-tag">Clothing &amp; Shoe Palace</span>
            </div>
            <p style="color:var(--muted)">Clothing and shoes for the whole family, right here in ${STORE.town}. Quality pieces, honest prices and friendly service.</p>
            <div class="google-rating">
              <span class="stars" aria-hidden="true">★★★★★</span>
              <span><strong>${STORE.rating}</strong> on Google · ${STORE.reviewCount} review</span>
            </div>
          </div>
          <div>
            <h4>Shop</h4>
            <ul style="list-style:none;padding:0">
              <li><a href="shop.html?cat=Men">Men</a></li>
              <li><a href="shop.html?cat=Women">Women</a></li>
              <li><a href="shop.html?cat=Shoes">Shoes</a></li>
              <li><a href="shop.html?cat=Accessories">Accessories</a></li>
            </ul>
          </div>
          <div>
            <h4>Visit</h4>
            <ul style="list-style:none;padding:0">
              <li>${STORE.town}, ${STORE.county}</li>
              <li>Plus Code ${STORE.plusCode}</li>
              <li>${STORE.hours}</li>
              <li>${STORE.closed}</li>
            </ul>
          </div>
          <div>
            <h4>Help</h4>
            <ul style="list-style:none;padding:0">
              <li><a href="tel:${STORE.phoneTel}">${STORE.phoneDisplay}</a></li>
              <li><a href="https://wa.me/${STORE.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li>
              <li><a href="contact.html">Contact us</a></li>
              <li><a href="contact.html#visit">Delivery &amp; pickup</a></li>
            </ul>
          </div>
        </div>
        <div class="copyright">© 2026 ${STORE.name}. All rights reserved. · Karatina, Nyeri County</div>
      </div>`;
    }
    Cart.updateBadge();
}

// ---------- Toasts ----------
function toast(msg, type = "") {
    let c = document.querySelector(".toast-container");
    if (!c) {
        c = document.createElement("div");
        c.className = "toast-container";
        document.body.appendChild(c);
    }
    const t = document.createElement("div");
    t.className = "toast " + type;
    t.textContent = msg;
    c.appendChild(t);
    setTimeout(() => t.remove(), 3000);
}

// ---------- Modal helpers ----------
function openModal(id) {
    document.getElementById(id)?.classList.add("open");
}
function closeModal(id) {
    document.getElementById(id)?.classList.remove("open");
}

// close on backdrop click
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal-backdrop"))
        e.target.classList.remove("open");
});

// ---------- Stars ----------
function stars(rating) {
    const full = Math.floor(rating);
    let s = "★".repeat(full);
    if (rating - full >= 0.5) s += "½";
    s += "☆".repeat(5 - Math.ceil(rating));
    return s;
}
