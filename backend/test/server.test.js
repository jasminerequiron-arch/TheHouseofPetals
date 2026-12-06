"use strict";

const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { compileCobol, createApp, getEarliestDeliveryDate } = require("../server");

function runCobolRequest(t, lines) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "petal-house-cobol-test-"));
  const inputPath = path.join(dataDir, "request.txt");
  fs.writeFileSync(inputPath, `${lines.join("\n")}\n`, { mode: 0o600 });
  t.after(() => fs.rmSync(dataDir, { recursive: true, force: true }));
  return spawnSync(compileCobol(), [], {
    encoding: "utf8",
    env: { ...process.env, PETAL_HOUSE_COBOL_INPUT: inputPath },
  });
}

async function startTestServer(t, options = {}) {
  const dataDir = options.dataDir || fs.mkdtempSync(path.join(os.tmpdir(), "petal-house-api-test-"));
  const server = createApp({
    ...options,
    dataDir,
    cobolBinary: compileCobol(),
    frontendOrigin: options.frontendOrigin || "*",
  }).listen(0, "127.0.0.1");
  await new Promise((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(dataDir, { recursive: true, force: true });
  });
  return {
    baseUrl: `http://127.0.0.1:${server.address().port}`,
    dataDir,
  };
}

function orderBody(overrides = {}) {
  return {
    customer: {
      name: "Ana | Petal",
      contactNumber: "+639123456789",
      email: "ana@example.com",
    },
    delivery: {
      address: "12 Sampaguita Street",
      cityRegion: "Makati City",
      zone: "pasig_city",
      date: getEarliestDeliveryDate(),
    },
    paymentMethod: "gcash",
    items: [{ type: "product", productId: "ethernal", quantity: 1 }],
    ...overrides,
  };
}

function adminHeaders(username = "florist", password = "test-admin-password") {
  return {
    Authorization: `Basic ${Buffer.from(`${username}:${password}`).toString("base64")}`,
    "Content-Type": "application/json",
  };
}

function productBody(overrides = {}) {
  return {
    name: "Blush Satin Peony",
    description: "A handmade keepsake bloom.",
    category: "satin-ribbon",
    material: "Satin Ribbon",
    price: 321,
    stock: 5,
    image: "data:image/png;base64,iVBORw0KGgo=",
    ...overrides,
  };
}

async function postOrder(baseUrl, body) {
  return fetch(`${baseUrl}/api/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

test("health endpoint reports the API is ready", async (t) => {
  const { baseUrl } = await startTestServer(t);
  const response = await fetch(`${baseUrl}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, service: "petal-house-api" });

  const inventoryResponse = await fetch(`${baseUrl}/api/inventory`);
  assert.equal(inventoryResponse.status, 200);
  const { inventory } = await inventoryResponse.json();
  assert.equal(inventory.ethernal, 3);
  assert.equal(inventory["fuzzy-pink"], 2);
});

test("CORS allows authenticated admin product mutations", async (t) => {
  const { baseUrl } = await startTestServer(t, { frontendOrigin: "https://shop.example" });
  const response = await fetch(`${baseUrl}/api/products/example`, {
    method: "OPTIONS",
    headers: {
      Origin: "https://shop.example",
      "Access-Control-Request-Method": "PATCH",
      "Access-Control-Request-Headers": "authorization,content-type",
    },
  });

  assert.equal(response.status, 204);
  assert.equal(response.headers.get("access-control-allow-origin"), "https://shop.example");
  assert.match(response.headers.get("access-control-allow-methods"), /\bPATCH\b/);
  assert.match(response.headers.get("access-control-allow-methods"), /\bDELETE\b/);
  assert.match(response.headers.get("access-control-allow-headers"), /Authorization/i);
});

