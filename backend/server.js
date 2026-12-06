"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawn, spawnSync } = require("node:child_process");
const express = require("express");

const PORT = Number(process.env.PORT) || 3001;
const DEFAULT_DATA_DIR = process.env.PETAL_HOUSE_DATA_DIR || path.join(__dirname, "data");
const INVENTORY_SEED_PATH = path.join(__dirname, "inventory-seed.json");
const PRODUCT_SEED_PATH = path.join(__dirname, "product-seed.json");
const COBOL_SOURCE_PATH = path.join(__dirname, "order_processor.cbl");
const COBOL_BUILD_DIR = path.join(__dirname, "build");
const DEFAULT_COBOL_BINARY = path.join(COBOL_BUILD_DIR, "order_processor");
const PRODUCT_CATEGORIES = new Set([
  "satin-ribbon",
  "fuzzy-wire",
  "mixed-bouquets",
  "mini-bouquets",
  "customized-bouquets",
  "gift-sets",
]);
const PRODUCT_MATERIALS = new Set(["Satin Ribbon", "Fuzzy Wire"]);
const PRODUCT_IMAGE_MAX_BYTES = 1024 * 1024;
const PRODUCT_PRICE_MAX = 1000000;
const MINIMUM_LEAD_BUSINESS_DAYS = 3;
const PAYMENT_CODES = {
  gcash: "GCASH",
  bank_transfer: "BANK_TRANSFER",
  cash_on_delivery: "CASH_ON_DELIVERY",
};
const CUSTOM_FLOWER_TYPES = new Set(["satin", "fuzzy", "mixed"]);
const CUSTOM_BOUQUET_STYLES = new Set(["round-bouquet", "layered-style"]);
const CUSTOM_STEM_PRICES = {
  satin: {
    lily: 80,
    daisy: 50,
    tulips: 120,
    peonies: 150,
    stargazer: 150,
    rose: 80,
    sunflower: 100,
  },
  fuzzy: {
    carnation: 130,
    "tiger-lily": 100,
    sunflower: 120,
    poppy: 80,
    gerbera: 80,
    peonies: 150,
    daisy: 50,
    lavender: 50,
    stargazer: 150,
    rose: 80,
  },
};
const CUSTOM_LEGACY_PER_FLOWER_RATES = { satin: 125, fuzzy: 115, mixed: 130 };
const FLOWER_COLORS = new Set([
  "White",
  "Cream",
  "Matcha",
  "Purple",
  "Light Purple",
  "Light Blue",
  "Royal Blue",
  "Pink",
  "Light Pink",
  "Red Wine",
  "Brown",
  "Beige",
  "Orange",
  "Yellow",
  "Black",
]);
const WRAPPER_COLORS = new Set([
  ...FLOWER_COLORS,
  "Blush pink",
  "Warm cream",
  "Soft sage",
  "Dusty lilac",
]);
const RIBBON_COLORS = new Set([
  ...FLOWER_COLORS,
  "Rose",
  "Sage",
  "Champagne",
  "Lilac",
]);
const DELIVERY_ZONES = {
  pasig_city: { code: "PASIG_CITY", fee: 120 },
  nearby_cities: { code: "NEARBY_CITIES", fee: 170 },
  other_metro_manila: { code: "OTHER_METRO_MANILA", fee: 200 },
};
const INVENTORY_SEED = JSON.parse(fs.readFileSync(INVENTORY_SEED_PATH, "utf8"));
const PRODUCT_SEED = JSON.parse(fs.readFileSync(PRODUCT_SEED_PATH, "utf8"));
const PRODUCT_JSON_PARSER = express.json({ limit: "2mb", strict: true });

function createSeedProducts(inventory) {
  return PRODUCT_SEED.map((product) => ({
    ...product,
    stock: inventory[product.id] ?? product.stock,
  }));
}

class APIError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

function compileCobol() {
  fs.mkdirSync(COBOL_BUILD_DIR, { recursive: true });
  const compiler = process.env.COBOL_COMPILER || "cobc";
  const binaryIsCurrent = fs.existsSync(DEFAULT_COBOL_BINARY) &&
    fs.statSync(DEFAULT_COBOL_BINARY).mtimeMs >= fs.statSync(COBOL_SOURCE_PATH).mtimeMs;
  if (binaryIsCurrent) return DEFAULT_COBOL_BINARY;

  const result = spawnSync(compiler, ["-x", "-free", "-o", DEFAULT_COBOL_BINARY, COBOL_SOURCE_PATH], {
    cwd: __dirname,
    encoding: "utf8",
    timeout: 30000,
  });
  if (result.error) {
    throw new Error(`Could not run the COBOL compiler "${compiler}": ${result.error.message}`);
  }
  if (result.status !== 0) {
    throw new Error(`COBOL compilation failed:\n${result.stderr || result.stdout || "No compiler output."}`);
  }
  return DEFAULT_COBOL_BINARY;
}

