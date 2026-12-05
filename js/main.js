const products = [
  {
    id: "pink-fairy",
    name: "Pink Fairy",
    description: "A layered pink satin ribbon bouquet, handmade to last.",
    material: "Satin ribbon",
    price: 699,
    stock: 5,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/ef/8f/94/ef8f94a6dd0049425184f2dc5b4a4a51.jpg",
    collection: "satin-ribbon",
    style: "layered-style",
    featured: false,
  },
  {
    id: "lovely-lily",
    name: "Lovely Lily",
    description: "A graceful lily-inspired bouquet in layered satin ribbon.",
    material: "Satin ribbon",
    price: 499,
    stock: 5,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/f9/ed/5f/f9ed5fea14654a1c0853f02bceabf61b.jpg",
    collection: "satin-ribbon",
    style: "layered-style",
    featured: false,
  },
  {
    id: "flawless-white",
    name: "Flawless White",
    description: "A timeless white satin ribbon bouquet with layered blooms.",
    material: "Satin ribbon",
    price: 759,
    stock: 3,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/cf/9b/66/cf9b66d06d251f5bcaeba71c010ffb71.jpg",
    collection: "satin-ribbon",
    style: "layered-style",
    featured: false,
  },
  {
    id: "rosey",
    name: "Rosey",
    description: "A rosy satin ribbon bouquet, carefully layered by hand.",
    material: "Satin ribbon",
    price: 399,
    stock: 5,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/f6/10/c0/f610c01e1c8aca59db0b3576211e64f3.jpg",
    collection: "satin-ribbon",
    style: "layered-style",
    featured: false,
  },
  {
    id: "wine",
    name: "Wine",
    description: "A rich-toned satin ribbon bouquet with layered petals.",
    material: "Satin ribbon",
    price: 399,
    stock: 5,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/bc/9a/40/bc9a40089fd1b1936a540ceb171b65b7.jpg",
    collection: "satin-ribbon",
    style: "layered-style",
    featured: false,
  },
  {
    id: "royal",
    name: "Royal",
    description: "A regal satin ribbon bouquet, shaped in a layered style.",
    material: "Satin ribbon",
    price: 399,
    stock: 6,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/29/47/2e/29472eef2e225b2fd30e4f334bc57109.jpg",
    collection: "satin-ribbon",
    style: "layered-style",
    featured: false,
  },
  {
    id: "pinky-rose",
    name: "Pinky Rose",
    description: "A pink rose-inspired satin ribbon bouquet with layered petals.",
    material: "Satin ribbon",
    price: 399,
    stock: 5,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/32/f0/00/32f0007d9f633232d785d7374c20ee9c.jpg",
    collection: "satin-ribbon",
    style: "layered-style",
    featured: false,
  },
  {
    id: "ethernal",
    name: "Ethernal",
    description: "A classic round satin ribbon bouquet, handcrafted to last.",
    material: "Satin ribbon",
    price: 949,
    stock: 3,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/736x/fa/b9/50/fab950029e21d90923c4db71ac96a640.jpg",
    collection: "satin-ribbon",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "pastel-bluey",
    name: "Pastel Bluey",
    description: "A pastel satin ribbon bouquet with a softly rounded shape.",
    material: "Satin ribbon",
    price: 949,
    stock: 3,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/736x/48/55/48/4855487ce54a5e09b70f2cee9f145170.jpg",
    collection: "satin-ribbon",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "pitched-purple",
    name: "Pitched Purple",
    description: "A purple-toned satin ribbon bouquet, arranged in a round style.",
    material: "Satin ribbon",
    price: 949,
    stock: 3,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/736x/5b/2c/cf/5b2ccf99fad6b510bbed3231b4118805.jpg",
    collection: "satin-ribbon",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "collabs",
    name: "Collabs",
    description: "A round satin ribbon bouquet, carefully arranged by hand.",
    material: "Satin ribbon",
    price: 949,
    stock: 1,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/736x/65/ac/a3/65aca3bf5c3a3a59e22afb90460c7f11.jpg",
    collection: "satin-ribbon",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "matcha",
    name: "Matcha",
    description: "A round satin ribbon bouquet, handcrafted in a fresh style.",
    material: "Satin ribbon",
    price: 949,
    stock: 3,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/736x/8c/93/f5/8c93f5699d8e459b1a8d8bd29adf488b.jpg",
    collection: "satin-ribbon",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "overload-beige",
    name: "Overload Beige",
    description: "A full round satin ribbon bouquet in a soft neutral style.",
    material: "Satin ribbon",
    price: 1999,
    stock: 2,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/736x/4c/54/e7/4c54e790890cd2da5dc5ee4f56fefd19.jpg",
    collection: "satin-ribbon",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "whitey-blue",
    name: "Whitey Blue",
    description: "A statement round satin ribbon bouquet, handmade to last.",
    material: "Satin ribbon",
    price: 1999,
    stock: 2,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/1200x/3b/2d/63/3b2d63d0e211c35b1996bb5ecd8d3fa9.jpg",
    collection: "satin-ribbon",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "dahly-pink",
    name: "Dahly Pink",
    description: "A pink-toned round satin ribbon bouquet, handmade with care.",
    material: "Satin ribbon",
    price: 899,
    stock: 3,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/736x/d8/66/ee/d866eec7684c61ab4eea112b533d3407.jpg",
    collection: "satin-ribbon",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "etheary-bloom",
    name: "Etheary Bloom",
    description: "A softly rounded satin ribbon bouquet, finished by hand.",
    material: "Satin ribbon",
    price: 1599,
    stock: 2,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/736x/73/15/70/731570b9e3bc4c127372ab0be1e02a9b.jpg",
    collection: "satin-ribbon",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "dior-bloom",
    name: "Dior Bloom",
    description: "An elegant round satin ribbon bouquet, handmade to last.",
    material: "Satin ribbon",
    price: 1599,
    stock: 3,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/736x/a1/d9/35/a1d935006c9e684b0656a08e66304695.jpg",
    collection: "satin-ribbon",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "cheerful-pink",
    name: "Cheerful Pink",
    description: "A cheerful pink round bouquet of satin ribbon blooms.",
    material: "Satin ribbon",
    price: 1259,
    stock: 2,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/1200x/6f/1a/7d/6f1a7df9ee1fa0e083bac7f0fe782a15.jpg",
    collection: "satin-ribbon",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "tenderly-pink",
    name: "Tenderly Pink",
    description: "A soft pink round bouquet of satin ribbon blooms.",
    material: "Satin ribbon",
    price: 1259,
    stock: 2,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/1200x/48/36/8e/48368e4679dcf3126eefcc4ee0796d06.jpg",
    collection: "satin-ribbon",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "fuzzy-pink",
    name: "Fuzzy Pink",
    description: "A soft pink fuzzy-wire bouquet, layered by hand.",
    material: "Fuzzy Wire",
    price: 1299,
    stock: 2,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/5d/88/6d/5d886de359d6ef14c50371af07546e15.jpg",
    collection: "fuzzy-wire",
    style: "layered-style",
    featured: false,
  },
  {
    id: "lilies",
    name: "Lilies",
    description: "A graceful fuzzy-wire lily bouquet with layered blooms.",
    material: "Fuzzy Wire",
    price: 999,
    stock: 3,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/a9/57/bf/a957bfc315fa57142ef06d4a5128beed.jpg",
    collection: "fuzzy-wire",
    style: "layered-style",
    featured: false,
  },
  {
    id: "ethernal-pink",
    name: "Ethernal Pink",
    description: "A pink fuzzy-wire bouquet arranged in a layered style.",
    material: "Fuzzy Wire",
    price: 799,
    stock: 3,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/88/52/87/885287b42585c49f9b20079bf47287d8.jpg",
    collection: "fuzzy-wire",
    style: "layered-style",
    featured: false,
  },
  {
    id: "lilky",
    name: "Lilky",
    description: "A lovely fuzzy-wire bouquet with soft layered petals.",
    material: "Fuzzy Wire",
    price: 1199,
    stock: 1,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/ee/6b/5e/ee6b5e5a88eb2da529afccf1d18bde5c.jpg",
    collection: "fuzzy-wire",
    style: "layered-style",
    featured: false,
  },
  {
    id: "tangle-ver",
    name: "Tangle Ver.",
    description: "A playful fuzzy-wire bouquet, carefully layered by hand.",
    material: "Fuzzy Wire",
    price: 1499,
    stock: 2,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/37/43/d0/3743d0fa5814bf72d6bf28bf48c226f3.jpg",
    collection: "fuzzy-wire",
    style: "layered-style",
    featured: false,
  },
  {
    id: "lily-in-pink",
    name: "Lily in Pink",
    description: "A pink fuzzy-wire lily bouquet with layered petals.",
    material: "Fuzzy Wire",
    price: 499,
    stock: 3,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/03/80/35/038035cbcce35d33c5c64e8af932565d.jpg",
    collection: "fuzzy-wire",
    style: "layered-style",
    featured: false,
  },
  {
    id: "lily",
    name: "Lily",
    description: "A simple, sweet fuzzy-wire lily bouquet, handmade to last.",
    material: "Fuzzy Wire",
    price: 399,
    stock: 5,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/1200x/67/5e/17/675e17728f62897fe87b7151cd015c5f.jpg",
    collection: "fuzzy-wire",
    style: "layered-style",
    featured: false,
  },
  {
    id: "sunnies",
    name: "Sunnies",
    description: "A bright fuzzy-wire bouquet with sunny layered blooms.",
    material: "Fuzzy Wire",
    price: 399,
    stock: 5,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/0f/fc/9a/0ffc9a5f4e2e610f62ae7039b24f48e1.jpg",
    collection: "fuzzy-wire",
    style: "layered-style",
    featured: false,
  },
  {
    id: "elegant-sun",
    name: "Elegant Sun",
    description: "An elegant sunny fuzzy-wire bouquet with layered petals.",
    material: "Fuzzy Wire",
    price: 499,
    stock: 3,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/43/1d/50/431d50781bb3345993124ccf9e0a6122.jpg",
    collection: "fuzzy-wire",
    style: "layered-style",
    featured: false,
  },
  {
    id: "sunkissed-lips",
    name: "Sunkissed Lips",
    description: "A warm-toned fuzzy-wire bouquet, layered with care.",
    material: "Fuzzy Wire",
    price: 799,
    stock: 2,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/bc/fd/a0/bcfda0237d0ead297b60af54e5a343be.jpg",
    collection: "fuzzy-wire",
    style: "layered-style",
    featured: false,
  },
  {
    id: "lippies",
    name: "Lippies",
    description: "A cheerful fuzzy-wire bouquet with soft layered blooms.",
    material: "Fuzzy Wire",
    price: 499,
    stock: 3,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/1200x/c0/a1/02/c0a102a67cf22a884a2c9e770564d6ba.jpg",
    collection: "fuzzy-wire",
    style: "layered-style",
    featured: false,
  },
  {
    id: "lovely-daisy",
    name: "Lovely Daisy",
    description: "A sweet daisy-inspired fuzzy-wire bouquet, layered by hand.",
    material: "Fuzzy Wire",
    price: 399,
    stock: 5,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/5a/5b/c2/5a5bc202a6de2a207bb781a7d54a5f9c.jpg",
    collection: "fuzzy-wire",
    style: "layered-style",
    featured: false,
  },
  {
    id: "floral-yellow",
    name: "Floral Yellow",
    description: "A sunny yellow fuzzy-wire bouquet with layered petals.",
    material: "Fuzzy Wire",
    price: 699,
    stock: 3,
    tag: "LAYERED STYLE",
    art: "rose",
    image: "https://i.pinimg.com/736x/3c/a0/b5/3ca0b52d223b981695d1974ed041a970.jpg",
    collection: "fuzzy-wire",
    style: "layered-style",
    featured: false,
  },
  {
    id: "lil-daisies",
    name: "Lil Daisies",
    description: "A round fuzzy-wire bouquet of little daisy blooms.",
    material: "Fuzzy Wire",
    price: 499,
    stock: 2,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/736x/72/4e/44/724e440738883a85859c7d9dacbe811c.jpg",
    collection: "fuzzy-wire",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "lil-daisies-ver-2",
    name: "Lil Daisies Ver 2",
    description: "A second round take on the fuzzy-wire daisy bouquet.",
    material: "Fuzzy Wire",
    price: 559,
    stock: 2,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/736x/da/ff/93/daff93e85f4c2b86be7265ea7d3d99a4.jpg",
    collection: "fuzzy-wire",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "pinky-lily",
    name: "Pinky Lily",
    description: "A pink lily-inspired bouquet of fuzzy-wire blooms.",
    material: "Fuzzy Wire",
    price: 799,
    stock: 2,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/1200x/77/83/fa/7783faed04cd8a75d4b704ad3716835d.jpg",
    collection: "fuzzy-wire",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "bluey-lily",
    name: "Bluey Lily",
    description: "A blue-toned round fuzzy-wire lily bouquet.",
    material: "Fuzzy Wire",
    price: 799,
    stock: 2,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/736x/b5/f0/d2/b5f0d2c2f31505828bb5743dc18d927a.jpg",
    collection: "fuzzy-wire",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "blueom",
    name: "Blueom",
    description: "A rounded fuzzy-wire bouquet in a soft blue palette.",
    material: "Fuzzy Wire",
    price: 799,
    stock: 1,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/1200x/80/e7/42/80e74218a628446183878d988f4653e3.jpg",
    collection: "fuzzy-wire",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "gerberry",
    name: "Gerberry",
    description: "A round fuzzy-wire bouquet with cheerful gerbera-inspired blooms.",
    material: "Fuzzy Wire",
    price: 699,
    stock: 2,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/1200x/7a/58/9e/7a589e0d8fc3abf575bda5be1f6d007b.jpg",
    collection: "fuzzy-wire",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "flowerful",
    name: "Flowerful",
    description: "A full round bouquet of colorful fuzzy-wire flowers.",
    material: "Fuzzy Wire",
    price: 1299,
    stock: 1,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/736x/81/e3/67/81e367a5f90099b8d5af7a1b7b3da8ca.jpg",
    collection: "fuzzy-wire",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "overload-fuz",
    name: "Overload Fuz",
    description: "A statement round fuzzy-wire bouquet packed with blooms.",
    material: "Fuzzy Wire",
    price: 1699,
    stock: 1,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/736x/63/8a/24/638a24e29121e07352d3c015fdd42d55.jpg",
    collection: "fuzzy-wire",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "sunned",
    name: "Sunned",
    description: "A sunny round fuzzy-wire bouquet, handmade with care.",
    material: "Fuzzy Wire",
    price: 699,
    stock: 3,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/736x/35/16/6f/35166f33b05223f0a59104ba06313567.jpg",
    collection: "fuzzy-wire",
    style: "round-bouquet",
    featured: false,
  },
  {
    id: "mixed-flower",
    name: "Mixed Flower",
    description: "A round fuzzy-wire bouquet in a colorful mix of blooms.",
    material: "Fuzzy Wire",
    price: 1999,
    stock: 1,
    tag: "ROUND BOUQUET",
    art: "rose",
    image: "https://i.pinimg.com/1200x/fd/d5/e5/fdd5e58be7e4f0b58222acea22663c98.jpg",
    collection: "fuzzy-wire",
    style: "round-bouquet",
    featured: false,
  },
];