test("product catalog is public to read and admin writes require authentication", async (t) => {
  const { baseUrl } = await startTestServer(t, {
    adminUsername: "florist",
    adminPassword: "test-admin-password",
  });
  const catalogResponse = await fetch(`${baseUrl}/api/products`);
  const catalog = await catalogResponse.json();
  assert.equal(catalogResponse.status, 200);
  assert.equal(catalog.products.length, 44);
  assert.equal(catalog.products.filter((product) => product.category === "satin-ribbon").length, 19);
  assert.equal(catalog.products.filter((product) => product.category === "fuzzy-wire").length, 23);
  const expectedMoneyBouquets = new Map([
    ["satin-round-money-bouquet", [20, [300, 400, 500, 850], 4]],
    ["satin-layered-money-bouquet", [20, [250, 350, 450, 750], 3]],
  ]);
  for (const [id, [stock, prices, imageCount]] of expectedMoneyBouquets) {
    const product = catalog.products.find((entry) => entry.id === id);
    assert.ok(product, `Expected ${id} in the catalog.`);
    assert.equal(product.category, "gift-sets");
    assert.equal(product.stock, stock);
    assert.deepEqual(product.priceOptions.map((option) => option.price), prices);
    assert.equal(product.images.length, imageCount);
  }
  const removedProductIds = [
    "mini-bloom-set",
    "bloom-and-note-gift-set",
    "custom-color-story",
    "ribbon-wire-posy",
    "forever-garden-bouquet",
  ];
  assert.ok(removedProductIds.every((id) => !catalog.products.some((product) => product.id === id)));
  const expectedLayeredProducts = new Map([
    ["pink-fairy", [699, 5, "https://i.pinimg.com/736x/ef/8f/94/ef8f94a6dd0049425184f2dc5b4a4a51.jpg"]],
    ["lovely-lily", [499, 5, "https://i.pinimg.com/736x/f9/ed/5f/f9ed5fea14654a1c0853f02bceabf61b.jpg"]],
    ["flawless-white", [759, 3, "https://i.pinimg.com/736x/cf/9b/66/cf9b66d06d251f5bcaeba71c010ffb71.jpg"]],
    ["rosey", [399, 5, "https://i.pinimg.com/736x/f6/10/c0/f610c01e1c8aca59db0b3576211e64f3.jpg"]],
    ["wine", [399, 5, "https://i.pinimg.com/736x/bc/9a/40/bc9a40089fd1b1936a540ceb171b65b7.jpg"]],
    ["royal", [399, 6, "https://i.pinimg.com/736x/29/47/2e/29472eef2e225b2fd30e4f334bc57109.jpg"]],
    ["pinky-rose", [399, 5, "https://i.pinimg.com/736x/32/f0/00/32f0007d9f633232d785d7374c20ee9c.jpg"]],
  ]);
  for (const [id, [price, stock, image]] of expectedLayeredProducts) {
    const product = catalog.products.find((entry) => entry.id === id);
    assert.ok(product, `Expected ${id} in the catalog.`);
    assert.equal(product.category, "satin-ribbon");
    assert.equal(product.price, price);
    assert.equal(product.stock, stock);
    assert.equal(product.image, image);
  }
  const expectedRoundProducts = new Map([
    ["ethernal", [949, 3, "https://i.pinimg.com/736x/fa/b9/50/fab950029e21d90923c4db71ac96a640.jpg"]],
    ["pastel-bluey", [949, 3, "https://i.pinimg.com/736x/48/55/48/4855487ce54a5e09b70f2cee9f145170.jpg"]],
    ["pitched-purple", [949, 3, "https://i.pinimg.com/736x/5b/2c/cf/5b2ccf99fad6b510bbed3231b4118805.jpg"]],
    ["collabs", [949, 1, "https://i.pinimg.com/736x/65/ac/a3/65aca3bf5c3a3a59e22afb90460c7f11.jpg"]],
    ["matcha", [949, 3, "https://i.pinimg.com/736x/8c/93/f5/8c93f5699d8e459b1a8d8bd29adf488b.jpg"]],
    ["overload-beige", [1999, 2, "https://i.pinimg.com/736x/4c/54/e7/4c54e790890cd2da5dc5ee4f56fefd19.jpg"]],
    ["whitey-blue", [1999, 2, "https://i.pinimg.com/1200x/3b/2d/63/3b2d63d0e211c35b1996bb5ecd8d3fa9.jpg"]],
    ["dahly-pink", [899, 3, "https://i.pinimg.com/736x/d8/66/ee/d866eec7684c61ab4eea112b533d3407.jpg"]],
    ["etheary-bloom", [1599, 2, "https://i.pinimg.com/736x/73/15/70/731570b9e3bc4c127372ab0be1e02a9b.jpg"]],
    ["dior-bloom", [1599, 3, "https://i.pinimg.com/736x/a1/d9/35/a1d935006c9e684b0656a08e66304695.jpg"]],
    ["cheerful-pink", [1259, 2, "https://i.pinimg.com/1200x/6f/1a/7d/6f1a7df9ee1fa0e083bac7f0fe782a15.jpg"]],
    ["tenderly-pink", [1259, 2, "https://i.pinimg.com/1200x/48/36/8e/48368e4679dcf3126eefcc4ee0796d06.jpg"]],
  ]);
  for (const [id, [price, stock, image]] of expectedRoundProducts) {
    const product = catalog.products.find((entry) => entry.id === id);
    assert.ok(product, `Expected ${id} in the catalog.`);
    assert.equal(product.category, "satin-ribbon");
    assert.equal(product.price, price);
    assert.equal(product.stock, stock);
    assert.equal(product.image, image);
  }
  const expectedFuzzyLayeredProducts = new Map([
    ["fuzzy-pink", [1299, 2, "https://i.pinimg.com/736x/5d/88/6d/5d886de359d6ef14c50371af07546e15.jpg"]],
    ["lilies", [999, 3, "https://i.pinimg.com/736x/a9/57/bf/a957bfc315fa57142ef06d4a5128beed.jpg"]],
    ["ethernal-pink", [799, 3, "https://i.pinimg.com/736x/88/52/87/885287b42585c49f9b20079bf47287d8.jpg"]],
    ["lilky", [1199, 1, "https://i.pinimg.com/736x/ee/6b/5e/ee6b5e5a88eb2da529afccf1d18bde5c.jpg"]],
    ["tangle-ver", [1499, 2, "https://i.pinimg.com/736x/37/43/d0/3743d0fa5814bf72d6bf28bf48c226f3.jpg"]],
    ["lily-in-pink", [499, 3, "https://i.pinimg.com/736x/03/80/35/038035cbcce35d33c5c64e8af932565d.jpg"]],
    ["lily", [399, 5, "https://i.pinimg.com/1200x/67/5e/17/675e17728f62897fe87b7151cd015c5f.jpg"]],
    ["sunnies", [399, 5, "https://i.pinimg.com/736x/0f/fc/9a/0ffc9a5f4e2e610f62ae7039b24f48e1.jpg"]],
    ["elegant-sun", [499, 3, "https://i.pinimg.com/736x/43/1d/50/431d50781bb3345993124ccf9e0a6122.jpg"]],
    ["sunkissed-lips", [799, 2, "https://i.pinimg.com/736x/bc/fd/a0/bcfda0237d0ead297b60af54e5a343be.jpg"]],
    ["lippies", [499, 3, "https://i.pinimg.com/1200x/c0/a1/02/c0a102a67cf22a884a2c9e770564d6ba.jpg"]],
    ["lovely-daisy", [399, 5, "https://i.pinimg.com/736x/5a/5b/c2/5a5bc202a6de2a207bb781a7d54a5f9c.jpg"]],
    ["floral-yellow", [699, 3, "https://i.pinimg.com/736x/3c/a0/b5/3ca0b52d223b981695d1974ed041a970.jpg"]],
  ]);
  for (const [id, [price, stock, image]] of expectedFuzzyLayeredProducts) {
    const product = catalog.products.find((entry) => entry.id === id);
    assert.ok(product, `Expected ${id} in the catalog.`);
    assert.equal(product.category, "fuzzy-wire");
    assert.equal(product.material, "Fuzzy Wire");
    assert.equal(product.price, price);
    assert.equal(product.stock, stock);
    assert.equal(product.image, image);
  }
  const expectedFuzzyRoundProducts = new Map([
    ["lil-daisies", [499, 2, "https://i.pinimg.com/736x/72/4e/44/724e440738883a85859c7d9dacbe811c.jpg"]],
    ["lil-daisies-ver-2", [559, 2, "https://i.pinimg.com/736x/da/ff/93/daff93e85f4c2b86be7265ea7d3d99a4.jpg"]],
    ["pinky-lily", [799, 2, "https://i.pinimg.com/1200x/77/83/fa/7783faed04cd8a75d4b704ad3716835d.jpg"]],
    ["bluey-lily", [799, 2, "https://i.pinimg.com/736x/b5/f0/d2/b5f0d2c2f31505828bb5743dc18d927a.jpg"]],
    ["blueom", [799, 1, "https://i.pinimg.com/1200x/80/e7/42/80e74218a628446183878d988f4653e3.jpg"]],
    ["gerberry", [699, 2, "https://i.pinimg.com/1200x/7a/58/9e/7a589e0d8fc3abf575bda5be1f6d007b.jpg"]],
    ["flowerful", [1299, 1, "https://i.pinimg.com/736x/81/e3/67/81e367a5f90099b8d5af7a1b7b3da8ca.jpg"]],
    ["overload-fuz", [1699, 1, "https://i.pinimg.com/736x/63/8a/24/638a24e29121e07352d3c015fdd42d55.jpg"]],
    ["sunned", [699, 3, "https://i.pinimg.com/736x/35/16/6f/35166f33b05223f0a59104ba06313567.jpg"]],
    ["mixed-flower", [1999, 1, "https://i.pinimg.com/1200x/fd/d5/e5/fdd5e58be7e4f0b58222acea22663c98.jpg"]],
  ]);
  for (const [id, [price, stock, image]] of expectedFuzzyRoundProducts) {
    const product = catalog.products.find((entry) => entry.id === id);
    assert.ok(product, `Expected ${id} in the catalog.`);
    assert.equal(product.category, "fuzzy-wire");
    assert.equal(product.material, "Fuzzy Wire");
    assert.equal(product.price, price);
    assert.equal(product.stock, stock);
    assert.equal(product.image, image);
  }
  assert.equal(catalog.products.find((product) => product.id === "ethernal").status, "available");

  const unauthorizedResponse = await fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(productBody()),
  });
  assert.equal(unauthorizedResponse.status, 401);
  assert.equal((await unauthorizedResponse.json()).error, "admin_auth_required");
});