function ensureDataDirectory(dataDir) {
  fs.mkdirSync(dataDir, { recursive: true, mode: 0o700 });
  fs.chmodSync(dataDir, 0o700);
}

function writeStore(dataDir, store) {
  ensureDataDirectory(dataDir);
  const storePath = path.join(dataDir, "store.json");
  const temporaryPath = `${storePath}.tmp-${process.pid}-${crypto.randomUUID()}`;
  try {
    fs.writeFileSync(temporaryPath, `${JSON.stringify(store, null, 2)}\n`, { mode: 0o600, flag: "wx" });
    fs.renameSync(temporaryPath, storePath);
  } finally {
    if (fs.existsSync(temporaryPath)) fs.rmSync(temporaryPath);
  }
}

function readStore(dataDir) {
  ensureDataDirectory(dataDir);
  const storePath = path.join(dataDir, "store.json");
  if (!fs.existsSync(storePath)) {
    const seededStore = {
      version: 1,
      inventory: { ...INVENTORY_SEED },
      products: createSeedProducts(INVENTORY_SEED),
      orders: [],
    };
    writeStore(dataDir, seededStore);
    return seededStore;
  }

  const store = JSON.parse(fs.readFileSync(storePath, "utf8"));
  fs.chmodSync(storePath, 0o600);
  const validInventory = store &&
    store.version === 1 &&
    store.inventory &&
    typeof store.inventory === "object" &&
    !Array.isArray(store.inventory) &&
    store.orders &&
    Array.isArray(store.orders) &&
    Object.entries(store.inventory).every(([productId, stock]) =>
      /^[a-z0-9-]{1,40}$/.test(productId) && Number.isSafeInteger(stock) && stock >= 0,
    );
  if (!validInventory) throw new Error("The order store has an invalid inventory or order format.");
  let catalogChanged = !Array.isArray(store.products);
  if (!Array.isArray(store.products)) {
    store.products = [];
  }
  const productIdsFromStore = new Set(store.products
    .filter((product) => product && typeof product.id === "string")
    .map((product) => product.id));
  for (const product of PRODUCT_SEED) {
    if (productIdsFromStore.has(product.id)) continue;
    const stock = store.inventory[product.id] ?? INVENTORY_SEED[product.id] ?? product.stock;
    store.inventory[product.id] = stock;
    store.products.push({ ...product, stock });
    productIdsFromStore.add(product.id);
    catalogChanged = true;
  }
  if (catalogChanged) writeStore(dataDir, store);
  const productIds = new Set();
  const validProducts = store.products.length <= 1000 && store.products.every((product) =>
    product &&
    typeof product === "object" &&
    /^[a-z0-9-]{1,40}$/.test(product.id) &&
    !productIds.has(product.id) &&
    (productIds.add(product.id), true) &&
    typeof product.name === "string" &&
    typeof product.description === "string" &&
    PRODUCT_CATEGORIES.has(product.category) &&
    typeof product.material === "string" &&
    Number.isSafeInteger(product.price) &&
    product.price > 0 &&
    product.price <= PRODUCT_PRICE_MAX &&
    Number.isSafeInteger(product.stock) &&
    product.stock >= 0 &&
    product.stock <= 99999 &&
    store.inventory[product.id] === product.stock &&
    (product.image === null || typeof product.image === "string") &&
    (!Object.hasOwn(product, "priceOptions") || (
      Array.isArray(product.priceOptions) &&
      product.priceOptions.length > 0 &&
      product.priceOptions.length <= 20 &&
      product.priceOptions.every((option) =>
        option &&
        typeof option === "object" &&
        /^[a-z0-9-]{1,40}$/.test(option.id) &&
        typeof option.label === "string" &&
        option.label.length > 0 &&
        option.label.length <= 50 &&
        Number.isSafeInteger(option.price) &&
        option.price > 0 &&
        option.price <= PRODUCT_PRICE_MAX,
      ) &&
      new Set(product.priceOptions.map((option) => option.id)).size === product.priceOptions.length &&
      product.price === Math.min(...product.priceOptions.map((option) => option.price))
    )) &&
    (!Object.hasOwn(product, "images") || (
      Array.isArray(product.images) &&
      product.images.length > 0 &&
      product.images.length <= 8 &&
      product.images.every((image) => typeof image === "string" && /^https:\/\/\S{1,2040}$/.test(image)) &&
      product.images[0] === product.image
    )),
  );
  if (!validProducts) throw new Error("The order store has an invalid product catalog.");
  return store;
}