const collections = {
  all: {
    title: "Shop all blooms.",
    description: "Meet every handmade flower, bouquet, and little gift from our worktable.",
  },
  "satin-ribbon": {
    title: "Satin ribbon flowers.",
    description: "Soft, petal-by-petal ribbon blooms, shaped and wrapped by hand.",
  },
  "fuzzy-wire": {
    title: "Fuzzy wire flowers.",
    description: "Playful, colorful fuzzy-wire blooms with a little extra personality.",
  },
  "mini-bouquets": {
    title: "Mini bouquets.",
    description: "Small, thoughtful bunches for desks, little surprises, and just-because days.",
  },
  "customized-bouquets": {
    title: "Customized bouquets.",
    description: "Made-to-order color stories, carefully put together for someone special.",
  },
  "gift-sets": {
    title: "Gift sets.",
    description: "A handmade flower gift, finished with a little something extra.",
  },
};

const CUSTOM_STEM_OPTIONS = {
  satin: [
    { type: "lily", label: "Lily", price: 80 },
    { type: "daisy", label: "Daisy", price: 50 },
    { type: "tulips", label: "Tulips", price: 120 },
    { type: "peonies", label: "Peonies", price: 150 },
    { type: "stargazer", label: "Stargazer", price: 150 },
    { type: "rose", label: "Rose", price: 80 },
    { type: "sunflower", label: "Sunflower", price: 100 },
  ],
  fuzzy: [
    { type: "carnation", label: "Carnation", price: 130 },
    { type: "tiger-lily", label: "Tiger Lily", price: 100 },
    { type: "sunflower", label: "Sunflower", price: 120 },
    { type: "poppy", label: "Poppy", price: 80 },
    { type: "gerbera", label: "Gerbera", price: 80 },
    { type: "peonies", label: "Peonies", price: 150 },
    { type: "daisy", label: "Daisy", price: 50 },
    { type: "lavender", label: "Lavender", price: 50 },
    { type: "stargazer", label: "Stargazer", price: 150 },
    { type: "rose", label: "Rose", price: 80 },
  ],
};
const CUSTOM_BOUQUET_PRICING = {
  designFee: 250,
  legacyPerFlower: { satin: 125, fuzzy: 115, mixed: 130 },
};
const CUSTOM_BOUQUET_STYLE_LABELS = {
  "round-bouquet": "Round Bouquet",
  "layered-style": "Layered Style",
};
const DELIVERY_ZONES = {
  metro_manila: { label: "Metro Manila", fee: 120 },
  nearby_provinces: { label: "Nearby provinces", fee: 180 },
  other_areas: { label: "Other areas in the Philippines", fee: 250 },
};
const MINIMUM_LEAD_BUSINESS_DAYS = 3;
const CHECKOUT_API_URL = window.PETAL_HOUSE_API_URL || "";

