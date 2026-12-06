"use strict";

const apiBase = (window.PETAL_HOUSE_API_URL || "").replace(/\/$/, "");
const loginPanel = document.querySelector("#login-panel");
const loginForm = document.querySelector("#login-form");
const loginMessage = document.querySelector("#login-message");
const dashboard = document.querySelector("#dashboard");
const dashboardMessage = document.querySelector("#dashboard-message");
const productForm = document.querySelector("#product-form");
const productList = document.querySelector("#product-list");
const productMessage = document.querySelector("#product-message");
const imageInput = productForm.elements.image;
const imagePreview = document.querySelector("#image-preview");
const previewImage = document.querySelector("#image-preview-img");
const previewLabel = document.querySelector("#image-preview-label");
const searchInput = document.querySelector("#product-search");
let authorization = "";
let products = [];
let inventory = {};
let pendingImage = "";

const categoryLabels = {
  "satin-ribbon": "Satin Ribbon Flowers",
  "fuzzy-wire": "Fuzzy Wire Flowers",
  "mini-bouquets": "Mini Bouquets",
  "customized-bouquets": "Customized Bouquets",
  "gift-sets": "Gift Sets",
  "mixed-bouquets": "Mixed Bouquets",
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function setMessage(element, message, isError = false) {
  element.textContent = message;
  element.classList.toggle("is-error", isError);
}

function basicAuthorization(username, password) {
  const bytes = new TextEncoder().encode(`${username}:${password}`);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return `Basic ${btoa(binary)}`;
}

function apiUrl(path) {
  if (!apiBase) throw new Error("The API URL is not configured in js/config.js.");
  return `${apiBase}${path}`;
}

async function apiRequest(path, options = {}) {
  const response = await fetch(apiUrl(path), {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(authorization ? { Authorization: authorization } : {}),
      ...options.headers,
    },
  });
  if (!response.ok) {
    const result = response.status === 204 ? {} : await response.json().catch(() => ({}));
    const error = new Error(result.message || `The request failed (${response.status}).`);
    error.status = response.status;
    error.apiCode = result.error;
    throw error;
  }
  return response.status === 204 ? null : response.json();
}

function formatPrice(amount) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(amount);
}

async function loadCatalog() {
  const [catalogResult, inventoryResult] = await Promise.all([
    apiRequest("/api/products"),
    apiRequest("/api/inventory"),
  ]);
  if (!Array.isArray(catalogResult.products) ||
      !inventoryResult.inventory || typeof inventoryResult.inventory !== "object") {
    throw new Error("The API returned an invalid catalog or inventory.");
  }
  products = catalogResult.products;
  inventory = inventoryResult.inventory;
  renderCatalog();
  renderSummary();
}

function renderSummary() {
  document.querySelector("#product-count").textContent = String(products.length);
  const stocks = products.map((product) => inventory[product.id]);
  document.querySelector("#stock-count").textContent =
    String(stocks.reduce((total, stock) => total + (Number.isSafeInteger(stock) ? stock : 0), 0));
  document.querySelector("#low-stock-count").textContent =
    String(stocks.filter((stock) => Number.isSafeInteger(stock) && stock <= 2).length);
}

function renderCatalog() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = products.filter((product) =>
    `${product.name} ${product.category} ${product.material}`.toLowerCase().includes(query));
  if (!filtered.length) {
    productList.innerHTML = `<p class="empty-state">${products.length
      ? "No products match your search."
      : "Your catalog is empty. Add your first handmade bloom."}</p>`;
    return;
  }

  productList.innerHTML = filtered.map((product) => {
    const stock = inventory[product.id] ?? product.stock;
    const thumbnail = product.image
      ? `<img src="${escapeHtml(product.image)}" alt="" loading="lazy">`
      : "✿";
    return `
      <article class="product-row">
        <div class="product-thumb">${thumbnail}</div>
        <div class="product-row-copy">
          <strong>${escapeHtml(product.name)}</strong>
          <span>${escapeHtml(categoryLabels[product.category] || product.category)} · ${escapeHtml(product.material)} · ${formatPrice(product.price)}</span>
          <span class="product-stock">${stock} in stock</span>
        </div>
        <div class="product-row-actions">
          <button class="text-button" type="button" data-edit-product="${escapeHtml(product.id)}">Edit</button>
          <button class="text-button is-danger" type="button" data-delete-product="${escapeHtml(product.id)}">Delete</button>
        </div>
      </article>
    `;
  }).join("");
}

function resetForm() {
  productForm.reset();
  productForm.elements.productId.value = "";
  pendingImage = "";
  imagePreview.hidden = true;
  previewImage.removeAttribute("src");
  document.querySelector("#editor-title").textContent = "Add a new bloom.";
  document.querySelector("#save-product").innerHTML = 'Add product <span aria-hidden="true">→</span>';
  document.querySelector("#cancel-edit").hidden = true;
  setMessage(productMessage, "");
}

