import {
  dashboardProducts,
  PRODUCTS_STORAGE_KEY,
} from "@/data/dashboard/dashboardProducts";

export const ADMIN_PRODUCT_UPDATED_EVENT = "mejiku-admin-products-updated";

export const PRODUCT_CATEGORIES = [
  "Edugame",
  "Buku",
  "Worksheet",
  "Paket Bundling",
];

export const PRODUCT_THEME_OPTIONS = [
  "#2196F3",
  "#FF6B00",
  "#FFC928",
  "#22C55E",
  "#A855F7",
  "#EC4899",
  "#0EA5E9",
  "#64748B",
];

const DEFAULT_IMAGE = "/dashboard/products/product-1.png";

export function formatNumber(value) {
  return new Intl.NumberFormat("id-ID").format(Number(value || 0));
}

export function formatRupiah(value) {
  const number = Number(value || 0);

  if (number === 0) return "Gratis";

  return `Rp${new Intl.NumberFormat("id-ID").format(number)}`;
}

export function normalizeCategory(category = "Edugame") {
  const text = String(category || "").toLowerCase();

  if (text.includes("worksheet")) return "Worksheet";
  if (text.includes("buku")) return "Buku";
  if (text.includes("bundle") || text.includes("paket")) return "Paket Bundling";
  if (text.includes("edu") || text.includes("game")) return "Edugame";

  return PRODUCT_CATEGORIES.includes(category) ? category : "Edugame";
}

export function createSlug(text = "produk-baru") {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/&/g, "dan")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function extractNumberFromPrice(price) {
  if (typeof price === "number") return price;

  const text = String(price || "").toLowerCase();

  if (!text || text === "gratis") return 0;

  const number = text.replace(/[^0-9]/g, "");

  return Number(number || 0);
}

function extractAgeRange(age = "Usia 4-8 Tahun") {
  const numbers = String(age).match(/\d+/g) || [];

  return {
    minAge: Number(numbers[0] || 4),
    maxAge: Number(numbers[1] || numbers[0] || 8),
  };
}

function cleanBullets(value) {
  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  return String(value || "")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function normalizeProduct(product = {}, index = 0) {
  const category = normalizeCategory(product.category);
  const unitPrice =
    product.unitPrice !== undefined
      ? Number(product.unitPrice || 0)
      : extractNumberFromPrice(product.price);

  const isFree =
    product.isFree === true ||
    unitPrice === 0 ||
    String(product.price || "").toLowerCase() === "gratis";

  const ageRange = extractAgeRange(product.age);
  const minAge = Number(product.minAge || ageRange.minAge || 4);
  const maxAge = Number(product.maxAge || ageRange.maxAge || 8);

  const slug = product.slug || createSlug(product.title || `produk-${index + 1}`);

  const image = product.image || product.coverImage || DEFAULT_IMAGE;

  return {
    ...product,
    id: product.id || slug,
    slug,
    title: product.title || "Produk Baru Mejiku",
    detailName: product.detailName || product.title || "Produk Baru Mejiku",
    category,
    tags: product.tags || "",
    description:
      product.description || "Deskripsi singkat produk Mejiku untuk katalog.",
    detailText:
      product.detailText ||
      product.description ||
      "Detail produk belum ditambahkan.",
    bullets: cleanBullets(product.bullets),
    image,
    images: Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : [image],
    downloadUrl: product.downloadUrl || "",
    unitPrice,
    originalPrice: Number(product.originalPrice || unitPrice || 0),
    price: isFree ? "Gratis" : formatRupiah(unitPrice),
    isFree,
    stock:
      product.stock === "Unlimited"
        ? "Unlimited"
        : Number(product.stock ?? 60),
    unlimitedStock:
      product.unlimitedStock === true || product.stock === "Unlimited",
    sold: Number(product.sold || 0),
    weight: Number(product.weight || 0),
    minAge,
    maxAge,
    age: `Usia ${minAge}-${maxAge} Tahun`,
    duration: Number(product.duration || 30),
    minPlayers: Number(product.minPlayers || 2),
    maxPlayers: Number(product.maxPlayers || 4),
    status: product.status || "Tersedia",
    themeColor:
      product.themeColor ||
      PRODUCT_THEME_OPTIONS[index % PRODUCT_THEME_OPTIONS.length],
  };
}

function clone(data) {
  return JSON.parse(JSON.stringify(data));
}

function getDefaultProducts() {
  return clone(dashboardProducts).map((item, index) =>
    normalizeProduct(item, index)
  );
}

export function readAdminProducts() {
  if (typeof window === "undefined") {
    return getDefaultProducts();
  }

  try {
    const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);

    if (!saved) {
      const seed = getDefaultProducts();
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return getDefaultProducts();
    }

    return parsed.map((item, index) => normalizeProduct(item, index));
  } catch {
    return getDefaultProducts();
  }
}

export function writeAdminProducts(products = []) {
  const normalized = products.map((item, index) => normalizeProduct(item, index));

  if (typeof window !== "undefined") {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(normalized));
    window.dispatchEvent(new Event("mejiku-products-updated"));
    window.dispatchEvent(new Event(ADMIN_PRODUCT_UPDATED_EVENT));
  }

  return normalized;
}

function makeUniqueSlug(products, baseSlug, currentId = null) {
  let slug = baseSlug || "produk-baru";
  let counter = 2;

  while (
    products.some((item) => item.slug === slug && item.id !== currentId)
  ) {
    slug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  return slug;
}

export function addAdminProduct(payload = {}) {
  const products = readAdminProducts();
  const baseSlug = createSlug(payload.title || "produk-baru");
  const slug = makeUniqueSlug(products, baseSlug);

  const newProduct = normalizeProduct(
    {
      ...payload,
      id: slug,
      slug,
    },
    products.length
  );

  return writeAdminProducts([newProduct, ...products]);
}

export function updateAdminProduct(productId, payload = {}) {
  const products = readAdminProducts();

  const updatedProducts = products.map((item, index) => {
    if (item.id !== productId && item.slug !== productId) return item;

    const baseSlug = createSlug(payload.title || item.title);
    const slug = makeUniqueSlug(products, baseSlug, item.id);

    return normalizeProduct(
      {
        ...item,
        ...payload,
        id: item.id,
        slug,
      },
      index
    );
  });

  return writeAdminProducts(updatedProducts);
}

export function deleteAdminProduct(productId) {
  const products = readAdminProducts();

  return writeAdminProducts(
    products.filter((item) => item.id !== productId && item.slug !== productId)
  );
}

export function getProductStats(products = []) {
  const activeProducts = products.filter((item) => item.status === "Tersedia");

  const emptyStock = products.filter((item) => {
    if (item.unlimitedStock || item.stock === "Unlimited") return false;
    return Number(item.stock || 0) <= 5;
  });

  const sold = products.reduce((total, item) => {
    return total + Number(item.sold || 0);
  }, 0);

  return {
    total: products.length,
    active: activeProducts.length,
    lowStock: emptyStock.length,
    sold,
  };
}