function isValidCustomStemBreakdown(stems, flowerType, flowerCount) {
  const options = CUSTOM_STEM_OPTIONS[flowerType];
  if (!Array.isArray(stems) || stems.length === 0 || !options) return false;

  const seen = new Set();
  let total = 0;
  for (const stem of stems) {
    if (!stem || typeof stem !== "object" || Array.isArray(stem) ||
        !Number.isInteger(stem.quantity) || stem.quantity < 1 || stem.quantity > 12 ||
        !options.some((option) => option.type === stem.type) || seen.has(stem.type)) {
      return false;
    }
    seen.add(stem.type);
    total += stem.quantity;
  }
  return total === flowerCount;
}

function customStemDescription(customization) {
  if (!Array.isArray(customization.stems)) {
    const flowerName = { satin: "Satin ribbon", fuzzy: "Fuzzy wire", mixed: "Mixed-material" }[customization.flowerType];
    return `${customization.flowerCount} ${flowerName.toLowerCase()} flowers`;
  }
  const options = CUSTOM_STEM_OPTIONS[customization.flowerType] || [];
  return customization.stems.map((selection) => {
    const stem = options.find((option) => option.type === selection.type);
    return `${selection.quantity} ${stem?.label || selection.type}`;
  }).join(", ");
}

const CART_STORAGE_KEY = "petal-house-cart";
const productGrid = document.querySelector("#product-grid");
const styleSections = document.querySelector("#style-sections");
const cartCount = document.querySelector(".cart-count");
const cartLink = document.querySelector(".cart-link");
const toast = document.querySelector(".toast");
const shopPage = document.querySelector(".shop-page");
const pageCollection = new URLSearchParams(window.location.search).get("collection") || "all";
let toastTimeout;

