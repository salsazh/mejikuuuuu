"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  dashboardProducts,
  PRODUCTS_STORAGE_KEY,
} from "@/data/dashboard/dashboardProducts";

const productStyles = [
  { border: "border-[#FF8A4C]", bg: "bg-[#FFF0E8]", button: "bg-[#FF7900]" },
  { border: "border-[#FAB800]", bg: "bg-[#FFF9D9]", button: "bg-[#FAB800]" },
  { border: "border-[#009EFF]", bg: "bg-[#EAF8FF]", button: "bg-[#009EFF]" },
];

const categoryOptions = [
  "Semua",
  "Edugame",
  "Buku",
  "Worksheet",
  "Paket Bundling",
];

function formatPrice(product) {
  const priceText = String(product?.price || "").toLowerCase();
  const unitPrice = Number(product?.unitPrice || 0);

  if (product?.isFree === true || unitPrice === 0 || priceText === "gratis") {
    return "Gratis";
  }

  if (product?.price) return product.price;

  return `Rp${unitPrice.toLocaleString("id-ID")}`;
}

function getProductAge(product) {
  if (product?.age) return product.age;

  const minAge = product?.minAge || product?.ageMin;
  const maxAge = product?.maxAge || product?.ageMax;

  if (minAge && maxAge) return `Usia ${minAge}-${maxAge} Tahun`;
  if (minAge) return `Usia ${minAge}+ Tahun`;

  return "Usia 4-8 Tahun";
}

function getProductImage(product) {
  return product?.image || "/dashboard/products/product-1.png";
}

function isVisibleProduct(product) {
  const status = String(product?.status || "").toLowerCase();

  return (
    !status.includes("hapus") &&
    !status.includes("deleted") &&
    !status.includes("draft") &&
    !status.includes("arsip") &&
    !status.includes("nonaktif") &&
    !status.includes("tidak aktif")
  );
}

function readProductsFromStorage() {
  if (typeof window === "undefined") return dashboardProducts;

  try {
    const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);

    if (!saved) {
      localStorage.setItem(
        PRODUCTS_STORAGE_KEY,
        JSON.stringify(dashboardProducts)
      );

      return dashboardProducts;
    }

    const parsed = JSON.parse(saved);

    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }

    return dashboardProducts;
  } catch {
    localStorage.removeItem(PRODUCTS_STORAGE_KEY);
    return dashboardProducts;
  }
}