function productForResponse(product) {
  return {
    ...product,
    status: product.stock === 0 ? "out-of-stock" : "available",
  };
}

function validateImage(image) {
  if (typeof image !== "string") {
    throw new APIError(400, "invalid_product", "Upload a PNG, JPEG, or WebP product image.");
  }
  const match = /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/]*={0,2})$/.exec(image);
  if (!match) throw new APIError(400, "invalid_product", "Upload a PNG, JPEG, or WebP product image.");
  const bytes = Buffer.from(match[2], "base64");
  if (bytes.length === 0 || bytes.length > PRODUCT_IMAGE_MAX_BYTES ||
      bytes.toString("base64") !== match[2]) {
    throw new APIError(400, "invalid_product", "Product images must be no larger than 1 MB.");
  }
  const isPng = match[1] === "image/png" &&
    bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const isJpeg = match[1] === "image/jpeg" &&
    bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const isWebp = match[1] === "image/webp" &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.toString("ascii", 8, 12) === "WEBP";
  if (!isPng && !isJpeg && !isWebp) {
    throw new APIError(400, "invalid_product", "The image data does not match its file type.");
  }
  return image;
}

function validateProductInput(body, existingProduct = null) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new APIError(400, "invalid_product", "Send a product object.");
  }
  const allowedFields = new Set(["name", "description", "category", "material", "price", "stock", "image"]);
  if (Object.keys(body).some((key) => !allowedFields.has(key))) {
    throw new APIError(400, "invalid_product", "The product contains an unsupported field.");
  }
  const product = existingProduct ? { ...existingProduct } : {};
  const fields = existingProduct
    ? Object.keys(body)
    : ["name", "description", "category", "material", "price", "stock", "image"];
  for (const field of fields) {
    if (!Object.hasOwn(body, field)) {
      throw new APIError(400, "invalid_product", `${field} is required.`);
    }
    const value = body[field];
    if (field === "name" || field === "description") {
      const maxLength = field === "name" ? 100 : 1000;
      if (typeof value !== "string" || !value.trim() || value.trim().length > maxLength) {
        throw new APIError(400, "invalid_product", `${field} must be between 1 and ${maxLength} characters.`);
      }
      product[field] = value.trim();
    } else if (field === "category") {
      if (typeof value !== "string" || !PRODUCT_CATEGORIES.has(value)) {
        throw new APIError(400, "invalid_product", "Choose a valid product category.");
      }
      product.category = value;
    } else if (field === "material") {
      if (!PRODUCT_MATERIALS.has(value)) {
        throw new APIError(400, "invalid_product", "Choose Satin Ribbon or Fuzzy Wire as the material.");
      }
      product.material = value;
    } else if (field === "price") {
      if (!Number.isSafeInteger(value) || value < 1 || value > PRODUCT_PRICE_MAX) {
        throw new APIError(400, "invalid_product", `Price must be a whole number from ₱1 to ₱${PRODUCT_PRICE_MAX}.`);
      }
      product.price = value;
    } else if (field === "stock") {
      if (!Number.isSafeInteger(value) || value < 0 || value > 99999) {
        throw new APIError(400, "invalid_product", "Stock must be a whole number from 0 to 99,999.");
      }
      product.stock = value;
    } else if (field === "image") {
      product.image = value === null && existingProduct ? null : validateImage(value);
    }
  }
  return product;
}

function adminAuthentication(options = {}) {
  return (request, response, next) => {
    const username = options.adminUsername ?? process.env.ADMIN_USERNAME;
    const password = options.adminPassword ?? process.env.ADMIN_PASSWORD;
    if (!username || !password) {
      response.status(503).json({
        error: "admin_not_configured",
        message: "Admin access is not configured on the API server.",
      });
      return;
    }

    const authorization = request.get("Authorization") || "";
    const match = /^Basic ([A-Za-z0-9+/]+=*)$/.exec(authorization);
    let suppliedUsername = "";
    let suppliedPassword = "";
    if (match) {
      const decoded = Buffer.from(match[1], "base64");
      if (decoded.toString("base64").replace(/=+$/, "") === match[1].replace(/=+$/, "")) {
        const credentials = decoded.toString("utf8");
        const separator = credentials.indexOf(":");
        if (separator >= 0) {
          suppliedUsername = credentials.slice(0, separator);
          suppliedPassword = credentials.slice(separator + 1);
        }
      }
    }
    const matchesExpected = (supplied, expected) => crypto.timingSafeEqual(
      crypto.createHash("sha256").update(supplied).digest(),
      crypto.createHash("sha256").update(expected).digest(),
    );
    if (!matchesExpected(suppliedUsername, username) || !matchesExpected(suppliedPassword, password)) {
      response.set("WWW-Authenticate", 'Basic realm="The House of Petals Admin", charset="UTF-8"');
      response.status(401).json({ error: "admin_auth_required", message: "Valid admin credentials are required." });
      return;
    }
    next();
  };
}