test("new money bouquets are added to an existing product store", async (t) => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "petal-house-existing-store-test-"));
  const productSeed = JSON.parse(fs.readFileSync(path.join(__dirname, "../product-seed.json"), "utf8"))
    .filter((product) => !product.id.includes("money-bouquet"));
  const inventory = JSON.parse(fs.readFileSync(path.join(__dirname, "../inventory-seed.json"), "utf8"));
  delete inventory["satin-round-money-bouquet"];
  delete inventory["satin-layered-money-bouquet"];
  fs.writeFileSync(path.join(dataDir, "store.json"), JSON.stringify({
    version: 1,
    inventory,
    products: productSeed.map((product) => ({ ...product, stock: inventory[product.id] })),
    orders: [],
  }));
  const { baseUrl } = await startTestServer(t, { dataDir });
  const response = await fetch(`${baseUrl}/api/products`);
  const catalog = await response.json();

  assert.equal(response.status, 200);
  assert.ok(catalog.products.some((product) => product.id === "satin-round-money-bouquet"));
  assert.ok(catalog.products.some((product) => product.id === "satin-layered-money-bouquet"));

  const updatedStore = JSON.parse(fs.readFileSync(path.join(dataDir, "store.json"), "utf8"));
  assert.equal(updatedStore.inventory["satin-round-money-bouquet"], 20);
  assert.equal(updatedStore.inventory["satin-layered-money-bouquet"], 20);
});