export default function ProductCatalog() {
  const [products, setProducts] = useState(dashboardProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [age, setAge] = useState("Semua");
  const [price, setPrice] = useState("Semua");

  useEffect(() => {
    function loadProducts() {
      setProducts(readProductsFromStorage());
    }

    loadProducts();

    window.addEventListener("storage", loadProducts);
    window.addEventListener("mejiku-products-updated", loadProducts);
    window.addEventListener("mejiku-admin-products-updated", loadProducts);

    return () => {
      window.removeEventListener("storage", loadProducts);
      window.removeEventListener("mejiku-products-updated", loadProducts);
      window.removeEventListener("mejiku-admin-products-updated", loadProducts);
    };
  }, []);

  const ageOptions = useMemo(() => {
    const dynamicAges = products.map(getProductAge).filter(Boolean);

    return Array.from(new Set(["Semua", ...dynamicAges]));
  }, [products]);

  const filteredProducts = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return products.filter((item) => {
      const title = String(item?.title || "").toLowerCase();
      const description = String(item?.description || "").toLowerCase();
      const detailText = String(item?.detailText || "").toLowerCase();

      const productCategory = item?.category || "Edugame";
      const productAge = getProductAge(item);
      const productPrice = formatPrice(item);

      const matchSearch =
        !keyword ||
        title.includes(keyword) ||
        description.includes(keyword) ||
        detailText.includes(keyword);

      const matchCategory =
        category === "Semua" || productCategory === category;

      const matchAge = age === "Semua" || productAge === age;

      const matchPrice =
        price === "Semua" ||
        (price === "Gratis" && productPrice === "Gratis") ||
        (price === "Berbayar" && productPrice !== "Gratis");

      return (
        isVisibleProduct(item) &&
        matchSearch &&
        matchCategory &&
        matchAge &&
        matchPrice
      );
    });
  }, [products, search, category, age, price]);

  function resetFilter() {
    setSearch("");
    setCategory("Semua");
    setAge("Semua");
    setPrice("Semua");
  }

  return (
    <section
      className="
        min-h-screen w-full overflow-x-hidden bg-[#FFFCF7]
        pt-[74px] sm:pt-[82px]
        lg:ml-[270px] lg:w-[calc(100%-270px)] lg:pt-[76px]
      "
    >
      <div className="w-full px-3 pb-10 sm:px-5 lg:px-7">
        <div className="relative mb-3">
          <img
            src="/dashboard/icons/search.png"
            alt="Search"
            className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 object-contain sm:h-5 sm:w-5"
          />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari Produk..."
            className="
              h-11 w-full rounded-full border border-[#17396B]
              bg-white pl-11 pr-4 text-[14px] font-semibold
              text-[#17396B] outline-none placeholder:text-[#94A3B8]
              focus:border-[#009EFF]
              sm:h-12 sm:text-[16px]
            "
          />
        </div>

        <div className="mb-5 grid grid-cols-2 gap-2 md:grid-cols-4">
          <button
            type="button"
            onClick={resetFilter}
            className={`
              h-10 rounded-full px-3 text-[13px] font-black
              sm:h-11 sm:text-[15px]
              ${
                category === "Semua" && age === "Semua" && price === "Semua"
                  ? "bg-[#009EFF] text-white"
                  : "border border-[#009EFF] bg-white text-[#009EFF]"
              }
            `}
          >
            Semua
          </button>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="
              h-10 min-w-0 rounded-full border border-[#009EFF]
              bg-white px-2 text-center text-[13px] font-bold
              text-[#009EFF] outline-none [text-align-last:center]
              sm:h-11 sm:text-[15px]
            "
          >
            {categoryOptions.map((item) => (
              <option key={item} value={item}>
                {item === "Semua" ? "Jenis Produk" : item}
              </option>
            ))}
          </select>

          <select
            value={age}
            onChange={(event) => setAge(event.target.value)}
            className="
              h-10 min-w-0 rounded-full border border-[#009EFF]
              bg-white px-2 text-center text-[13px] font-bold
              text-[#009EFF] outline-none [text-align-last:center]
              sm:h-11 sm:text-[15px]
            "
          >
            {ageOptions.map((item) => (
              <option key={item} value={item}>
                {item === "Semua" ? "Usia" : item}
              </option>
            ))}
          </select>

          <select
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            className="
              h-10 min-w-0 rounded-full border border-[#009EFF]
              bg-white px-2 text-center text-[13px] font-bold
              text-[#009EFF] outline-none [text-align-last:center]
              sm:h-11 sm:text-[15px]
            "
          >
            <option value="Semua">Harga</option>
            <option value="Gratis">Gratis</option>
            <option value="Berbayar">Berbayar</option>
          </select>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-[22px] border border-[#E5EAF1] bg-white p-8 text-center shadow-sm">
            <p className="text-[16px] font-black text-[#173B75]">
              Produk tidak ditemukan
            </p>

            <p className="mt-2 text-[13px] font-semibold text-[#64748B]">
              Coba ubah kata kunci atau filter produk.
            </p>

            <button
              type="button"
              onClick={resetFilter}
              className="mt-5 rounded-full bg-[#FF7900] px-6 py-3 text-[13px] font-black text-white"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div
            className="
              grid w-full grid-cols-2 gap-3
              sm:gap-4
              md:grid-cols-3
              xl:grid-cols-4
            "
          >
            {filteredProducts.map((item, index) => {
              const style = productStyles[index % productStyles.length];
              const productAge = getProductAge(item);
              const productPrice = formatPrice(item);
              const productImage = getProductImage(item);

              return (
                <article
                  key={item.slug || item.id || item.title}
                  className={`
                    flex min-w-0 flex-col rounded-[18px] border-2
                    ${style.border} ${style.bg}
                    p-2.5 shadow-sm transition hover:-translate-y-1 hover:shadow-md
                    sm:rounded-[22px] sm:p-4
                  `}
                >
                  <div className="overflow-hidden rounded-[14px] bg-white p-2 sm:rounded-[18px]">
                    <img
                      src={productImage}
                      alt={item.title || "Produk Mejiku"}
                      className="
                        h-[120px] w-full object-contain
                        sm:h-[170px]
                        md:h-[190px]
                        lg:h-[205px]
                      "
                      onError={(event) => {
                        event.currentTarget.src =
                          "/dashboard/products/product-1.png";
                      }}
                    />
                  </div>

                  <div className="mt-2 flex items-start justify-between gap-2 text-[10px] font-black leading-tight sm:mt-3 sm:text-[12px]">
                    <span className="min-w-0 text-[#FF7900]">
                      {productAge}
                    </span>

                    <span className="shrink-0 text-[#009EFF]">
                      {productPrice}
                    </span>
                  </div>

                  <h3 className="mt-1.5 line-clamp-2 text-[12.5px] font-black leading-tight text-[#17396B] sm:text-[16px] lg:text-[17px]">
                    {item.title}
                  </h3>

                  <p className="mt-1 line-clamp-2 text-[10.5px] font-medium leading-snug text-[#64748B] sm:text-[13px]">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-3">
                    <Link
                      href={`/dashboard/katalog/${item.slug}`}
                      className={`
                        flex h-9 w-full items-center justify-center
                        rounded-full text-[11px] font-black text-white
                        transition active:scale-[0.98]
                        sm:h-10 sm:text-[13px]
                        ${style.button}
                      `}
                    >
                      Lihat Detail
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}