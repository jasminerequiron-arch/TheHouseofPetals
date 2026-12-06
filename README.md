# The House of Petals

The House of Petals is a static, minimalist storefront for handmade satin-ribbon and fuzzy-wire flowers. It uses plain HTML, CSS, and JavaScript, with an Express API and GnuCOBOL order processor for server-side checkout calculations and inventory validation.

## Current implementation status

### Implemented

- Pastel pink, white, and cream storefront pages:
  - Homepage
  - Shop All
  - Custom bouquets
  - Our story
  - Shopping cart
  - Checkout
- Admin product dashboard at `admin.html` for runtime Basic-auth login, catalog viewing, product creation, editing, and deletion.
- Custom-bouquet selection and local cart behavior with `localStorage`.
- Express API for health, inventory, product catalog, and checkout requests.
- Shop All loads the catalog from `GET /api/products` when the API is configured, and falls back to the bundled catalog when it is unavailable.
- Persistent JSON product catalog and inventory in `backend/data/store.json`.
- Public product read endpoints.
- Protected product creation, editing, and deletion endpoints using HTTP Basic authentication.
- Server-side product and image input validation.
- COBOL checkout processing for required fields, delivery dates and zones, payment codes, product prices, custom-bouquet prices, delivery fees, and stock availability.
- Atomic writes and serialized mutations for the existing JSON order store.
- Backend tests covering product CRUD, catalog reads, checkout calculations, stock deductions, concurrent orders, and out-of-stock rejection.

### Deployment limitations and external integrations

- The admin page is a static frontend file; product mutations are protected by the API, but the page itself is not served behind server-side authentication. Credentials are held in page memory and sent in Basic-auth request headers.
- Shop All uses the backend catalog only when the API URL is configured and the API is reachable. Otherwise, it continues with the bundled fallback catalog.
- No payment provider or payment-collection integration exists. Checkout records the selected GCash, bank-transfer, or cash-on-delivery method; it does not process a payment.
- Delivery fees are placeholder rates and require confirmation before launch.
- Contact details and social-account links shown in the storefront are website content and should be confirmed.
- Production hosting, HTTPS, a production database, a persistent API volume, and real secret management remain deployment tasks.
- The frontend and API must be deployed together with matching origins and API configuration.

## Project folder structure

```text
TheHouseofPetals/
├── index.html
├── shop.html
├── custom.html
├── story.html
├── cart.html
├── checkout.html
├── admin.html
├── css/
│   ├── style.css
│   └── admin.css
├── js/
│   ├── config.js
│   ├── main.js
│   └── admin.js
├── assets/
│   └── story-collage.png
├── backend/
│   ├── server.js
│   ├── order_processor.cbl
│   ├── package.json
│   ├── package-lock.json
│   ├── product-seed.json
│   ├── inventory-seed.json
│   ├── data/
│   │   └── store.json
│   ├── build/
│   │   └── order_processor
│   └── test/
│       └── server.test.js
└── README.md
```

`backend/build/order_processor` is generated from `backend/order_processor.cbl` when the server starts or when the test suite compiles COBOL.

## Product storage and catalog API

The first API run creates `backend/data/store.json` from `backend/product-seed.json` and `backend/inventory-seed.json`. The store contains:

- `version`
- Product records
- Inventory keyed by product ID
- Received order records

Product mutations are serialized within the Express process and written atomically to `store.json`. For production, the README's current JSON-store model needs a persistent private volume and should be replaced or extended for a transactional database when running multiple API instances.

Public endpoints:

- `GET /api/health`
- `GET /api/products`
- `GET /api/products/:productId`
- `GET /api/inventory`

Protected product endpoints:

- `POST /api/products`
- `PATCH /api/products/:productId`
- `DELETE /api/products/:productId`

The create, edit, and delete routes require HTTP Basic authentication. The API fails closed with `503` when `ADMIN_USERNAME` or `ADMIN_PASSWORD` is not configured and returns `401` for invalid credentials.

Product records support name, description, category, material, price, stock, and image data. The API validates categories, materials, whole-number prices, stock limits, text lengths, and product fields. Uploaded images must be PNG, JPEG, or WebP data and no larger than 1 MB.

Backend tests cover product creation, editing, deletion, invalid input, missing credentials, public catalog reads, and COBOL pricing of newly created catalog items.

The admin page uses the existing product endpoints and persisted catalog. It verifies Basic-auth credentials through the protected product API without storing them in browser storage, then reads the public catalog and inventory endpoints. Images selected in the form are sent as PNG, JPEG, or WebP data, limited to 1 MB by the interface and revalidated by the API.

