# Petson Clothing & Shoe Palace — E-Commerce Web App

A single-vendor e-commerce storefront for **Petson Clothing & Shoe Palace**, a clothing and shoe shop in Karatina, Nyeri County, Kenya. Built with plain HTML, CSS and JavaScript. Frontend-only, with mock data persisted in `localStorage`.

## Business need

Petson Clothing & Shoe Palace is a physical shop in Karatina with no official website, email address or social media presence. Customers can only find the shop by walking in or asking around, and there is no way to browse stock, check prices or reserve items before travelling to town.

This website gives the business:

- A searchable online catalogue of clothing, shoes and accessories with KES prices.
- A simple cart and checkout flow with **M-Pesa or card** (mock) and **delivery or free shop pickup**.
- A contact page with phone, WhatsApp, opening hours and a Google Maps location (Plus Code `G49F+VGC`).
- An admin dashboard for managing products, stock and orders.

## Pages

1. `index.html` — Home (hero, categories, featured products, shop visit banner)
2. `shop.html` — Product listing with search, category filter, sort and max-price filter
3. `product.html` — Product detail (size/colour, stock, add to cart)
4. `cart.html` — Shopping cart with delivery estimate
5. `checkout.html` — Contact details, delivery/pickup, M-Pesa/card payment (mock)
6. `contact.html` — Phone, WhatsApp, location, opening hours, enquiry form, map
7. `admin.html` — Admin dashboard (products, orders, inventory)

Every page includes a contact-us footer with the phone number, WhatsApp link, location, opening hours and Google rating.

## Run

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Shop details

- **Location:** Karatina, Nyeri County — Google Plus Code `G49F+VGC`
- **Phone / WhatsApp:** +254 115 115039 (local: 0115 115039)
- **Hours:** Monday–Saturday, 8:00 AM – 6:00 PM; Sunday closed
- **Google rating:** 5.0 on Google
- **Email / social media:** none listed — the contact form sends via WhatsApp

## Admin credentials

Username: `admin` · Password: `petson123`

## Notes

- Cart, orders and product edits persist in `localStorage` under `petson_*` keys. Clear site data to reset to the seed catalogue.
- Seed data is versioned (`petson_seed_version`). Bump `DATA_VERSION` in `js/data.js` to push a fresh demo catalogue to returning browsers.
- The seed catalogue deliberately includes low-stock items and one out-of-stock item so the storefront and admin stock flags can be tested.
- Prices are in Kenyan shillings and formatted with `Intl.NumberFormat("en-KE")`.
- Delivery is KSh 200 within Karatina on orders of KSh 2,000 or more, free on orders over KSh 5,000. Shop pickup is always free.
- Payments are simulated — no real M-Pesa or card transaction takes place.
- No build step or dependencies.

## Images

Product photos were sourced from [Unsplash](https://unsplash.com) (free to use under the Unsplash License) and downloaded locally into `assets/products/` so the site works offline. Additional product photos for the jackets, sets, boots, loafers, sandals and shoulder bag were supplied locally. Three photos are intentionally left out of the seed catalogue so you can demonstrate the admin "Add product" flow: `polo.jpg`, `boots.jpg` and `loafers-shiny.jpg`. Shop photos in `assets/` were supplied by the business. Replace any product image by dropping a new file into `assets/products/` and updating the `image` field in `js/data.js`.

Photo IDs used (Unsplash):

| Product | Unsplash photo |
| --- | --- |
| Men's shirt | `1596755094514-f87e34085b2c` |
| Men's jeans | `1582552938357-32b906df40cb` |
| Men's jacket | `1591047139829-d91aecb6caea` |
| Women's dress | `1572804013309-59a88b7e92f1` |
| Women's skirt | `1582142306909-195724d33ffc` |
| Women's blouse | `1564257631407-4deb1f99d992` |
| Sneakers | `1560769629-975ec94e6a86` |
| Official shoes | `1449505278894-297fdb3edbc1` |
| Heels | `1543163521-1bf539c55dd2` |
| Handbag | `1594223274512-ad4803739b7c` |
| Clutch | `1566150905458-1bf1fc113f0d` |
| Belt | `1624222247344-550fb60583dc` |