test("layered Satin Ribbon products use catalog prices and stock at checkout", async (t) => {
  const { baseUrl } = await startTestServer(t);
  const response = await postOrder(baseUrl, orderBody({
    items: [{ type: "product", productId: "pink-fairy", quantity: 1 }],
  }));
  const result = await response.json();

  assert.equal(response.status, 201);
  assert.equal(result.subtotal, 699);
  assert.equal(result.total, 819);

  const inventoryResponse = await fetch(`${baseUrl}/api/inventory`);
  const { inventory } = await inventoryResponse.json();
  assert.equal(inventory["pink-fairy"], 4);
});

test("round Satin Ribbon products use catalog prices and stock at checkout", async (t) => {
  const { baseUrl } = await startTestServer(t);
  const response = await postOrder(baseUrl, orderBody({
    items: [{ type: "product", productId: "cheerful-pink", quantity: 1 }],
  }));
  const result = await response.json();

  assert.equal(response.status, 201);
  assert.equal(result.subtotal, 1259);
  assert.equal(result.total, 1379);

  const inventoryResponse = await fetch(`${baseUrl}/api/inventory`);
  const { inventory } = await inventoryResponse.json();
  assert.equal(inventory["cheerful-pink"], 1);
});

test("layered Fuzzy Wire products use catalog prices and stock at checkout", async (t) => {
  const { baseUrl } = await startTestServer(t);
  const response = await postOrder(baseUrl, orderBody({
    items: [{ type: "product", productId: "fuzzy-pink", quantity: 1 }],
  }));
  const result = await response.json();

  assert.equal(response.status, 201);
  assert.equal(result.subtotal, 1299);
  assert.equal(result.total, 1419);

  const inventoryResponse = await fetch(`${baseUrl}/api/inventory`);
  const { inventory } = await inventoryResponse.json();
  assert.equal(inventory["fuzzy-pink"], 1);
});