Shop All requests `GET /api/products` when the API URL is configured. Products created or changed in the dashboard appear there when the page loads and the API is reachable. If the API is unavailable or not configured, the page displays the bundled JavaScript catalog instead. The customer cart remains in browser `localStorage`; checkout still validates current products, prices, and stock through the API and COBOL.

## COBOL checkout and inventory process

Checkout is handled by `POST /api/checkout`:

1. Express reads the persisted product catalog and inventory.
2. The server validates customer and delivery details, delivery date, delivery zone, payment method, item quantities, custom-bouquet choices, and product variants.
3. Express builds normalized checkout input and sends the product prices and available stock to COBOL.
4. GnuCOBOL independently checks required values and dates, delivery zone, payment code, product quantity and stock, custom-bouquet flower count and material, and custom-bouquet setup and stem values.
5. COBOL calculates product or custom-bouquet line totals, delivery fees, and the order total.
6. COBOL returns the subtotal, delivery fee, total, and remaining stock.
7. Express verifies the COBOL output and atomically persists the order and updated inventory.

Out-of-stock checkout requests return an error and do not change persisted inventory. The mutation queue also prevents concurrent Express checkout requests from consuming the same stock in the same process.

The frontend does not supply a trusted product price or delivery fee to the calculation. Product variants and custom-bouquet display prices should remain synchronized with their server-side catalog or stem-pricing definitions.

## Installation

Requirements:

- Node.js 20 or newer
- npm
- GnuCOBOL 3 or newer
- `cobc` available on the API server's `PATH`

Install the backend dependencies:

```bash
npm install --prefix backend
```

## Environment configuration

Set the following variables only in the API environment:

- `ADMIN_USERNAME` - Basic-auth username for protected product mutation routes
- `ADMIN_PASSWORD` - Basic-auth password for protected product mutation routes
- `PETAL_HOUSE_DATA_DIR` - optional private persistent directory; defaults to `backend/data`
- `COBOL_COMPILER` - optional COBOL compiler command; defaults to `cobc`
- `FRONTEND_ORIGIN` - optional exact static-site origin for CORS restrictions
- `PORT` - optional API port; defaults to `3001`

Do not store admin credentials in `js/config.js`, HTML, or committed source files. Use HTTPS for a deployed API.

`js/config.js` sets the frontend API base URL. The default local value is `http://localhost:3001`; production deployment requires a real hosted HTTPS API URL.

## Start locally

Terminal 1 - start the API:

```bash
export ADMIN_USERNAME="your configured username"
export ADMIN_PASSWORD="your configured password"
npm start --prefix backend
```

The API listens on `http://localhost:3001` by default.

Terminal 2 - serve the static frontend:

```bash
python3 -m http.server 5500
```

Open `http://localhost:5500`.
The product dashboard is available at `http://localhost:5500/admin.html`. Sign in with the `ADMIN_USERNAME` and `ADMIN_PASSWORD` values configured for the API.

For a local frontend on a different port or hostname, update `js/config.js` only if the API URL is not still `http://localhost:3001`.

## Testing

Run the backend and COBOL integration suite:

```bash
npm test --prefix backend
```

The suite starts temporary API instances, compiles and invokes COBOL, and uses temporary JSON stores. The relevant test coverage includes:

- Health and public catalog endpoints
- Admin authentication and disabled-admin behavior
- Product create, patch, delete, and validation
- Product and custom-bouquet checkout totals
- Product variants and bill-count options
- Delivery fees
- Stock persistence and concurrent order safety
- Invalid checkout input

No frontend browser automation suite is currently included.

## Deployment and remaining integrations

1. Publish the static frontend root to the selected static host.
2. Deploy `backend/` to a Node.js host with GnuCOBOL installed.
3. Supply a private persistent directory through `PETAL_HOUSE_DATA_DIR`.
4. Configure the admin username and password through the API host's environment.
5. Set `FRONTEND_ORIGIN` to the exact deployed frontend origin.
6. Set `window.PETAL_HOUSE_API_URL` in `js/config.js` to the deployed API origin, without a trailing path.
7. Back up `store.json` before migrations or test resets.
8. Confirm real delivery zones and fees.
9. Integrate a real payment provider when payment processing is required.
10. Replace the JSON store with a transactional shared database if the API will run as multiple instances.

The static admin page is available at `/admin.html` when the frontend is hosted. Product mutations remain protected by the API; use HTTPS in deployment. The page itself is not server-side protected, so host-level access restrictions can be added if the page should not be publicly reachable.