function productIdForName(name, products) {
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30) || "handmade-flower";
  let productId;
  do {
    productId = `${base}-${crypto.randomBytes(3).toString("hex")}`;
  } while (products.some((product) => product.id === productId));
  return productId;
}

function enqueueMutation(queueState, operation) {
  const pending = queueState.current.then(operation);
  queueState.current = pending.then(() => undefined, () => undefined);
  return pending;
}

function requiredText(value, field, maxLength) {
  if (typeof value !== "string") {
    throw new APIError(400, "invalid_order", `${field} is required.`);
  }
  const normalized = value.trim();
  if (!normalized || normalized.length > maxLength) {
    throw new APIError(400, "invalid_order", `${field} must be between 1 and ${maxLength} characters.`);
  }
  return normalized;
}

function optionalText(value, field, maxLength) {
  if (value === undefined || value === null || value === "") return "";
  if (typeof value !== "string" || value.length > maxLength) {
    throw new APIError(400, "invalid_order", `${field} must be no more than ${maxLength} characters.`);
  }
  return value.trim();
}

function getPhilippinesDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return new Date(Date.UTC(Number(values.year), Number(values.month) - 1, Number(values.day)));
}

function formatISODate(date) {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}

function getEarliestDeliveryDate(now = new Date()) {
  const earliest = getPhilippinesDate(now);
  let businessDays = 0;
  while (businessDays < MINIMUM_LEAD_BUSINESS_DAYS) {
    earliest.setUTCDate(earliest.getUTCDate() + 1);
    const day = earliest.getUTCDay();
    if (day !== 0 && day !== 6) businessDays += 1;
  }
  return formatISODate(earliest);
}

function validateDeliveryDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new APIError(400, "invalid_order", "Choose a valid delivery date.");
  }
  const parsed = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime()) || formatISODate(parsed) !== value) {
    throw new APIError(400, "invalid_order", "Choose a valid delivery date.");
  }
  const earliest = getEarliestDeliveryDate();
  if (value < earliest) {
    throw new APIError(400, "invalid_order", `Choose a delivery date on or after ${earliest}.`);
  }
  return value;
}