test("round Fuzzy Wire products use catalog prices and stock at checkout", async (t) => {
  const { baseUrl } = await startTestServer(t);
  const response = await postOrder(baseUrl, orderBody({
    items: [{ type: "product", productId: "lil-daisies", quantity: 1 }],
  }));
  const result = await response.json();

  assert.equal(response.status, 201);
  assert.equal(result.subtotal, 499);
  assert.equal(result.total, 619);

  const inventoryResponse = await fetch(`${baseUrl}/api/inventory`);
  const { inventory } = await inventoryResponse.json();
  assert.equal(inventory["lil-daisies"], 1);
});

test("money bouquet bill-count options use server prices and shared product stock", async (t) => {
  const { baseUrl } = await startTestServer(t);
  const response = await postOrder(baseUrl, orderBody({
    items: [
      { type: "product", productId: "satin-round-money-bouquet", variantId: "10-bills", quantity: 1 },
      {
        type: "product",
        productId: "satin-round-money-bouquet",
        variantId: "100-bills",
        price: 1,
        quantity: 1,
      },
      { type: "product", productId: "satin-layered-money-bouquet", variantId: "100-bills", quantity: 1 },
    ],
  }));
  const result = await response.json();

  assert.equal(response.status, 201);
  assert.equal(result.subtotal, 1900);
  assert.equal(result.total, 2020);

  const inventoryResponse = await fetch(`${baseUrl}/api/inventory`);
  const { inventory } = await inventoryResponse.json();
  assert.equal(inventory["satin-round-money-bouquet"], 18);
  assert.equal(inventory["satin-layered-money-bouquet"], 19);
});