function formatPrice(amount) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(amount);
}

function productIllustration(style, title) {
  const flowerColors = {
    rose: ["#d88991", "#f0d7ae", "#c5a1aa"],
    daisy: ["#f3d18c", "#e8a7a4", "#9eb2a0"],
    mini: ["#cf8ea0", "#b6a0be", "#e7c999"],
    garden: ["#d88991", "#e7c48e", "#b99cb7"],
    tulip: ["#df9b9e", "#f0d38f", "#9eb2a0"],
    sunflower: ["#e6bb65", "#e8a58d", "#9eb2a0"],
    cosmos: ["#b89ac1", "#d98e9a", "#e9c997"],
    custom: ["#c98999", "#ad9ab9", "#e3c18b"],
    gift: ["#d88991", "#e7c48e", "#9eb2a0"],
  }[style];
  const flowerMarkup = flowerColors.map((color, index) => {
    const x = [50, 32, 68][index];
    const y = [32, 43, 41][index];
    const size = [12, 9, 10][index];
    return `<g transform="translate(${x} ${y})"><circle r="${size * 0.38}" fill="#f3d59b"/>${Array.from({ length: 7 }, (_, petal) => `<ellipse cy="-${size}" rx="${size * 0.39}" ry="${size * 0.66}" fill="${color}" transform="rotate(${petal * (360 / 7)})"/>`).join("")}</g>`;
  }).join("");

  return `<svg class="product-illustration" viewBox="0 0 100 100" role="img" aria-label="${title}, handmade flower bouquet"><g fill="none" stroke="#80917c" stroke-width="1.5" stroke-linecap="round"><path d="M50 46 40 77M51 46 57 77M51 47 67 76"/><path d="M44 62q-10-12-17-6 4 10 15 10M57 63q9-13 17-8-4 12-15 12"/></g>${flowerMarkup}<path d="m37 69 29 0-8 23H45Z" fill="#edc9c1" stroke="#d8aca6" stroke-width="1.1"/><path d="m37 69 14 8 15-8-5-3-10 4-10-5Z" fill="#fae8df"/><path d="m48 76 5 0 3 16h-9Z" fill="#e1b4ad"/></svg>`;
}

function readCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(savedCart)) throw new Error("Saved cart data is not a list.");
    return savedCart.filter((item) =>
      item &&
      typeof item.id === "string" &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      (item.type === "custom"
        ? Number.isInteger(item.price) &&
          item.price > 0 &&
          item.customization &&
          ["satin", "fuzzy", "mixed"].includes(item.customization.flowerType) &&
          Number.isInteger(item.customization.flowerCount) &&
          item.customization.flowerCount >= 3 &&
          item.customization.flowerCount <= 12 &&
          Array.isArray(item.customization.flowerColors) &&
          item.customization.flowerColors.length >= 1 &&
          item.customization.flowerColors.length <= 3 &&
          typeof item.customization.wrapperColor === "string" &&
          typeof item.customization.ribbonColor === "string" &&
          typeof item.customization.message === "string" &&
          typeof item.customization.specialInstructions === "string" &&
          (!Object.hasOwn(item.customization, "bouquetStyle") ||
            Object.hasOwn(CUSTOM_BOUQUET_STYLE_LABELS, item.customization.bouquetStyle)) &&
          (!Object.hasOwn(item.customization, "stems") ||
            isValidCustomStemBreakdown(
              item.customization.stems,
              item.customization.flowerType,
              item.customization.flowerCount,
            ))
        : products.some((product) => product.id === item.id)),
    );
  } catch (error) {
    showToast("We couldn’t read your saved cart. Try clearing site data and adding your blooms again.", true);
    console.error("Could not read the saved House of Petals cart.", error);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartCount(cart);
    return true;
  } catch (error) {
    showToast("Your browser couldn’t save the cart. Check your storage settings and try again.", true);
    console.error("Could not save the House of Petals cart.", error);
    return false;
  }
}