function normalizeCheckout(body, inventory, products) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new APIError(400, "invalid_order", "Send an order object.");
  }
  const customerInput = body.customer;
  const deliveryInput = body.delivery;
  if (!customerInput || typeof customerInput !== "object" || Array.isArray(customerInput) ||
      !deliveryInput || typeof deliveryInput !== "object" || Array.isArray(deliveryInput)) {
    throw new APIError(400, "invalid_order", "Customer and delivery details are required.");
  }

  const customer = {
    name: requiredText(customerInput.name, "Name", 100),
    contactNumber: requiredText(customerInput.contactNumber, "Contact number", 20),
    email: requiredText(customerInput.email, "Email address", 160),
  };
  const contactDigits = customer.contactNumber.replace(/\D/g, "");
  if (!/^[0-9+() -]{7,20}$/.test(customer.contactNumber) || contactDigits.length < 7 || contactDigits.length > 15) {
    throw new APIError(400, "invalid_order", "Enter a valid contact number.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
    throw new APIError(400, "invalid_order", "Enter a valid email address.");
  }

  const delivery = {
    address: requiredText(deliveryInput.address, "Delivery address", 350),
    cityRegion: requiredText(deliveryInput.cityRegion, "City or province", 100),
    zone: deliveryInput.zone,
    date: validateDeliveryDate(deliveryInput.date),
  };
  if (typeof delivery.zone !== "string" || !Object.hasOwn(DELIVERY_ZONES, delivery.zone)) {
    throw new APIError(400, "invalid_order", "Choose a valid delivery area.");
  }

  if (typeof body.paymentMethod !== "string" || !Object.hasOwn(PAYMENT_CODES, body.paymentMethod)) {
    throw new APIError(400, "invalid_order", "Choose a valid payment method.");
  }
  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 20) {
    throw new APIError(400, "invalid_order", "An order must contain between 1 and 20 items.");
  }

  const productQuantities = new Map();
  const productItems = [];
  const customItems = [];
  for (const item of body.items) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new APIError(400, "invalid_order", "An order item is invalid.");
    }
    if (!Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) {
      throw new APIError(400, "invalid_order", "Item quantities must be between 1 and 99.");
    }

    if (item.type === "product") {
      if (typeof item.productId !== "string" || !/^[a-z0-9-]{1,40}$/.test(item.productId)) {
        throw new APIError(400, "invalid_order", "A product identifier is invalid.");
      }
      const product = products.find((entry) => entry.id === item.productId);
      if (!product) {
        throw new APIError(400, "invalid_order", "A product in this order is not available.");
      }
      let variantId;
      if (Array.isArray(product.priceOptions)) {
        if (typeof item.variantId !== "string" ||
            !product.priceOptions.some((option) => option.id === item.variantId)) {
          throw new APIError(400, "invalid_order", "Choose a valid bill count for this bouquet.");
        }
        variantId = item.variantId;
      } else if (item.variantId !== undefined) {
        throw new APIError(400, "invalid_order", "This product does not have selectable price options.");
      }

      const quantity = (productQuantities.get(item.productId) || 0) + item.quantity;
      if (quantity > 99) throw new APIError(400, "invalid_order", "The requested product quantity is too large.");
      productQuantities.set(item.productId, quantity);
      const existingLine = productItems.find((line) =>
        line.productId === item.productId && line.variantId === variantId);
      if (existingLine) existingLine.quantity += item.quantity;
      else productItems.push({
        type: "product",
        productId: item.productId,
        ...(variantId ? { variantId } : {}),
        quantity: item.quantity,
      });
      continue;
    }

    if (item.type !== "custom") {
      throw new APIError(400, "invalid_order", "An order item type is not supported.");
    }
    const input = item.customization;
    if (!input || typeof input !== "object" || Array.isArray(input)) {
      throw new APIError(400, "invalid_order", "Custom bouquet choices are required.");
    }
    if (typeof input.flowerType !== "string" || !CUSTOM_FLOWER_TYPES.has(input.flowerType)) {
      throw new APIError(400, "invalid_order", "Choose a valid custom flower material.");
    }
    const bouquetStyle = input.bouquetStyle === undefined ? "round-bouquet" : input.bouquetStyle;
    if (typeof bouquetStyle !== "string" || !CUSTOM_BOUQUET_STYLES.has(bouquetStyle)) {
      throw new APIError(400, "invalid_order", "Choose Round Bouquet or Layered Style.");
    }
    if (!Number.isSafeInteger(input.flowerCount) || input.flowerCount < 3 || input.flowerCount > 12) {
      throw new APIError(400, "invalid_order", "Custom bouquets must contain 3 to 12 flowers.");
    }
    if (!Array.isArray(input.flowerColors) || input.flowerColors.length < 1 ||
        input.flowerColors.length > 3 || input.flowerColors.some((color) => !FLOWER_COLORS.has(color)) ||
        new Set(input.flowerColors).size !== input.flowerColors.length) {
      throw new APIError(400, "invalid_order", "Choose one to three valid flower colors.");
    }
    if (!WRAPPER_COLORS.has(input.wrapperColor) || !RIBBON_COLORS.has(input.ribbonColor)) {
      throw new APIError(400, "invalid_order", "Choose a valid wrapper and ribbon color.");
    }
    let stems;
    let stemSubtotal;
    if (Object.hasOwn(input, "stems")) {
      const prices = CUSTOM_STEM_PRICES[input.flowerType];
      if (!prices || !Array.isArray(input.stems) || input.stems.length < 1 ||
          input.stems.length > Object.keys(prices).length) {
        throw new APIError(400, "invalid_order", "Choose one or more valid stems for the selected flower material.");
      }

      const selectedStems = new Set();
      let totalStemCount = 0;
      stemSubtotal = 0;
      stems = input.stems.map((stem) => {
        if (!stem || typeof stem !== "object" || Array.isArray(stem) ||
            typeof stem.type !== "string" || !Object.hasOwn(prices, stem.type) ||
            !Number.isSafeInteger(stem.quantity) || stem.quantity < 1 || stem.quantity > 12 ||
            selectedStems.has(stem.type)) {
          throw new APIError(400, "invalid_order", "A selected stem or its quantity is invalid.");
        }
        selectedStems.add(stem.type);
        totalStemCount += stem.quantity;
        stemSubtotal += prices[stem.type] * stem.quantity;
        return { type: stem.type, quantity: stem.quantity };
      });
      if (totalStemCount !== input.flowerCount) {
        throw new APIError(400, "invalid_order", "Stem quantities must add up to the selected bouquet total.");
      }
    } else {
      stemSubtotal = CUSTOM_LEGACY_PER_FLOWER_RATES[input.flowerType] * input.flowerCount;
    }
    customItems.push({
      type: "custom",
      quantity: item.quantity,
      customization: {
        flowerType: input.flowerType,
        bouquetStyle,
        flowerColors: [...input.flowerColors],
        flowerCount: input.flowerCount,
        ...(stems ? { stems } : {}),
        stemSubtotal,
        wrapperColor: input.wrapperColor,
        ribbonColor: input.ribbonColor,
        message: optionalText(input.message, "Personal message", 120),
        specialInstructions: optionalText(input.specialInstructions, "Special instructions", 300),
      },
    });
  }

  const items = [
    ...productItems,
    ...customItems,
  ];
  return {
    customer,
    delivery,
    paymentMethod: body.paymentMethod,
    items,
    inventory,
  };
}