test("money bouquet checkout rejects unknown bill-count options", async (t) => {
  const { baseUrl } = await startTestServer(t);
  const response = await postOrder(baseUrl, orderBody({
    items: [{
      type: "product",
      productId: "satin-round-money-bouquet",
      variantId: "5-bills",
      quantity: 1,
    }],
  }));
  const result = await response.json();

  assert.equal(response.status, 400);
  assert.equal(result.error, "invalid_order");
});

test("admin product writes stay disabled until credentials are configured", async (t) => {
  const { baseUrl } = await startTestServer(t, { adminUsername: "", adminPassword: "" });
  const response = await fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: adminHeaders(),
    body: JSON.stringify(productBody()),
  });
  assert.equal(response.status, 503);
  assert.equal((await response.json()).error, "admin_not_configured");
});

test("admin login probe validates credentials without deleting a product", async (t) => {
  const { baseUrl } = await startTestServer(t, {
    adminUsername: "florist",
    adminPassword: "test-admin-password",
  });
  const catalogBefore = await fetch(`${baseUrl}/api/products`).then((response) => response.json());
  const invalidCredentials = await fetch(`${baseUrl}/api/products/_admin-auth-check`, {
    method: "DELETE",
    headers: adminHeaders("florist", "incorrect-password"),
  });
  const validCredentials = await fetch(`${baseUrl}/api/products/_admin-auth-check`, {
    method: "DELETE",
    headers: adminHeaders(),
  });
  const catalogAfter = await fetch(`${baseUrl}/api/products`).then((response) => response.json());

  assert.equal(invalidCredentials.status, 401);
  assert.equal(validCredentials.status, 404);
  assert.equal(catalogAfter.products.length, catalogBefore.products.length);
});

test("admin can create, edit, and delete products; COBOL prices a new catalog item", async (t) => {
  const { baseUrl, dataDir } = await startTestServer(t, {
    adminUsername: "florist",
    adminPassword: "test-admin-password",
  });
  const createResponse = await fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: adminHeaders(),
    body: JSON.stringify(productBody()),
  });
  const created = (await createResponse.json()).product;
  assert.equal(createResponse.status, 201);
  assert.match(created.id, /^blush-satin-peony-[a-f0-9]{6}$/);
  assert.equal(created.price, 321);

  const checkoutResponse = await postOrder(baseUrl, orderBody({
    items: [{ type: "product", productId: created.id, quantity: 2 }],
  }));
  const checkout = await checkoutResponse.json();
  assert.equal(checkoutResponse.status, 201);
  assert.equal(checkout.subtotal, 642);
  assert.equal(checkout.total, 762);

  const updateResponse = await fetch(`${baseUrl}/api/products/${created.id}`, {
    method: "PATCH",
    headers: adminHeaders(),
    body: JSON.stringify({ price: 450, stock: 3 }),
  });
  const updated = (await updateResponse.json()).product;
  assert.equal(updateResponse.status, 200);
  assert.equal(updated.price, 450);
  assert.equal(updated.stock, 3);

  const store = JSON.parse(fs.readFileSync(path.join(dataDir, "store.json"), "utf8"));
  assert.equal(store.inventory[created.id], 3);
  assert.equal(store.products.find((product) => product.id === created.id).price, 450);

  const deleteResponse = await fetch(`${baseUrl}/api/products/${created.id}`, {
    method: "DELETE",
    headers: adminHeaders(),
  });
  assert.equal(deleteResponse.status, 204);
  const missingResponse = await fetch(`${baseUrl}/api/products/${created.id}`);
  assert.equal(missingResponse.status, 404);
});

test("product API rejects invalid fields and oversized images", async (t) => {
  const { baseUrl } = await startTestServer(t, {
    adminUsername: "florist",
    adminPassword: "test-admin-password",
  });
  const invalidResponse = await fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: adminHeaders(),
    body: JSON.stringify(productBody({ category: "fresh-flowers" })),
  });
  assert.equal(invalidResponse.status, 400);
  assert.equal((await invalidResponse.json()).error, "invalid_product");

  for (const invalidProduct of [
    productBody({ material: "Fresh Flowers" }),
    productBody({ price: 99.5 }),
    productBody({ stock: -1 }),
  ]) {
    const response = await fetch(`${baseUrl}/api/products`, {
      method: "POST",
      headers: adminHeaders(),
      body: JSON.stringify(invalidProduct),
    });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).error, "invalid_product");
  }

  const oversizedResponse = await fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: adminHeaders(),
    body: JSON.stringify(productBody({
      image: `data:image/png;base64,${Buffer.concat([
        Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
        Buffer.alloc(1024 * 1024),
      ]).toString("base64")}`,
    })),
  });
  assert.equal(oversizedResponse.status, 400);
});

