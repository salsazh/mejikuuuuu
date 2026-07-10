import {
  dashboardProducts,
  PRODUCTS_STORAGE_KEY,
} from "@/data/dashboard/dashboardProducts";

const BASE_URL = process.env.NEXT_PUBLIC_ADMIN_API_URL || "";

const formatKeywords = {
  story: [
    "buku",
    "cerita",
    "ensiklopedia",
    "majalah",
    "membaca",
    "bercerita",
    "literasi",
  ],
  interactive: [
    "edugame",
    "game",
    "permainan",
    "board",
    "papan",
    "interaktif",
    "strategi",
  ],
  worksheet: [
    "worksheet",
    "printable",
    "lembar",
    "aktivitas",
    "mencoret",
    "mengisi",
    "latihan",
  ],
};

const skillKeywords = {
  c1: [
    "mengenal",
    "mengingat",
    "pengetahuan",
    "literasi",
    "angka",
    "bilangan",
    "dasar",
  ],
  c2: [
    "memahami",
    "konsep",
    "sains",
    "nilai",
    "agama",
    "ramadhan",
    "ensiklopedia",
    "bangun ruang",
  ],
  c3: [
    "praktek",
    "praktik",
    "langsung",
    "berhitung",
    "numerasi",
    "motorik",
    "count",
    "menghitung",
  ],
  c4: [
    "pemecahan",
    "masalah",
    "logika",
    "geometri",
    "strategi",
    "geometry",
    "pola",
  ],
  c5: [
    "keputusan",
    "memilih",
    "kritis",
    "nilai kehidupan",
    "akibat",
    "pilihan",
  ],
  c6: [
    "kreasi",
    "berkreasi",
    "imajinasi",
    "kreativitas",
    "robot",
    "dinosaurus",
    "luar angkasa",
    "transportasi",
  ],
};

const ageRanges = {
  "3-4": [3, 4],
  "5-7": [5, 7],
  "8+": [8, 99],
};

function safeText(value) {
  return String(value || "").toLowerCase();
}

function safeNumber(value, fallback = 0) {
  const number = Number(String(value || "").replace(/[^\d]/g, ""));
  return Number.isFinite(number) ? number : fallback;
}

export function isVisibleProduct(product = {}) {
  const status = safeText(product.status);

  return (
    !status.includes("hapus") &&
    !status.includes("deleted") &&
    !status.includes("draft") &&
    !status.includes("arsip") &&
    !status.includes("nonaktif") &&
    !status.includes("tidak aktif")
  );
}

export function getProductAgeText(product = {}) {
  if (product.age) return product.age;

  const minAge = product.minAge || product.ageMin;
  const maxAge = product.maxAge || product.ageMax;

  if (minAge && maxAge) return `Usia ${minAge}-${maxAge} Tahun`;
  if (minAge) return `Usia ${minAge}+ Tahun`;

  return "Usia 4-8 Tahun";
}