function base64(value) {
  return Buffer.from(value, "utf8").toString("base64");
}

function cobolInputFor(order, inventory, products) {
  const lines = [[
    "ORDER",
    base64(order.customer.name),
    base64(order.customer.contactNumber),
    base64(order.customer.email),
    base64(order.delivery.address),
    base64(order.delivery.cityRegion),
    DELIVERY_ZONES[order.delivery.zone].code,
    order.delivery.date.replace(/-/g, ""),
    PAYMENT_CODES[order.paymentMethod],
  ].join("|")];

  for (const item of order.items) {
    if (item.type === "product") {
      const product = products.find((entry) => entry.id === item.productId);
      if (!product) throw new APIError(400, "invalid_order", "A product in this order is not available.");
      const selectedOption = item.variantId
        ? product.priceOptions?.find((option) => option.id === item.variantId)
        : null;
      if (item.variantId && !selectedOption) {
        throw new APIError(400, "invalid_order", "A selected product price option is not available.");
      }
      const available = inventory[item.productId] || 0;
      lines.push([
        "ITEM",
        "PRODUCT",
        item.productId,
        String(item.quantity).padStart(4, "0"),
        String(available).padStart(5, "0"),
        String(selectedOption?.price ?? product.price).padStart(8, "0"),
      ].join("|"));
      continue;
    }

    const customization = item.customization;
    const colors = customization.flowerColors.map(base64);
    while (colors.length < 3) colors.push("");
    lines.push([
      "ITEM",
      "CUSTOM",
      customization.flowerType.toUpperCase(),
      String(customization.flowerCount).padStart(2, "0"),
      String(item.quantity).padStart(4, "0"),
      String(customization.stemSubtotal).padStart(8, "0"),
      String(customization.flowerColors.length),
      ...colors,
      base64(customization.wrapperColor),
      base64(customization.ribbonColor),
      base64(customization.message),
      base64(customization.specialInstructions),
    ].join("|"));
  }
  lines.push("END");
  return `${lines.join("\n")}\n`;
}

function parseCobolOutput(stdout) {
  const lines = stdout.trim().split(/\r?\n/).filter(Boolean);
  const errorLine = lines.find((line) => line.startsWith("ERROR|"));
  if (errorLine) {
    const [, code, message] = errorLine.split("|");
    const status = code === "stock" ? 409 : 400;
    throw new APIError(status, code || "order_error", message || "The order could not be processed.");
  }

  const summaryLine = lines.find((line) => line.startsWith("OK|"));
  if (!summaryLine) throw new Error("The COBOL processor returned an incomplete response.");
  const [, subtotalText, deliveryFeeText, totalText] = summaryLine.split("|");
  const subtotal = Number(subtotalText);
  const deliveryFee = Number(deliveryFeeText);
  const total = Number(totalText);
  if (![subtotal, deliveryFee, total].every(Number.isSafeInteger) || subtotal < 0 ||
      deliveryFee < 0 || total !== subtotal + deliveryFee) {
    throw new Error("The COBOL processor returned invalid order totals.");
  }

  const inventory = {};
  for (const line of lines.filter((entry) => entry.startsWith("STOCK|"))) {
    const [, productId, remaining] = line.split("|");
    const quantity = Number(remaining);
    if (!productId || !Number.isSafeInteger(quantity) || quantity < 0) {
      throw new Error("The COBOL processor returned invalid inventory data.");
    }
    inventory[productId] = quantity;
  }
  return { subtotal, deliveryFee, total, inventory };
}