test("COBOL calculates an order and inventory is persisted", async (t) => {
  const { baseUrl, dataDir } = await startTestServer(t);
  const response = await postOrder(baseUrl, orderBody());
  const result = await response.json();

  assert.equal(response.status, 201);
  assert.match(result.orderId, /^PH-[A-F0-9]{8}$/);
  assert.equal(result.subtotal, 949);
  assert.equal(result.deliveryFee, 120);
  assert.equal(result.total, 1069);
  assert.equal(result.status, "received");

  const serverStore = path.join(dataDir, "store.json");
  assert.ok(fs.existsSync(serverStore), "Expected a saved order store.");
  const store = JSON.parse(fs.readFileSync(serverStore, "utf8"));
  assert.equal(store.inventory.ethernal, 2);
  assert.equal(store.orders.length, 1);
  assert.equal(store.orders[0].customer.name, "Ana | Petal");
});

test("COBOL rejects out-of-stock orders without changing inventory", async (t) => {
  const { baseUrl } = await startTestServer(t);
  const response = await postOrder(baseUrl, orderBody({
    items: [{ type: "product", productId: "ethernal", quantity: 4 }],
  }));
  const result = await response.json();

  assert.equal(response.status, 409);
  assert.equal(result.error, "stock");
  assert.match(result.message, /available stock/);
});

test("COBOL calculates custom bouquet pricing from selected flowers", async (t) => {
  const { baseUrl } = await startTestServer(t);
  const response = await postOrder(baseUrl, orderBody({
    delivery: {
      address: "4 Rose Avenue",
      cityRegion: "Cebu City",
      zone: "nearby_cities",
      date: getEarliestDeliveryDate(),
    },
    paymentMethod: "bank_transfer",
    items: [{
      type: "custom",
      quantity: 1,
      customization: {
        flowerType: "mixed",
        flowerColors: ["White", "Matcha"],
        flowerCount: 5,
        wrapperColor: "Warm cream",
        ribbonColor: "Sage",
        message: "For you",
        specialInstructions: "Use soft paper",
      },
    }],
  }));
  const result = await response.json();

  assert.equal(response.status, 201);
  assert.equal(result.subtotal, 900);
  assert.equal(result.deliveryFee, 170);
  assert.equal(result.total, 1070);
});

test("custom bouquet checkout prices each selected stem and ignores client prices", async (t) => {
  const { baseUrl, dataDir } = await startTestServer(t);
  const response = await postOrder(baseUrl, orderBody({
    items: [{
      type: "custom",
      quantity: 1,
      customization: {
        flowerType: "satin",
        bouquetStyle: "layered-style",
        flowerColors: ["White"],
        flowerCount: 3,
        stems: [
          { type: "lily", quantity: 2 },
          { type: "daisy", quantity: 1 },
        ],
        stemSubtotal: 1,
        wrapperColor: "Cream",
        ribbonColor: "Matcha",
        message: "",
        specialInstructions: "",
      },
    }, {
      type: "custom",
      quantity: 1,
      customization: {
        flowerType: "fuzzy",
        bouquetStyle: "round-bouquet",
        flowerColors: ["Pink"],
        flowerCount: 3,
        stems: [
          { type: "carnation", quantity: 1 },
          { type: "tiger-lily", quantity: 2 },
        ],
        stemSubtotal: 0,
        wrapperColor: "Beige",
        ribbonColor: "Red Wine",
        message: "",
        specialInstructions: "",
      },
    }],
  }));
  const result = await response.json();

  assert.equal(response.status, 201);
  assert.equal(result.subtotal, 1040);
  assert.equal(result.deliveryFee, 120);
  assert.equal(result.total, 1160);
  const store = JSON.parse(fs.readFileSync(path.join(dataDir, "store.json"), "utf8"));
  assert.equal(store.orders[0].items[0].customization.bouquetStyle, "layered-style");
  assert.equal(store.orders[0].items[1].customization.bouquetStyle, "round-bouquet");
});

