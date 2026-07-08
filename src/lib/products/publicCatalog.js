import { dashboardProducts } from "@/data/dashboard/dashboardProducts";

export const PUBLIC_PRODUCTS_API_URL =
  process.env.NEXT_PUBLIC_PRODUCTS_API_URL || "";

const PRODUCT_STORAGE_KEYS = [
  "mejiku_dashboard_products",
  "mejiku_products",
  "dashboardProducts",
];

export function getProductPrice(product) {
  return product?.price ?? product?.harga ?? product?.normalPrice ?? "Gratis";
}

export function getProductUnitPrice(product) {
  if (!product) return 0;

  if (product.isFree === true) {
    return 0;
  }

  if (typeof product.unitPrice === "number") {
    return product.unitPrice;
  }

  if (typeof product.price === "number") {
    return product.price;
  }

  const text = String(product.price || "").toLowerCase().trim();

  if (text.includes("gratis") || text.includes("free")) {
    return 0;
  }

  const numeric = Number(text.replace(/[^\d]/g, ""));

  if (Number.isNaN(numeric)) {
    return 0;
  }

  return numeric;
}

export function isFreeProduct(product) {
  if (product?.isFree === true) {
    return true;
  }

  const unitPrice = getProductUnitPrice(product);

  if (unitPrice <= 0) {
    return true;
  }

  const price = getProductPrice(product);
  const text = String(price).toLowerCase().trim();

  return text.includes("gratis") || text.includes("free");
}

export function normalizeProduct(product) {
  const slug =
    product?.slug ||
    product?.id ||
    String(product?.title || product?.name || "produk")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const image =
    product?.image ||
    product?.thumbnail ||
    product?.cover ||
    "/dashboard/products/product-2.png";

  return {
    ...product,
    slug,
    title: product?.title || product?.name || "Produk Mejiku",
    detailName: product?.detailName || product?.title || product?.name,
    description:
      product?.description ||
      product?.shortDescription ||
      "Belajar jadi lebih seru dan menyenangkan!",
    detailText:
      product?.detailText ||
      product?.description ||
      "Produk pembelajaran Mejiku untuk mendukung proses belajar anak.",
    image,
    images:
      product?.images && product.images.length > 0
        ? product.images
        : [image],
    category: product?.category || product?.jenis || "Edugame",
    age: product?.age || product?.usia || "Usia 4-8 Tahun",
    price: getProductPrice(product),
    unitPrice: getProductUnitPrice(product),
    isFree: isFreeProduct(product),
  };
}

function getLocalStorageProducts() {
  if (typeof window === "undefined") return [];

  for (const key of PRODUCT_STORAGE_KEYS) {
    try {
      const raw = localStorage.getItem(key);

      if (!raw) continue;

      const parsed = JSON.parse(raw);

      if (Array.isArray(parsed)) {
        return parsed;
      }

      if (Array.isArray(parsed?.data)) {
        return parsed.data;
      }

      if (Array.isArray(parsed?.products)) {
        return parsed.products;
      }
    } catch (error) {
      console.warn(`Gagal membaca localStorage ${key}`, error);
    }
  }

  return [];
}

export async function loadCatalogProducts() {
  if (PUBLIC_PRODUCTS_API_URL) {
    try {
      const response = await fetch(PUBLIC_PRODUCTS_API_URL, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      });

      if (response.ok) {
        const result = await response.json();

        if (Array.isArray(result)) {
          return result.map(normalizeProduct);
        }

        if (Array.isArray(result?.data)) {
          return result.data.map(normalizeProduct);
        }

        if (Array.isArray(result?.products)) {
          return result.products.map(normalizeProduct);
        }
      }
    } catch (error) {
      console.warn("Gagal mengambil produk dari backend", error);
    }
  }

  const localProducts = getLocalStorageProducts();

  if (localProducts.length > 0) {
    return localProducts.map(normalizeProduct);
  }

  return dashboardProducts.map(normalizeProduct);
}

export function getFreeProducts(products) {
  return products.filter(isFreeProduct);
}

export function findProductBySlug(products, slug) {
  return products.find((item) => item.slug === slug);
}