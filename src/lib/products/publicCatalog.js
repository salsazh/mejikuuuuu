import {
  dashboardProducts,
  PRODUCTS_STORAGE_KEY,
} from "@/data/dashboard/dashboardProducts";

const ADMIN_API_URL = process.env.NEXT_PUBLIC_ADMIN_API_URL;

function makeSlug(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/&/g, "dan")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatRupiah(value) {
  const number = Number(value || 0);

  if (number <= 0) return "Gratis";

  return `Rp${number.toLocaleString("id-ID")}`;
}

function normalizeImages(product) {
  if (Array.isArray(product?.images) && product.images.length > 0) {
    return product.images.filter(Boolean);
  }

  if (product?.image) {
    return [product.image];
  }

  return ["/dashboard/products/product-1.png"];
}

function normalizeAge(product) {
  if (product?.age) return product.age;

  const minAge = product?.ageMin || product?.minAge;
  const maxAge = product?.ageMax || product?.maxAge;

  if (minAge && maxAge) return `Usia ${minAge}-${maxAge} Tahun`;
  if (minAge) return `Usia ${minAge}+ Tahun`;

  return "Usia 4-8 Tahun";
}

function normalizePrice(product) {
  if (product?.price) return product.price;

  const unitPrice = Number(product?.unitPrice || product?.harga || 0);

  return formatRupiah(unitPrice);
}

function normalizeProduct(product, index = 0) {
  const title =
    product?.title ||
    product?.name ||
    product?.productName ||
    `Produk Mejiku ${index + 1}`;

  const slug =
    product?.slug ||
    makeSlug(product?.detailName || product?.name || product?.title);

  const unitPrice = Number(
    product?.unitPrice ?? product?.harga ?? product?.priceNumber ?? 0
  );

  const price = normalizePrice({
    ...product,
    unitPrice,
  });

  const isFree =
    product?.isFree === true ||
    unitPrice === 0 ||
    String(price).toLowerCase() === "gratis";

  return {
    id: product?.id || slug || `product-${index + 1}`,
    slug: slug || `product-${index + 1}`,
    title,
    detailName: product?.detailName || product?.name || title,
    category: product?.category || product?.kategori || "Edugame",
    tags: product?.tags || "",
    age: normalizeAge(product),
    price,
    unitPrice,
    originalPrice: Number(
      product?.originalPrice || product?.hargaNormal || unitPrice
    ),
    isFree,
    description:
      product?.description ||
      product?.shortDescription ||
      product?.deskripsi ||
      "Produk edukasi Mejiku untuk mendukung aktivitas belajar anak.",
    detailText:
      product?.detailText ||
      product?.longDescription ||
      product?.detailDescription ||
      product?.description ||
      product?.deskripsi ||
      "Detail produk belum tersedia.",
    bullets: Array.isArray(product?.bullets) ? product.bullets : [],
    image:
      product?.image ||
      product?.thumbnail ||
      product?.cover ||
      "/dashboard/products/product-1.png",
    images: normalizeImages(product),
    downloadUrl: product?.downloadUrl || "",
    stock: Number(product?.stock || 0),
    sold: Number(product?.sold || product?.terjual || 0),
    status: product?.status || "Tersedia",
    color: product?.color || product?.themeColor || "#009EFF",
    createdAt: product?.createdAt || "",
    updatedAt: product?.updatedAt || "",
  };
}

function readLocalProducts() {
  if (typeof window === "undefined") {
    return dashboardProducts.map(normalizeProduct);
  }

  try {
    const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);

    if (!saved) {
      return dashboardProducts.map(normalizeProduct);
    }

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed) || parsed.length === 0) {
      return dashboardProducts.map(normalizeProduct);
    }

    return parsed.map(normalizeProduct);
  } catch {
    return dashboardProducts.map(normalizeProduct);
  }
}

async function readBackendProducts() {
  if (!ADMIN_API_URL) return null;

  try {
    const response = await fetch(`${ADMIN_API_URL}/products`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) throw new Error("Gagal mengambil produk");

    const result = await response.json();
    const data = result?.data || result?.products || result;

    if (!Array.isArray(data)) return null;

    return data.map(normalizeProduct);
  } catch {
    return null;
  }
}

export async function loadCatalogProducts() {
  const backendProducts = await readBackendProducts();

  if (backendProducts && backendProducts.length > 0) {
    return backendProducts;
  }

  return readLocalProducts();
}

export function getCatalogProducts(products = []) {
  return products
    .map(normalizeProduct)
    .filter((product) => {
      const status = String(product.status || "").toLowerCase();

      return (
        !status.includes("hapus") &&
        !status.includes("deleted") &&
        !status.includes("draft") &&
        !status.includes("arsip")
      );
    });
}

export function getFreeProducts(products = []) {
  return getCatalogProducts(products).filter((product) => product.isFree);
}

export function findProductBySlug(products = [], slug) {
  return getCatalogProducts(products).find((product) => product.slug === slug);
}

export function getProductDetailLoginHref(slug) {
  return `/login?next=${encodeURIComponent(`/dashboard/katalog/${slug}`)}`;
}