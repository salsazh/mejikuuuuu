"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  dashboardProducts,
  PRODUCTS_STORAGE_KEY,
} from "@/data/dashboard/dashboardProducts";

const GIFT_QUIZ_STORAGE_KEY = "mejiku-gift-quiz-result-v1";

const cardStyles = [
  {
    border: "border-[#FAB800]",
    bg: "bg-[#FFF8D9]",
  },
  {
    border: "border-[#FF8A4C]",
    bg: "bg-[#FFF0E8]",
  },
];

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

function getProductAge(product) {
  if (product?.age) return product.age;

  const minAge = product?.minAge || product?.ageMin;
  const maxAge = product?.maxAge || product?.ageMax;

  if (minAge && maxAge) return `Usia ${minAge}-${maxAge} Tahun`;
  if (minAge) return `Usia ${minAge}+ Tahun`;

  return "Usia 4-8 Tahun";
}

function getProductAgeRange(product = {}) {
  if (product.minAge || product.maxAge) {
    return [
      safeNumber(product.minAge, 4),
      safeNumber(product.maxAge, safeNumber(product.minAge, 8)),
    ];
  }

  const ageText = getProductAge(product);
  const numbers = ageText.match(/\d+/g)?.map(Number) || [];

  if (numbers.length >= 2) return [numbers[0], numbers[1]];
  if (numbers.length === 1) return [numbers[0], 99];

  return [4, 8];
}