test("custom bouquet checkout rejects invalid stem types and mismatched totals", async (t) => {
  const { baseUrl } = await startTestServer(t);
  const customization = {
    flowerType: "satin",
    flowerColors: ["White"],
    flowerCount: 3,
    stems: [{ type: "rose", quantity: 2 }],
    wrapperColor: "Warm cream",
    ribbonColor: "Sage",
    message: "",
    specialInstructions: "",
  };
  const mismatchedResponse = await postOrder(baseUrl, orderBody({
    items: [{ type: "custom", quantity: 1, customization }],
  }));
  assert.equal(mismatchedResponse.status, 400);
  assert.match((await mismatchedResponse.json()).message, /add up to the selected bouquet total/);

  const invalidTypeResponse = await postOrder(baseUrl, orderBody({
    items: [{
      type: "custom",
      quantity: 1,
      customization: {
        ...customization,
        stems: [{ type: "tiger-lily", quantity: 3 }],
      },
    }],
  }));
  assert.equal(invalidTypeResponse.status, 400);
  assert.match((await invalidTypeResponse.json()).message, /stem or its quantity is invalid/);

  const invalidStyleResponse = await postOrder(baseUrl, orderBody({
    items: [{
      type: "custom",
      quantity: 1,
      customization: {
        ...customization,
        bouquetStyle: "oval",
        stems: [{ type: "rose", quantity: 3 }],
      },
    }],
  }));
  assert.equal(invalidStyleResponse.status, 400);
  assert.match((await invalidStyleResponse.json()).message, /Round Bouquet or Layered Style/);
});

test("invalid checkout fields are rejected before processing", async (t) => {
  const { baseUrl } = await startTestServer(t);
  const response = await postOrder(baseUrl, orderBody({
    customer: { name: "Ana", contactNumber: "123", email: "not-an-email" },
  }));
  const result = await response.json();

  assert.equal(response.status, 400);
  assert.equal(result.error, "invalid_order");
});

test("COBOL independently validates required checkout fields and calendar dates", (t) => {
  const emptyContact = runCobolRequest(t, [
    "ORDER|QW5h||YW5hQGV4YW1wbGUuY29t|MTIgU2FtcGFndWl0YSBTdHJlZXQ|TWFraXRp|PASIG_CITY|20261211|GCASH",
  ]);
  assert.equal(emptyContact.status, 1);
  assert.match(emptyContact.stdout, /ERROR\|validation\|Name, contact, email, address, and city are required/);

  const invalidDate = runCobolRequest(t, [
    "ORDER|QW5h|MDkxMjM0NTY3ODk=|YW5hQGV4YW1wbGUuY29t|MTIgU2FtcGFndWl0YSBTdHJlZXQ|TWFraXRp|PASIG_CITY|20261340|GCASH",
  ]);
  assert.equal(invalidDate.status, 1);
  assert.match(invalidDate.stdout, /ERROR\|validation\|Choose a valid delivery date/);
});

test("concurrent orders cannot consume the same inventory", async (t) => {
  const { baseUrl } = await startTestServer(t);
  const body = orderBody({ items: [{ type: "product", productId: "ethernal", quantity: 2 }] });
  const [first, second] = await Promise.all([postOrder(baseUrl, body), postOrder(baseUrl, body)]);
  const statuses = [first.status, second.status].sort();

  assert.deepEqual(statuses, [201, 409]);
});