function runCobol(input, cobolBinary) {
  const temporaryDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "petal-house-order-"));
  const inputPath = path.join(temporaryDirectory, "request.txt");
  try {
    fs.writeFileSync(inputPath, input, { encoding: "utf8", mode: 0o600, flag: "wx" });
  } catch (error) {
    fs.rmSync(temporaryDirectory, { recursive: true, force: true });
    throw error;
  }

  return new Promise((resolve, reject) => {
    let stdout = "";
    let stderr = "";
    let timedOut = false;
    let outputExceeded = false;
    let completed = false;
    const child = spawn(cobolBinary, [], {
      cwd: __dirname,
      env: { ...process.env, PETAL_HOUSE_COBOL_INPUT: inputPath },
      stdio: ["ignore", "pipe", "pipe"],
    });
    const timeout = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, 5000);

    const finish = (error, result) => {
      if (completed) return;
      completed = true;
      clearTimeout(timeout);
      fs.rmSync(temporaryDirectory, { recursive: true, force: true });
      if (error) reject(error);
      else resolve(result);
    };

    child.stdout.setEncoding("utf8");
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
      if (stdout.length > 65536) {
        outputExceeded = true;
        child.kill("SIGKILL");
      }
    });
    child.stderr.setEncoding("utf8");
    child.stderr.on("data", (chunk) => {
      if (stderr.length < 4096) stderr += chunk.slice(0, 4096 - stderr.length);
    });
    child.once("error", (error) => finish(error));
    child.once("close", (code) => {
      if (timedOut) {
        finish(new Error("The COBOL order processor timed out."));
        return;
      }
      if (outputExceeded) {
        finish(new Error("The COBOL order processor returned too much output."));
        return;
      }
      try {
        const result = parseCobolOutput(stdout);
        if (code !== 0) throw new Error(`COBOL exited with status ${code}: ${stderr.trim()}`);
        finish(null, result);
      } catch (error) {
        finish(error);
      }
    });
  });
}

async function processCheckout(body, dataDir, cobolBinary) {
  const store = readStore(dataDir);
  const order = normalizeCheckout(body, store.inventory, store.products);
  const result = await runCobol(cobolInputFor(order, store.inventory, store.products), cobolBinary);
  const orderId = `PH-${crypto.randomUUID().split("-")[0].toUpperCase()}`;
  const nextInventory = { ...store.inventory, ...result.inventory };
  const nextProducts = store.products.map((product) => ({
    ...product,
    stock: nextInventory[product.id],
  }));
  const orderRecord = {
    orderId,
    createdAt: new Date().toISOString(),
    customer: order.customer,
    delivery: order.delivery,
    paymentMethod: order.paymentMethod,
    items: order.items,
    subtotal: result.subtotal,
    deliveryFee: result.deliveryFee,
    total: result.total,
    status: "received",
  };
  writeStore(dataDir, {
    version: 1,
    inventory: nextInventory,
    products: nextProducts,
    orders: [...store.orders, orderRecord],
  });
  return {
    orderId,
    status: "received",
    subtotal: result.subtotal,
    deliveryFee: result.deliveryFee,
    total: result.total,
  };
}