function isAgeMatch(product = {}, ageId) {
  const target = ageRanges[ageId];

  if (!target) return true;

  const [targetMin, targetMax] = target;
  const [productMin, productMax] = getProductAgeRange(product);

  return productMin <= targetMax && productMax >= targetMin;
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

function countKeywordMatches(text, keywords = []) {
  return keywords.reduce((total, keyword) => {
    return text.includes(keyword.toLowerCase()) ? total + 1 : total;
  }, 0);
}

function isVisibleProduct(product = {}) {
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
    age: getProductAge(product),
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

function readProductsFromStorage() {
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

function readLastQuizResult() {
  if (typeof window === "undefined") return null;

  try {
    const saved = localStorage.getItem(GIFT_QUIZ_STORAGE_KEY);

    if (!saved) return null;

    return JSON.parse(saved);
  } catch {
    return null;
  }
}

function scoreProduct(product, quizResult) {
  if (!quizResult) return 0;

  const text = getProductText(product);
  let score = 0;

  if (isAgeMatch(product, quizResult.ageId)) {
    score += 45;
  }

  const formatScore = countKeywordMatches(
    text,
    formatKeywords[quizResult.formatId] || []
  );

  score += formatScore * 18;

  const skillScore = countKeywordMatches(
    text,
    skillKeywords[quizResult.skillId] || []
  );

  score += skillScore * 16;

  const tags = safeText(product.tags);

  if (tags.includes(quizResult.ageId)) score += 15;
  if (tags.includes(quizResult.formatId)) score += 15;
  if (tags.includes(quizResult.skillId)) score += 15;

  if (Number(product.sold || 0) > 0) score += 3;

  return score;
}

function getRecommendedProducts(products, quizResult) {
  const visibleProducts = products.filter(isVisibleProduct);

  if (!quizResult) {
    return visibleProducts.slice(0, 2);
  }

  const scoredProducts = visibleProducts
    .map((product) => ({
      ...product,
      recommendationScore: scoreProduct(product, quizResult),
    }))
    .sort((a, b) => b.recommendationScore - a.recommendationScore);

  const matchedProducts = scoredProducts.filter(
    (product) => product.recommendationScore > 0
  );

  const finalProducts =
    matchedProducts.length > 0 ? matchedProducts : scoredProducts;

  return finalProducts.slice(0, 2);
}

function getDetailHref(product) {
  if (product?.slug) return `/dashboard/katalog/${product.slug}`;

  return "/dashboard/katalog";
}

export default function ProductRecommendation() {
  const [products, setProducts] = useState(dashboardProducts);
  const [quizResult, setQuizResult] = useState(null);

  useEffect(() => {
    function syncData() {
      setProducts(readProductsFromStorage());
      setQuizResult(readLastQuizResult());
    }

    syncData();

    window.addEventListener("storage", syncData);
    window.addEventListener("mejiku-products-updated", syncData);
    window.addEventListener("mejiku-admin-products-updated", syncData);
    window.addEventListener("mejiku-gift-quiz-updated", syncData);

    return () => {
      window.removeEventListener("storage", syncData);
      window.removeEventListener("mejiku-products-updated", syncData);
      window.removeEventListener("mejiku-admin-products-updated", syncData);
      window.removeEventListener("mejiku-gift-quiz-updated", syncData);
    };
  }, []);

  const recommendedProducts = useMemo(() => {
    return getRecommendedProducts(products, quizResult);
  }, [products, quizResult]);

  return (
    <section className="rounded-[22px] bg-white p-4 shadow-sm sm:p-6 lg:rounded-[28px] lg:p-7">
      <div className="mb-4 flex items-start justify-between gap-4 sm:mb-6">
        <div className="min-w-0">
          <h3 className="text-[21px] font-black leading-tight text-[#1F2937] sm:text-[28px]">
            Rekomendasi Produk
          </h3>

          {quizResult ? (
            <p className="mt-1 text-[11px] font-bold text-[#9AA4B5] sm:text-[13px]">
              Berdasarkan hasil kuis Cari Kado terakhir.
            </p>
          ) : (
            <p className="mt-1 text-[11px] font-bold text-[#9AA4B5] sm:text-[13px]">
              Isi kuis Cari Kado untuk rekomendasi yang lebih sesuai.
            </p>
          )}
        </div>

        <Link
          href={quizResult ? "/dashboard/cari-kado" : "/dashboard/katalog"}
          className="shrink-0 pt-1 text-[12px] font-black text-[#FF7900] sm:text-[16px]"
        >
          {quizResult ? "Ulangi Kuis" : "Katalog"}
        </Link>
      </div>

      {recommendedProducts.length === 0 ? (
        <div className="rounded-[18px] border border-dashed border-[#D7DDE8] bg-[#FFFCF7] px-4 py-8 text-center">
          <p className="text-[15px] font-black text-[#173B75]">
            Belum ada produk rekomendasi
          </p>

          <Link
            href="/dashboard/cari-kado"
            className="mt-4 inline-flex rounded-full bg-[#FF7900] px-5 py-2.5 text-[13px] font-black text-white"
          >
            Isi Kuis Cari Kado
          </Link>
        </div>
      ) : (
        <div className="-mx-4 overflow-x-auto px-4 pb-2 scrollbar-hide sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0">
          <div className="flex w-max gap-3 sm:grid sm:w-full sm:grid-cols-2 sm:gap-4 lg:gap-5">
            {recommendedProducts.map((item, index) => {
              const style = cardStyles[index % cardStyles.length];

              return (
                <article
                  key={item.id || item.slug || `${item.title}-${index}`}
                  className={`
                    flex shrink-0 flex-col
                    w-[63vw] min-w-[222px] max-w-[270px]
                    min-h-[365px]
                    rounded-[18px] border-2 ${style.border} ${style.bg}
                    p-3 shadow-sm

                    sm:w-auto sm:min-h-[420px] sm:max-w-none sm:p-4 sm:rounded-[20px]

                    lg:min-h-[460px] lg:p-5 lg:rounded-[22px]
                  `}
                >
                  <div className="overflow-hidden rounded-[15px] bg-white sm:rounded-[18px]">
                    <img
                      src={item.image || "/dashboard/products/product-1.png"}
                      alt={item.title}
                      draggable={false}
                      className="h-[145px] w-full object-contain p-2 sm:h-[240px] lg:h-[270px]"
                      onError={(event) => {
                        event.currentTarget.src =
                          "/dashboard/products/product-1.png";
                      }}
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 sm:mt-4">
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-black text-[#FF7900] ring-1 ring-[#FFD7B8] sm:px-3 sm:py-1 sm:text-[12px]">
                      {item.age}
                    </span>

                    <span className="text-[13px] font-black text-[#009EFF] sm:text-[14px]">
                      {item.price}
                    </span>
                  </div>

                  <h4 className="mt-2 line-clamp-2 text-[15px] font-black leading-snug text-black sm:mt-4 sm:text-[20px]">
                    {item.title}
                  </h4>

                  <p className="mt-2 line-clamp-2 text-[13px] font-medium leading-5 text-[#333333] sm:mt-3 sm:text-[14px] sm:leading-6">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-4 sm:pt-6">
                    <Link
                      href={getDetailHref(item)}
                      className="block rounded-full bg-[#FF7900] px-3 py-2.5 text-center text-[13px] font-black text-white transition hover:bg-[#E86D00] active:scale-[0.98] sm:px-4 sm:py-3 sm:text-[14px]"
                    >
                      Lihat Detail
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}