function startEditing(productId) {
  const product = products.find((entry) => entry.id === productId);
  if (!product) return;
  productForm.elements.productId.value = product.id;
  productForm.elements.name.value = product.name;
  productForm.elements.description.value = product.description;
  productForm.elements.category.value = product.category;
  productForm.elements.material.value = product.material;
  productForm.elements.price.value = String(product.price);
  productForm.elements.stock.value = String(inventory[product.id] ?? product.stock);
  imageInput.value = "";
  pendingImage = "";
  document.querySelector("#editor-title").textContent = "Edit this bloom.";
  document.querySelector("#save-product").innerHTML = 'Save changes <span aria-hidden="true">→</span>';
  document.querySelector("#cancel-edit").hidden = false;
  imagePreview.hidden = !product.image;
  if (product.image) {
    previewImage.src = product.image;
    previewLabel.textContent = "Current image · choose a new file to replace";
  }
  setMessage(productMessage, "");
  document.querySelector("#editor-title").scrollIntoView({ behavior: "smooth", block: "start" });
}

function readImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result));
    reader.addEventListener("error", () => reject(new Error("The selected image could not be read.")));
    reader.readAsDataURL(file);
  });
}

async function verifyCredentials(username, password) {
  authorization = basicAuthorization(username, password);
  try {
    // Product IDs cannot contain underscores, so this protected delete lookup cannot delete a real item.
    await apiRequest("/api/products/_admin-auth-check", { method: "DELETE" });
  } catch (error) {
    if (error.status === 404 && error.apiCode === "product_not_found") return;
    authorization = "";
    throw error.status === 401
      ? new Error("Those admin credentials were not accepted.")
      : error;
  }
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = loginForm.querySelector('button[type="submit"]');
  button.disabled = true;
  setMessage(loginMessage, "Checking access…");
  try {
    await verifyCredentials(loginForm.elements.username.value, loginForm.elements.password.value);
    loginForm.elements.password.value = "";
    loginPanel.hidden = true;
    dashboard.hidden = false;
    setMessage(loginMessage, "");
    try {
      await loadCatalog();
      setMessage(dashboardMessage, "");
    } catch (error) {
      setMessage(dashboardMessage, error.message || "The catalog could not be loaded.", true);
    }
  } catch (error) {
    setMessage(loginMessage, error.message || "Could not connect to the product API.", true);
  } finally {
    button.disabled = false;
  }
});

productForm.addEventListener("change", async (event) => {
  if (event.target !== imageInput) return;
  const file = imageInput.files[0];
  pendingImage = "";
  if (!file) return;
  if (file.size > 1024 * 1024) {
    imageInput.value = "";
    setMessage(productMessage, "Choose an image no larger than 1 MB.", true);
    return;
  }
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    imageInput.value = "";
    setMessage(productMessage, "Choose a PNG, JPEG, or WebP image.", true);
    return;
  }
  try {
    pendingImage = await readImage(file);
    previewImage.src = pendingImage;
    previewLabel.textContent = file.name;
    imagePreview.hidden = false;
    setMessage(productMessage, "");
  } catch (error) {
    setMessage(productMessage, error.message, true);
  }
});

productForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(productForm);
  const productId = formData.get("productId");
  const product = {
    name: formData.get("name"),
    description: formData.get("description"),
    category: formData.get("category"),
    material: formData.get("material"),
    price: Number(formData.get("price")),
    stock: Number(formData.get("stock")),
  };
  if (pendingImage) product.image = pendingImage;
  else if (!productId) {
    setMessage(productMessage, "Choose an image for this product.", true);
    return;
  }

  const button = document.querySelector("#save-product");
  button.disabled = true;
  setMessage(productMessage, productId ? "Saving changes…" : "Adding product…");
  try {
    await apiRequest(productId ? `/api/products/${encodeURIComponent(productId)}` : "/api/products", {
      method: productId ? "PATCH" : "POST",
      body: JSON.stringify(product),
    });
    resetForm();
    try {
      await loadCatalog();
      setMessage(dashboardMessage, productId ? "Product updated." : "Product added to the catalog.");
    } catch (error) {
      setMessage(dashboardMessage, `Saved, but the catalog could not be refreshed: ${error.message}`, true);
    }
  } catch (error) {
    setMessage(productMessage, error.message || "The product could not be saved.", true);
  } finally {
    button.disabled = false;
  }
});

productList.addEventListener("click", async (event) => {
  const editButton = event.target.closest("[data-edit-product]");
  if (editButton) {
    startEditing(editButton.dataset.editProduct);
    return;
  }
  const deleteButton = event.target.closest("[data-delete-product]");
  if (!deleteButton) return;
  const product = products.find((entry) => entry.id === deleteButton.dataset.deleteProduct);
  if (!product || !window.confirm(`Delete “${product.name}” from the catalog?`)) return;
  deleteButton.disabled = true;
  try {
    await apiRequest(`/api/products/${encodeURIComponent(product.id)}`, { method: "DELETE" });
    if (productForm.elements.productId.value === product.id) resetForm();
    try {
      await loadCatalog();
      setMessage(dashboardMessage, `${product.name} was deleted.`);
    } catch (error) {
      setMessage(dashboardMessage, `Deleted, but the catalog could not be refreshed: ${error.message}`, true);
    }
  } catch (error) {
    deleteButton.disabled = false;
    setMessage(dashboardMessage, error.message || "The product could not be deleted.", true);
  }
});

searchInput.addEventListener("input", renderCatalog);
document.querySelector("#cancel-edit").addEventListener("click", resetForm);
document.querySelector("#logout-button").addEventListener("click", () => {
  authorization = "";
  products = [];
  inventory = {};
  resetForm();
  dashboard.hidden = true;
  loginPanel.hidden = false;
  loginForm.reset();
  renderSummary();
  setMessage(dashboardMessage, "");
});
