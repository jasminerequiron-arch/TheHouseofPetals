# TheHouseofPetals

## The House of Petals

A handmade flower storefront for satin ribbon and fuzzy-wire bouquets. The frontend is plain HTML, CSS, and JavaScript for GitHub Pages; checkout orders are sent to a separate Express API, which runs the order calculations and inventory checks in COBOL.

## 1. What is included

- `index.html` — homepage and collection highlights
- `shop.html` — Shop All and collection filters for Satin Ribbon, Fuzzy Wire, mini bouquets, customized bouquets, and gift sets
- `custom.html` — live custom-bouquet preview and price estimate
- `cart.html` — localStorage cart, quantity controls, stock checks, and subtotal
- `checkout.html` — customer, delivery, and payment details
- `backend/server.js` — Express health and checkout endpoints
- `backend/order_processor.cbl` — COBOL checkout validation, product price calculations, delivery fees, and inventory checks
- `backend/product-seed.json` — initial persistent product catalog

The flower artwork is currently custom SVG/CSS illustration. Replace it with your own product photography when you have product photos. The homepage review area is a placeholder for real customer feedback; add reviews only after receiving them and getting permission to share.

The contact email and Instagram link are also examples. Replace them with the shop's real contact and social accounts before launch.

## 2. Run the website locally

You need Node.js 20 or newer, npm, and GnuCOBOL 3 or newer.

In a terminal at the project root:

```bash
npm install --prefix backend
npm start --prefix backend
```

The API compiles the COBOL program on startup and listens on `http://localhost:3001`. In a second terminal, serve the static frontend:

```bash
python3 -m http.server 5500
```

Open `http://localhost:5500`. The frontend API URL is set in [js/config.js](./js/config.js); the local default points to `http://localhost:3001`.

Run the backend and COBOL integration tests with:

```bash
npm test --prefix backend
```

The API health check is `GET http://localhost:3001/api/health`.

## 3. Product catalog API and admin access

- `GET /api/products` and `GET /api/products/:productId` return the persisted catalog and are public so the customer storefront can display it.
- `POST /api/products`, `PATCH /api/products/:productId`, and `DELETE /api/products/:productId` change the catalog and require HTTP Basic authentication.
- `GET /api/inventory` continues to return current stock.

Configure `ADMIN_USERNAME` and `ADMIN_PASSWORD` in the API host's environment before using the protected routes. If either is missing, product changes fail closed with `503`. Use HTTPS for any deployed admin access. Product input is validated by the API; uploaded images must be PNG, JPEG, or WebP and at most 1 MB. Product records and image data are saved in the private JSON store, not browser storage.

COBOL now calculates product line totals using the price looked up from the backend catalog. The browser does not supply the trusted price, and COBOL still checks stock and returns updated inventory. Product price changes therefore do not require editing a COBOL price list.

Products with selectable prices, such as money bouquets by bill count, use `priceOptions` in `backend/product-seed.json` and a matching display entry in `js/main.js`. The product's `price` is its lowest option; checkout validates the chosen option against the backend catalog and charges its server-side price.

The admin page and customer-storefront catalog connection have not been added yet. The current Shop All view continues to use its original JavaScript catalog until that frontend step is completed.

## 4. Set prices and delivery rates before launch

- Custom bouquets keep a ₱250 design fee; stem prices are calculated from the server-side `CUSTOM_STEM_PRICES` in `backend/server.js`. Keep its display mirror, `CUSTOM_STEM_OPTIONS` in `js/main.js`, in sync. The COBOL processor adds the trusted stem subtotal to its `setup-fee`; legacy saved bouquets retain their original per-flower rates.
- Product prices are stored in the backend catalog (or `backend/product-seed.json` for a fresh store).
- Delivery zones and fees: `DELIVERY_ZONES` in `js/main.js`, and the `order-zone` `EVALUATE` in `backend/order_processor.cbl`.
- Initial product stock: `backend/inventory-seed.json` and `backend/product-seed.json`. They are copied into the order store on the first API run.

Orders change the saved inventory. Back up the order store before resetting a test environment.

## 5. Host the frontend and API separately

1. Publish the project root as the GitHub Pages source. It is a static site and does not need a build step.
2. Deploy `backend/` to a Node.js host that also has GnuCOBOL installed.
3. Configure `FRONTEND_ORIGIN` on the API host to the exact frontend origin, such as `https://your-name.github.io`. The API allows all origins by default for local development; set this variable for deployment.
4. Set `window.PETAL_HOUSE_API_URL` in `js/config.js` to the hosted API base URL, including `https://` and without a trailing path. Do not put credentials in this public frontend file.
5. Give the API host a persistent `PETAL_HOUSE_DATA_DIR` and keep the service to one running instance. The current JSON order store uses atomic file writes and serializes orders within one process; multi-instance production hosting needs a shared transactional database.

The order store contains customer contact and delivery details. Keep its persistent volume private. The API does not expose saved orders through a public read endpoint.

## 6. Payment and shipping notes

Checkout records the selected GCash, bank transfer, or cash-on-delivery method. It does not collect card details or call a payment provider; payment instructions must be confirmed separately until a payment integration is added. Delivery fees are clearly marked placeholders until the shop's real zone rates are supplied.

The checkout API accepts `POST /api/checkout`. The server validates the customer, date, delivery area, payment method, and item choices, then sends normalized order data to COBOL. COBOL recalculates the total and checks stock; the browser's displayed prices are not trusted. Successful responses include an order reference, subtotal, delivery fee, total, and received status.