function getProductText(product = {}) {
  const bullets = Array.isArray(product.bullets)
    ? product.bullets.join(" ")
    : "";

  return [
    product.title,
    product.detailName,
    product.description,
    product.detailText,
    product.category,
    product.tags,
    product.age,
    bullets,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function getProductAgeRange(product = {}) {
  if (product.minAge || product.maxAge) {
    return [
      safeNumber(product.minAge, 4),
      safeNumber(product.maxAge, safeNumber(product.minAge, 8)),
    ];
  }

  const ageText = getProductAgeText(product);
  const numbers = ageText.match(/\d+/g)?.map(Number) || [];

  if (numbers.length >= 2) {
    return [numbers[0], numbers[1]];
  }

  if (numbers.length === 1) {
    return [numbers[0], 99];
  }

  return [4, 8];
}

function isAgeMatch(product = {}, selectedAge) {
  const target = ageRanges[selectedAge];

  if (!target) return true;

  const [targetMin, targetMax] = target;
  const [productMin, productMax] = getProductAgeRange(product);

  return productMin <= targetMax && productMax >= targetMin;
}

function countKeywordMatches(text, keywords = []) {
  return keywords.reduce((total, keyword) => {
    return text.includes(keyword.toLowerCase()) ? total + 1 : total;
  }, 0);
}

function normalizeProduct(product = {}, index = 0) {
  const unitPrice = Number(product.unitPrice || product.harga || 0);
  const image =
    product.image || product.gambar || "/dashboard/products/product-1.png";

  return {
    id: product.id || product.slug || `PRD-${index + 1}`,
    slug: product.slug || `produk-${index + 1}`,
    title: product.title || product.name || product.nama || "Produk Mejiku",
    detailName:
      product.detailName || product.title || product.name || "Produk Mejiku",
    description:
      product.description ||
      product.deskripsi ||
      "Deskripsi produk belum tersedia.",
    detailText:
      product.detailText ||
      product.description ||
      product.deskripsi ||
      "Detail produk belum tersedia.",
    category: product.category || product.kategori || "Edugame",
    tags: product.tags || "",
    age: getProductAgeText(product),
    minAge: product.minAge,
    maxAge: product.maxAge,
    price:
      product.price ||
      (unitPrice <= 0
        ? "Gratis"
        : `Rp${unitPrice.toLocaleString("id-ID")}`),
    unitPrice,
    originalPrice: Number(product.originalPrice || unitPrice || 0),
    isFree:
      product.isFree === true ||
      unitPrice === 0 ||
      String(product.price || "").toLowerCase() === "gratis",
    stock:
      product.stock === "Unlimited" || product.unlimitedStock
        ? "Unlimited"
        : Number(product.stock || 0),
    unlimitedStock:
      product.unlimitedStock === true || product.stock === "Unlimited",
    sold: Number(product.sold || 0),
    image,
    images:
      Array.isArray(product.images) && product.images.length > 0
        ? product.images
        : [image],
    downloadUrl: product.downloadUrl || "",
    status: product.status || "Tersedia",
    bullets: Array.isArray(product.bullets) ? product.bullets : [],
  };
}

function readProductsFromLocalStorage() {
  if (typeof window === "undefined") {
    return dashboardProducts.map(normalizeProduct);
  }

  try {
    const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);

    if (!saved) {
      const initialProducts = dashboardProducts.map(normalizeProduct);

      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(initialProducts));

      return initialProducts;
    }

    const parsed = JSON.parse(saved);

    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map(normalizeProduct);
    }

    return dashboardProducts.map(normalizeProduct);
  } catch {
    return dashboardProducts.map(normalizeProduct);
  }
}

export async function loadGiftProducts() {
  if (BASE_URL) {
    try {
      const response = await fetch(`${BASE_URL}/products`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Gagal mengambil produk dari backend.");
      }

      const result = await response.json();
      const data = Array.isArray(result)
        ? result
        : result?.data || result?.products || [];

      if (Array.isArray(data) && data.length > 0) {
        return data.map(normalizeProduct).filter(isVisibleProduct);
      }
    } catch {
      return readProductsFromLocalStorage().filter(isVisibleProduct);
    }
  }

  return readProductsFromLocalStorage().filter(isVisibleProduct);
}

function scoreProduct(product, answers) {
  const text = getProductText(product);
  let score = 0;

  if (isAgeMatch(product, answers.ageId)) {
    score += 45;
  }

  const formatScore = countKeywordMatches(
    text,
    formatKeywords[answers.formatId] || []
  );

  score += formatScore * 18;

  const skillScore = countKeywordMatches(
    text,
    skillKeywords[answers.skillId] || []
  );

  score += skillScore * 16;

  const tags = safeText(product.tags);

  if (tags.includes(answers.ageId)) score += 15;
  if (tags.includes(answers.formatId)) score += 15;
  if (tags.includes(answers.skillId)) score += 15;

  if (Number(product.sold || 0) > 0) score += 3;

  return score;
}

export function recommendGiftProducts(products = [], answers = {}, limit = 3) {
  const visibleProducts = products.filter(isVisibleProduct);

  const scoredProducts = visibleProducts
    .map((product) => ({
      ...product,
      recommendationScore: scoreProduct(product, answers),
    }))
    .sort((a, b) => b.recommendationScore - a.recommendationScore);

  const matchedProducts = scoredProducts.filter(
    (product) => product.recommendationScore > 0
  );

  const finalProducts =
    matchedProducts.length > 0 ? matchedProducts : scoredProducts;

  return finalProducts.slice(0, limit);
}

export function formatProductPrice(product = {}) {
  const unitPrice = Number(product.unitPrice || 0);
  const priceText = String(product.price || "").toLowerCase();

  if (product.isFree === true || unitPrice === 0 || priceText === "gratis") {
    return "Gratis";
  }

  if (product.price) return product.price;

  return `Rp${unitPrice.toLocaleString("id-ID")}`;
}

export function getProductStockText(product = {}) {
  if (product.stock === "Unlimited" || product.unlimitedStock) return "Digital";

  return product.stock || 0;
}