function createApp(options = {}) {
  const dataDir = options.dataDir || DEFAULT_DATA_DIR;
  const cobolBinary = options.cobolBinary || DEFAULT_COBOL_BINARY;
  const allowedOrigin = options.frontendOrigin || process.env.FRONTEND_ORIGIN || "*";
  const app = express();
  const mutationQueue = { current: Promise.resolve() };
  const requireAdmin = adminAuthentication(options);

  app.disable("x-powered-by");
  app.use((request, response, next) => {
    const origin = request.get("Origin");
    if (origin && allowedOrigin !== "*" && origin !== allowedOrigin) {
      response.status(403).json({ error: "origin_not_allowed", message: "This website is not allowed to submit orders." });
      return;
    }
    if (allowedOrigin === "*") response.set("Access-Control-Allow-Origin", "*");
    else if (origin === allowedOrigin) {
      response.set("Access-Control-Allow-Origin", allowedOrigin);
      response.vary("Origin");
    }
    response.set("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
    response.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
    if (request.method === "OPTIONS") {
      response.sendStatus(204);
      return;
    }
    next();
  });
  app.use("/api/products", PRODUCT_JSON_PARSER);
  app.use(express.json({ limit: "32kb", strict: true }));

  app.get("/api/health", (_request, response) => {
    response.json({ ok: true, service: "petal-house-api" });
  });

  app.get("/api/inventory", (_request, response, next) => {
    try {
      const { inventory } = readStore(dataDir);
      response.json({ inventory });
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/products", (_request, response, next) => {
    try {
      const { products } = readStore(dataDir);
      response.json({ products: products.map(productForResponse) });
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/products/:productId", (request, response, next) => {
    try {
      const { products } = readStore(dataDir);
      const product = products.find((entry) => entry.id === request.params.productId);
      if (!product) throw new APIError(404, "product_not_found", "That product could not be found.");
      response.json({ product: productForResponse(product) });
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/products", requireAdmin, async (request, response, next) => {
    try {
      const productInput = validateProductInput(request.body);
      const product = await enqueueMutation(mutationQueue, () => {
        const store = readStore(dataDir);
        if (store.products.length >= 1000) {
          throw new APIError(409, "product_limit", "The product catalog has reached its limit.");
        }
        const now = new Date().toISOString();
        const createdProduct = {
          id: productIdForName(productInput.name, store.products),
          ...productInput,
          createdAt: now,
          updatedAt: now,
        };
        writeStore(dataDir, {
          ...store,
          inventory: { ...store.inventory, [createdProduct.id]: createdProduct.stock },
          products: [...store.products, createdProduct],
        });
        return createdProduct;
      });
      response.status(201).json({ product: productForResponse(product) });
    } catch (error) {
      next(error);
    }
  });

  app.patch("/api/products/:productId", requireAdmin, async (request, response, next) => {
    try {
      const product = await enqueueMutation(mutationQueue, () => {
        const store = readStore(dataDir);
        const index = store.products.findIndex((entry) => entry.id === request.params.productId);
        if (index < 0) throw new APIError(404, "product_not_found", "That product could not be found.");
        const updated = {
          ...validateProductInput(request.body, store.products[index]),
          updatedAt: new Date().toISOString(),
        };
        const products = [...store.products];
        products[index] = updated;
        writeStore(dataDir, {
          ...store,
          inventory: { ...store.inventory, [updated.id]: updated.stock },
          products,
        });
        return updated;
      });
      response.json({ product: productForResponse(product) });
    } catch (error) {
      next(error);
    }
  });

  app.delete("/api/products/:productId", requireAdmin, async (request, response, next) => {
    try {
      await enqueueMutation(mutationQueue, () => {
        const store = readStore(dataDir);
        if (!store.products.some((entry) => entry.id === request.params.productId)) {
          throw new APIError(404, "product_not_found", "That product could not be found.");
        }
        const inventory = { ...store.inventory };
        delete inventory[request.params.productId];
        writeStore(dataDir, {
          ...store,
          inventory,
          products: store.products.filter((entry) => entry.id !== request.params.productId),
        });
      });
      response.sendStatus(204);
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/checkout", (request, response) => {
    const operation = enqueueMutation(mutationQueue, () => processCheckout(request.body, dataDir, cobolBinary));
    operation.then(
      (order) => response.status(201).json(order),
      (error) => {
        if (error instanceof APIError) {
          response.status(error.status).json({ error: error.code, message: error.message });
          return;
        }
        console.error("Checkout processing failed.", error);
        response.status(500).json({ error: "checkout_failed", message: "We couldn’t place your order. Please try again." });
      },
    );
  });

  app.use((error, _request, response, next) => {
    if (response.headersSent) {
      next(error);
      return;
    }
    if (error instanceof APIError) {
      response.status(error.status).json({ error: error.code, message: error.message });
      return;
    }
    const status = error.status === 413 ? 413 : error.status === 400 ? 400 : 500;
    response.status(status).json({
      error: status === 413 ? "request_too_large" : status === 400 ? "invalid_json" : "internal_error",
      message: status === 413 ? "The order request is too large." : status === 400 ? "The request body must be valid JSON." : "The request could not be processed.",
    });
  });
  return app;
}

function startServer() {
  const cobolBinary = compileCobol();
  readStore(DEFAULT_DATA_DIR);
  const app = createApp({ cobolBinary });
  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`The House of Petals API is listening on port ${PORT}.`);
  });
  server.on("error", (error) => {
    console.error("The House of Petals API could not start.", error);
    process.exitCode = 1;
  });
  return server;
}

if (require.main === module) startServer();

module.exports = {
  APIError,
  compileCobol,
  createApp,
  getEarliestDeliveryDate,
  normalizeCheckout,
  parseCobolOutput,
  startServer,
};