function updateCartCount(cart = readCart()) {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  cartCount.textContent = String(count);
  cartLink.setAttribute("aria-label", `Cart, ${count} ${count === 1 ? "item" : "items"}`);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function renderCart() {
  const cartItems = document.querySelector("#cart-items");
  if (!cartItems) return;

  const cart = readCart();
  const productById = new Map(products.map((product) => [product.id, product]));
  const stockIssues = cart.filter((item) => {
    const product = productById.get(item.id);
    return product && item.quantity > product.stock;
  });
  const subtotal = cart.reduce((total, item) => {
    const product = productById.get(item.id);
    return total + (item.type === "custom" ? item.price : product.price) * item.quantity;
  }, 0);
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  document.querySelector("#cart-item-count").textContent = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;
  document.querySelector("#cart-subtotal").textContent = formatPrice(subtotal);
  document.querySelector("#cart-subtotal-copy").textContent = formatPrice(subtotal);
  document.querySelector("#cart-stock-notice").textContent = stockIssues.length
    ? "One or more quantities exceed available stock. Reduce them to continue."
    : "";
  document.querySelector("#checkout-button").disabled = cart.length === 0 || stockIssues.length > 0;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <span aria-hidden="true">✿</span>
        <h2>Your cart is waiting for a little bloom.</h2>
        <p>Find a forever flower to make someone’s day.</p>
        <a class="button button-dark" href="shop.html">Explore the flowers <span aria-hidden="true">↗</span></a>
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart.map((item) => {
    if (item.type === "custom") {
      const details = item.customization;
      const customDetails = [
        `Stems: ${escapeHtml(customStemDescription(details))}`,
        `Bouquet style: ${escapeHtml(CUSTOM_BOUQUET_STYLE_LABELS[details.bouquetStyle] || "Round Bouquet")}`,
        `Colors: ${details.flowerColors.map(escapeHtml).join(" · ")}`,
        `Wrapper: ${escapeHtml(details.wrapperColor)}`,
        `Ribbon: ${escapeHtml(details.ribbonColor)}`,
        details.message ? `Message: “${escapeHtml(details.message)}”` : "",
        details.specialInstructions ? `Instructions: ${escapeHtml(details.specialInstructions)}` : "",
      ].filter(Boolean).join("<br>");

      return `
        <article class="cart-item" data-cart-id="${escapeHtml(item.id)}">
          <div class="cart-item-art custom-cart-art" aria-hidden="true">✿</div>
          <div class="cart-item-description">
            <span class="cart-item-category">MADE TO ORDER · CUSTOM</span>
            <h2>${escapeHtml(item.name)}</h2>
            <p class="cart-custom-details">${customDetails}</p>
            <span class="cart-stock">Handmade to order</span>
          </div>
          <div class="cart-item-controls">
            <div class="quantity-control" aria-label="Quantity controls for ${escapeHtml(item.name)}">
              <button type="button" data-cart-action="decrease" data-cart-id="${escapeHtml(item.id)}" ${item.quantity <= 1 ? "disabled" : ""} aria-label="Decrease quantity">−</button>
              <span aria-live="polite">${item.quantity}</span>
              <button type="button" data-cart-action="increase" data-cart-id="${escapeHtml(item.id)}" ${item.quantity >= Number.MAX_SAFE_INTEGER ? "disabled" : ""} aria-label="Increase quantity">+</button>
            </div>
            <span class="cart-line-price">${formatPrice(item.price * item.quantity)}</span>
            <button type="button" class="remove-item" data-cart-action="remove" data-cart-id="${escapeHtml(item.id)}">Remove</button>
          </div>
        </article>
      `;
    }

    const product = productById.get(item.id);
    const exceedsStock = item.quantity > product.stock;
    const productImage = product.image
      ? `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" decoding="async">`
      : productIllustration(product.art, product.name);
    const productDetails = [product.colors, product.size].filter(Boolean).map(escapeHtml).join("<br>");
    return `
      <article class="cart-item" data-cart-id="${escapeHtml(item.id)}">
        <div class="cart-item-art">${productImage}</div>
        <div class="cart-item-description">
          <span class="cart-item-category">${escapeHtml(product.material)}</span>
          <h2>${escapeHtml(product.name)}</h2>
          ${productDetails ? `<p>${productDetails}</p>` : ""}
          <span class="cart-stock${exceedsStock ? " stock-warning" : ""}">${exceedsStock ? `Only ${product.stock} available` : `${product.stock} in stock`}</span>
        </div>
        <div class="cart-item-controls">
          <div class="quantity-control" aria-label="Quantity controls for ${escapeHtml(product.name)}">
            <button type="button" data-cart-action="decrease" data-cart-id="${escapeHtml(item.id)}" ${item.quantity <= 1 ? "disabled" : ""} aria-label="Decrease quantity">−</button>
            <span aria-live="polite">${item.quantity}</span>
            <button type="button" data-cart-action="increase" data-cart-id="${escapeHtml(item.id)}" ${item.quantity >= product.stock ? "disabled" : ""} aria-label="Increase quantity">+</button>
          </div>
          <span class="cart-line-price">${formatPrice(product.price * item.quantity)}</span>
          <button type="button" class="remove-item" data-cart-action="remove" data-cart-id="${escapeHtml(item.id)}">Remove</button>
        </div>
      </article>
    `;
  }).join("");
}

function showToast(message, isError = false) {
  toast.textContent = message;
  toast.classList.toggle("is-error", isError);
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

function productCardMarkup(product) {
  const image = product.image
    ? `<img class="product-photo" src="${product.image}" alt="${product.name}" loading="lazy" decoding="async">`
    : productIllustration(product.art, product.name);
  const details = [
    product.colors && `Colors: ${product.colors}`,
    product.size && `Size: ${product.size}`,
  ].filter(Boolean).join("<br>");

  return `
    <article class="product-card">
      <div class="product-image">
        <span class="product-tag">${product.tag}</span>
        ${image}
      </div>
      <div class="product-info">
        <div class="product-meta"><span>${product.material}</span><span>${product.stock} in stock</span></div>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        ${details ? `<p class="product-detail">${details}</p>` : ""}
        <div class="product-buy">
          <span class="product-price">${formatPrice(product.price)}</span>
          <button class="add-button" type="button" data-product-id="${product.id}" ${product.stock === 0 ? "disabled" : ""} aria-label="Add ${product.name} to cart">
            ${product.stock === 0 ? "Sold out" : "Add to cart"} <span aria-hidden="true">${product.stock === 0 ? "" : "+"}</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderStyleSections(listedProducts) {
  return [
    { id: "layered-style", title: "Layered Style" },
    { id: "round-bouquet", title: "Round Bouquet" },
  ].map(({ id, title }) => {
    const styleProducts = listedProducts.filter((product) => product.style === id);
    return `
      <section class="shop-style-section">
        <h2>${title}</h2>
        ${styleProducts.length
          ? `<div class="product-grid shop-product-grid">${styleProducts.map(productCardMarkup).join("")}</div>`
          : '<p class="shop-style-empty">No blooms in this style just yet. Please check back soon.</p>'}
      </section>
    `;
  }).join("");
}

function renderProducts() {
  const selectedCollection = collections[pageCollection] ? pageCollection : "all";
  const listedProducts = shopPage
    ? products.filter((product) => selectedCollection === "all" || product.collection === selectedCollection)
    : products;

  if (shopPage) {
    const collection = collections[selectedCollection];
    const showStyleSections = ["fuzzy-wire", "satin-ribbon"].includes(selectedCollection);
    document.querySelector("#shop-title").textContent = collection.title;
    document.querySelector("#shop-description").textContent = collection.description;
    styleSections.hidden = !showStyleSections;
    styleSections.innerHTML = showStyleSections ? renderStyleSections(listedProducts) : "";
    productGrid.hidden = showStyleSections;
    document.querySelector("#collection-filters").innerHTML = [
      ["all", "Shop all"],
      ...Object.entries(collections)
        .filter(([slug]) => slug !== "all")
        .map(([slug, value]) => [slug, value.title.replace(/\.$/, "")]),
    ].map(([slug, label]) => `
      <a class="filter-chip${slug === selectedCollection ? " is-active" : ""}"
        href="shop.html${slug === "all" ? "?v=round-fuzzy-20261205-4" : `?collection=${slug}&v=round-fuzzy-20261205-4`}"
        ${slug === selectedCollection ? 'aria-current="page"' : ""}>${label}</a>
    `).join("");
  }

  productGrid.innerHTML = listedProducts.length
    ? listedProducts.map(productCardMarkup).join("")
    : '<p class="empty-collection">There are no blooms in this collection just yet. Please check back soon.</p>';
}

function addProductToCart(event) {
  const button = event.target.closest("[data-product-id]");
  if (!button) return;

  const product = products.find((item) => item.id === button.dataset.productId);
  if (!product) {
    showToast("That flower isn’t available right now. Please refresh and try again.", true);
    return;
  }

  const cart = readCart();
  const cartItem = cart.find((item) => item.id === product.id);
  if ((cartItem?.quantity || 0) >= product.stock) {
    showToast(`Only ${product.stock} ${product.stock === 1 ? "bouquet is" : "bouquets are"} available.`, true);
    return;
  }

  if (cartItem) cartItem.quantity += 1;
  else cart.push({ id: product.id, quantity: 1 });
  if (!saveCart(cart)) return;
  showToast(`${product.name} added to your cart.`);
}

if (productGrid) productGrid.addEventListener("click", addProductToCart);
if (styleSections) styleSections.addEventListener("click", addProductToCart);

const cartItems = document.querySelector("#cart-items");
if (cartItems) {
  cartItems.addEventListener("click", (event) => {
    const button = event.target.closest("[data-cart-action]");
    if (!button) return;

    const cart = readCart();
    const itemIndex = cart.findIndex((item) => item.id === button.dataset.cartId);
    if (itemIndex < 0) return;
    const item = cart[itemIndex];
    const action = button.dataset.cartAction;
    const product = products.find((entry) => entry.id === item.id);

    if (action === "remove") {
      cart.splice(itemIndex, 1);
    } else if (action === "decrease" && item.quantity > 1) {
      item.quantity -= 1;
    } else if (action === "increase") {
      if (product && item.quantity >= product.stock) {
        showToast(`Only ${product.stock} ${product.stock === 1 ? "bouquet is" : "bouquets are"} available.`, true);
        return;
      }
      if (item.quantity >= Number.MAX_SAFE_INTEGER) return;
      item.quantity += 1;
    } else {
      return;
    }

    if (!saveCart(cart)) return;
    renderCart();
  });

  document.querySelector("#checkout-button").addEventListener("click", () => {
    if (document.querySelector("#checkout-button").disabled) return;
    window.location.href = "checkout.html";
  });
}

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("is-open", !isExpanded);
});
primaryNav.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  primaryNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
if (productGrid) renderProducts();
updateCartCount();
renderCart();

const customForm = document.querySelector("#customization-form");
if (customForm) {
  const flowerLabels = { satin: "Satin ribbon", fuzzy: "Fuzzy wire" };
  const flowerCountInput = document.querySelector("#flower-count");
  const flowerCountOutput = document.querySelector("#flower-count-output");
  const colorError = document.querySelector("#flower-color-error");
  const stemOptionsContainer = document.querySelector("#stem-options");
  const stemAllocationError = document.querySelector("#stem-allocation-error");
  const stemAssignedCount = document.querySelector("#stem-assigned-count");
  const addCustomButton = document.querySelector("#add-custom-bouquet");
  let latestCustomization;

  function renderStemOptions() {
    const selectedFlowerType = customForm.querySelector('input[name="flowerType"]:checked')?.value;
    stemOptionsContainer.replaceChildren(...Object.entries(CUSTOM_STEM_OPTIONS).map(([flowerType, stems]) => {
      const group = document.createElement("div");
      group.className = "stem-choice-list";
      group.dataset.stemGroup = flowerType;
      group.hidden = flowerType !== selectedFlowerType;
      group.innerHTML = stems.map((stem, index) => `
        <div class="stem-option">
          <label class="stem-option-choice">
            <input type="checkbox" data-stem-checkbox value="${stem.type}" ${index === 0 ? "checked" : ""}>
            <span><strong>${stem.label}</strong><small>${formatPrice(stem.price)} per stem</small></span>
          </label>
          <label class="stem-quantity-control">
            <span>Qty</span>
            <input type="number" data-stem-quantity min="1" max="12" step="1" value="${index === 0 ? 5 : 1}" ${index === 0 ? "" : "disabled"} aria-label="${stem.label} quantity">
          </label>
        </div>
      `).join("");
      return group;
    }));
  }

  function getCustomization() {
    const flowerColors = [...customForm.querySelectorAll('input[name="flowerColors"]:checked')];
    const wrapper = customForm.querySelector('input[name="wrapperColor"]:checked');
    const ribbon = customForm.querySelector('input[name="ribbonColor"]:checked');
    const flowerType = customForm.querySelector('input[name="flowerType"]:checked')?.value;
    const bouquetStyle = customForm.querySelector('input[name="bouquetStyle"]:checked')?.value;
    const flowerCount = Number(flowerCountInput.value);
    stemOptionsContainer.querySelectorAll("[data-stem-group]").forEach((group) => {
      group.hidden = group.dataset.stemGroup !== flowerType;
    });
    const activeStemGroup = stemOptionsContainer.querySelector(`[data-stem-group="${flowerType}"]`);
    const stems = activeStemGroup
      ? [...activeStemGroup.querySelectorAll("[data-stem-checkbox]:checked")].map((checkbox) => ({
        type: checkbox.value,
        quantity: Number(checkbox.closest(".stem-option").querySelector("[data-stem-quantity]").value),
      }))
      : [];
    const assignedStemCount = stems.reduce((total, stem) => total + (Number.isInteger(stem.quantity) ? stem.quantity : 0), 0);
    const colorNames = flowerColors.map((input) => input.value);
    const message = document.querySelector("#personal-message").value.trim();
    const specialInstructions = document.querySelector("#special-instructions").value.trim();
    const validColors = colorNames.length >= 1 && colorNames.length <= 3;
    const validStemQuantities = stems.length > 0 && stems.every((stem) =>
      Number.isInteger(stem.quantity) && stem.quantity >= 1 && stem.quantity <= 12);
    const validStems = validStemQuantities && assignedStemCount === flowerCount;

    colorError.textContent = validColors
      ? ""
      : colorNames.length === 0
        ? "Choose at least one flower color."
        : "Choose up to three flower colors.";
    stemAssignedCount.textContent = `${assignedStemCount} of ${flowerCount} stems assigned`;
    stemAllocationError.textContent = validStems
      ? ""
      : stems.length === 0
        ? "Choose at least one stem type."
        : !validStemQuantities
          ? "Each selected stem type needs a quantity from 1 to 12."
          : `Stem quantities must add up to ${flowerCount}. You have ${assignedStemCount} assigned.`;
    addCustomButton.disabled = !validColors || !validStems;

    return {
      flowerType,
      bouquetStyle,
      flowerColors: flowerColors.map((input) => ({ name: input.value, color: input.dataset.color })),
      flowerCount,
      stems,
      validStems,
      wrapperColor: wrapper?.value,
      wrapperHex: wrapper?.dataset.color,
      ribbonColor: ribbon?.value,
      ribbonHex: ribbon?.dataset.color,
      message,
      specialInstructions,
      validColors,
    };
  }

  function updateCustomization() {
    latestCustomization = getCustomization();
    const { flowerType, bouquetStyle, flowerColors, flowerCount, stems, wrapperHex, ribbonHex } = latestCustomization;
    const stemOptions = CUSTOM_STEM_OPTIONS[flowerType];
    const flowerTotal = stems.reduce((total, selection) => {
      const stem = stemOptions.find((option) => option.type === selection.type);
      return total + (stem && Number.isInteger(selection.quantity) && selection.quantity >= 1 && selection.quantity <= 12
        ? stem.price * selection.quantity
        : 0);
    }, 0);
    const total = CUSTOM_BOUQUET_PRICING.designFee + flowerTotal;
    const typeLabel = flowerLabels[flowerType];
    const styleLabel = CUSTOM_BOUQUET_STYLE_LABELS[bouquetStyle];
    const colorNames = flowerColors.map((color) => color.name);
    const stemNames = stems.map((selection) => {
      const stem = stemOptions.find((option) => option.type === selection.type);
      return `${selection.quantity} ${stem.label}`;
    }).join(", ");

    flowerCountOutput.textContent = `${flowerCount} stems`;
    document.querySelector("#flower-price-label").textContent = `Selected stems (${stemNames || "none"})`;
    document.querySelector("#flower-price").textContent = formatPrice(flowerTotal);
    document.querySelector("#custom-total").textContent = formatPrice(total);

    const bloomContainer = document.querySelector("#preview-blooms");
    bloomContainer.replaceChildren(...Array.from({ length: flowerCount }, (_, index) => {
      const bloom = document.createElement("span");
      bloom.className = "preview-bloom";
      bloom.textContent = "✿";
      bloom.style.setProperty("--bloom-color", flowerColors.length
        ? flowerColors[index % flowerColors.length].color
        : "#d7849b");
      return bloom;
    }));
    document.querySelector("#preview-wrapper").style.setProperty("--wrapper-color", wrapperHex);
    document.querySelector("#preview-ribbon").style.setProperty("--ribbon-color", ribbonHex);
    document.querySelector("#preview-caption").textContent =
      `A ${typeLabel} bouquet — ${styleLabel} — with ${stemNames || "your chosen stems"} in ${colorNames.join(" and ") || "your chosen colors"}`;
    document.querySelector("#custom-pricing-note").textContent =
      `Stem prices vary by flower. The ${formatPrice(CUSTOM_BOUQUET_PRICING.designFee)} design and wrapping fee is included. Assign quantities that add up to ${flowerCount} stems.`;
    document.querySelector("#message-count").textContent = String(document.querySelector("#personal-message").value.length);
    document.querySelector("#instructions-count").textContent = String(document.querySelector("#special-instructions").value.length);
    latestCustomization.price = total;
  }

  customForm.querySelectorAll('input[name="flowerColors"]').forEach((input) => {
    input.addEventListener("change", () => {
      const selectedColors = customForm.querySelectorAll('input[name="flowerColors"]:checked');
      if (selectedColors.length > 3) input.checked = false;
      updateCustomization();
    });
  });
  renderStemOptions();
  customForm.addEventListener("change", (event) => {
    if (event.target.matches("[data-stem-checkbox]")) {
      const quantityInput = event.target.closest(".stem-option").querySelector("[data-stem-quantity]");
      quantityInput.disabled = !event.target.checked;
    }
    updateCustomization();
  });
  customForm.addEventListener("input", updateCustomization);
  addCustomButton.addEventListener("click", () => {
    if (!latestCustomization.validColors || !latestCustomization.validStems) return;

    const cart = readCart();
    const customization = {
      flowerType: latestCustomization.flowerType,
      bouquetStyle: latestCustomization.bouquetStyle,
      flowerColors: latestCustomization.flowerColors.map((color) => color.name),
      flowerCount: latestCustomization.flowerCount,
      stems: latestCustomization.stems,
      wrapperColor: latestCustomization.wrapperColor,
      ribbonColor: latestCustomization.ribbonColor,
      message: latestCustomization.message,
      specialInstructions: latestCustomization.specialInstructions,
    };
    cart.push({
      id: `custom-${Date.now()}-${cart.length + 1}`,
      type: "custom",
      name: "Your custom bouquet",
      price: latestCustomization.price,
      quantity: 1,
      customization,
    });
    if (!saveCart(cart)) return;
    showToast("Your custom bouquet was added to the cart.");
  });

  updateCustomization();
}

function earliestDeliveryDate() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  let businessDays = 0;

  while (businessDays < MINIMUM_LEAD_BUSINESS_DAYS) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() !== 0 && date.getDay() !== 6) businessDays += 1;
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

let orderConfirmationMessage = "";
let checkoutDeliveryOptionsReady = false;

function renderCheckout() {
  const checkoutForm = document.querySelector("#checkout-form");
  if (!checkoutForm) return;

  const cart = readCart();
  const productById = new Map(products.map((product) => [product.id, product]));
  const stockIssues = cart.filter((item) => {
    const product = productById.get(item.id);
    return product && item.quantity > product.stock;
  });
  const subtotal = cart.reduce((total, item) => {
    const product = productById.get(item.id);
    return total + (item.type === "custom" ? item.price : product.price) * item.quantity;
  }, 0);
  const itemsContainer = document.querySelector("#checkout-items");
  const deliveryZone = document.querySelector("#delivery-zone");
  const deliveryDate = document.querySelector("#delivery-date");
  const placeOrderButton = document.querySelector("#place-order-button");
  const checkoutStatus = document.querySelector("#checkout-status");

  if (!checkoutDeliveryOptionsReady) {
    const previousSelection = deliveryZone.value;
    deliveryZone.innerHTML = Object.entries(DELIVERY_ZONES).map(([key, zone]) =>
      `<option value="${key}">${escapeHtml(zone.label)} — ${formatPrice(zone.fee)}*</option>`,
    ).join("");
    deliveryZone.value = DELIVERY_ZONES[previousSelection] ? previousSelection : "metro_manila";
    checkoutDeliveryOptionsReady = true;
  }

  deliveryDate.min = earliestDeliveryDate();
  document.querySelector("#delivery-date-help").textContent =
    `Please allow at least ${MINIMUM_LEAD_BUSINESS_DAYS} business days for handmade preparation (public holidays may add time).`;

  itemsContainer.innerHTML = cart.length
    ? cart.map((item) => {
      const product = productById.get(item.id);
      const name = item.type === "custom" ? item.name : product.name;
      const unitPrice = item.type === "custom" ? item.price : product.price;
      const description = item.type === "custom"
        ? [
          `Stems: ${escapeHtml(customStemDescription(item.customization))}`,
          `Bouquet style: ${escapeHtml(CUSTOM_BOUQUET_STYLE_LABELS[item.customization.bouquetStyle] || "Round Bouquet")}`,
          `Colors: ${item.customization.flowerColors.map(escapeHtml).join(" / ")}`,
          `Wrapper: ${escapeHtml(item.customization.wrapperColor)}`,
          `Ribbon: ${escapeHtml(item.customization.ribbonColor)}`,
          item.customization.message ? `Note: ${escapeHtml(item.customization.message)}` : "",
          item.customization.specialInstructions ? `Instructions: ${escapeHtml(item.customization.specialInstructions)}` : "",
        ].filter(Boolean).join(" · ")
        : [product.material, product.size].filter(Boolean).map(escapeHtml).join(" · ");
      return `
        <div class="checkout-item">
          <div><strong>${escapeHtml(name)}</strong><small>${description}</small><small>Qty ${item.quantity}</small></div>
          <span>${formatPrice(unitPrice * item.quantity)}</span>
        </div>
      `;
    }).join("")
    : `
      <div class="checkout-empty">
        <p>Your cart is empty. Add a handmade bloom before checkout.</p>
        <a href="shop.html">Explore the flowers →</a>
      </div>
    `;

  const selectedZone = DELIVERY_ZONES[deliveryZone.value] || DELIVERY_ZONES.metro_manila;
  const deliveryFee = selectedZone.fee;
  document.querySelector("#checkout-subtotal").textContent = formatPrice(subtotal);
  document.querySelector("#delivery-fee").textContent = formatPrice(deliveryFee);
  document.querySelector("#checkout-total").textContent = formatPrice(subtotal + deliveryFee);
  document.querySelector("#delivery-estimate-label").textContent = `${selectedZone.label} · placeholder rate`;
  document.querySelector("#checkout-stock-warning").textContent = stockIssues.length
    ? "Your cart includes a quantity above available stock. Update the cart before placing an order."
    : "";
  placeOrderButton.disabled = cart.length === 0 || stockIssues.length > 0;
  if (cart.length === 0) {
    checkoutStatus.textContent = orderConfirmationMessage || "Your cart is empty. Add a flower before checking out.";
  }
}

async function syncInventory() {
  if (!CHECKOUT_API_URL.trim()) return;

  try {
    const response = await fetch(`${CHECKOUT_API_URL.replace(/\/$/, "")}/api/inventory`);
    if (!response.ok) throw new Error(`Inventory request failed (${response.status}).`);
    const result = await response.json();
    if (!result.inventory || typeof result.inventory !== "object") {
      throw new Error("The inventory service returned invalid data.");
    }
    for (const product of products) {
      const stock = result.inventory[product.id];
      if (!Number.isSafeInteger(stock) || stock < 0) {
        throw new Error(`The inventory service returned an invalid stock value for ${product.id}.`);
      }
      product.stock = stock;
    }
    if (productGrid) renderProducts();
    renderCart();
    renderCheckout();
  } catch (error) {
    console.error("Could not load live inventory.", error);
    showToast("Live stock could not be loaded. The API will check availability again at checkout.", true);
  }
}

const checkoutForm = document.querySelector("#checkout-form");
if (checkoutForm) {
  const deliveryZone = document.querySelector("#delivery-zone");
  deliveryZone.addEventListener("change", renderCheckout);

  checkoutForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!checkoutForm.reportValidity()) return;

    const cart = readCart();
    const productById = new Map(products.map((product) => [product.id, product]));
    const stockIssue = cart.some((item) => {
      const product = productById.get(item.id);
      return product && item.quantity > product.stock;
    });
    if (!cart.length || stockIssue) {
      renderCheckout();
      showToast("Add available flowers and check your quantities before continuing.", true);
      return;
    }

    if (!CHECKOUT_API_URL.trim()) {
      document.querySelector("#checkout-status").textContent =
        "Your details are valid, but the order service is not configured. Set js/config.js to your hosted Node.js API URL before placing an order.";
      showToast("The checkout API URL is not configured.", true);
      return;
    }

    const formData = new FormData(checkoutForm);
    const payload = {
      customer: {
        name: formData.get("customerName"),
        contactNumber: formData.get("contactNumber"),
        email: formData.get("email"),
      },
      delivery: {
        address: formData.get("deliveryAddress"),
        cityRegion: formData.get("cityRegion"),
        zone: formData.get("deliveryZone"),
        date: formData.get("deliveryDate"),
      },
      paymentMethod: formData.get("paymentMethod"),
      items: cart.map((item) => item.type === "custom"
        ? { type: "custom", quantity: item.quantity, customization: item.customization }
        : { type: "product", productId: item.id, quantity: item.quantity }),
    };

    const placeOrderButton = document.querySelector("#place-order-button");
    placeOrderButton.disabled = true;
    document.querySelector("#checkout-status").textContent = "Sending your order securely…";
    try {
      const response = await fetch(`${CHECKOUT_API_URL.replace(/\/$/, "")}/api/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || `Checkout failed (${response.status}).`);
      if (typeof result.orderId !== "string" || !result.orderId) {
        throw new Error("The checkout service returned no order reference.");
      }

      orderConfirmationMessage = `Thank you! Your order ${result.orderId} has been received. We’ll be in touch to confirm the details.`;
      if (!saveCart([])) {
        orderConfirmationMessage += " The saved cart could not be cleared, so please do not place the same order again.";
        showToast("Your order was received, but the saved cart could not be cleared.", true);
      }
      renderCheckout();
    } catch (error) {
      console.error("Could not submit the checkout order.", error);
      document.querySelector("#checkout-status").textContent =
        "We couldn’t place your order. Please check your details and try again.";
      showToast(error.message || "Checkout could not be completed. Please try again.", true);
    } finally {
      renderCheckout();
    }
  });

  renderCheckout();
}

syncInventory();
