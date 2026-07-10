"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { getProductDetailLoginHref } from "@/lib/products/publicCatalog";

const productStyles = [
  {
    border: "#FF8A4C",
    bg: "#FFF0E8",
    accent: "#FF7900",
  },
  {
    border: "#FAB800",
    bg: "#FFF9D9",
    accent: "#E27A00",
  },
  {
    border: "#009EFF",
    bg: "#EAF8FF",
    accent: "#009EFF",
  },
  {
    border: "#22C55E",
    bg: "#ECFDF3",
    accent: "#16A34A",
  },
];

const fixedCategories = [
  "Semua",
  "Edugame",
  "Buku",
  "Worksheet",
  "Paket Bundling",
];

function getPriceFilter(product) {
  if (product.isFree) return "Gratis";
  return "Berbayar";
}

export default function PublicProductGrid({ products = [] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [age, setAge] = useState("Semua");
  const [price, setPrice] = useState("Semua");

  const categories = useMemo(() => {
    const dynamicCategories = products
      .map((item) => item.category)
      .filter(Boolean);

    return Array.from(new Set([...fixedCategories, ...dynamicCategories]));
  }, [products]);

  const ages = useMemo(() => {
    return Array.from(
      new Set(["Semua", ...products.map((item) => item.age).filter(Boolean)])
    );
  }, [products]);

  const filteredProducts = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    return products.filter((item) => {
      const title = String(item.title || "").toLowerCase();
      const desc = String(item.description || "").toLowerCase();
      const detail = String(item.detailText || "").toLowerCase();

      const matchKeyword =
        !keyword ||
        title.includes(keyword) ||
        desc.includes(keyword) ||
        detail.includes(keyword);

      const matchCategory =
        category === "Semua" || String(item.category) === category;

      const matchAge = age === "Semua" || String(item.age) === age;

      const matchPrice = price === "Semua" || getPriceFilter(item) === price;

      return matchKeyword && matchCategory && matchAge && matchPrice;
    });
  }, [products, search, category, age, price]);

  function resetFilter() {
    setSearch("");
    setCategory("Semua");
    setAge("Semua");
    setPrice("Semua");
  }

  return (
    <section className="bg-[#FFFCF7] px-3 pb-14 pt-6 sm:px-5 sm:pt-8 lg:px-8">
      <div className="mx-auto w-full max-w-[1180px]">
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
            className="h-11 w-full rounded-full border border-[#DCE6F2] bg-white pl-11 pr-4 text-[14px] font-semibold text-[#17396B] outline-none placeholder:text-[#94A3B8] focus:border-[#009EFF] sm:h-12 sm:text-[15px]"
          />
        </div>

        <div className="mb-5 grid grid-cols-2 gap-2 md:grid-cols-4">
          <button
            type="button"
            onClick={resetFilter}
            className={`h-10 rounded-full px-3 text-[13px] font-black transition sm:h-11 sm:text-[14px] ${
              category === "Semua" && age === "Semua" && price === "Semua"
                ? "bg-[#009EFF] text-white"
                : "border border-[#DCE6F2] bg-white text-[#64748B]"
            }`}
          >
            Semua
          </button>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="h-10 min-w-0 rounded-full border border-[#DCE6F2] bg-white px-3 text-center text-[13px] font-bold text-[#64748B] outline-none [text-align-last:center] sm:h-11 sm:text-[14px]"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "Semua" ? "Jenis Produk" : item}
              </option>
            ))}
          </select>

          <select
            value={age}
            onChange={(event) => setAge(event.target.value)}
            className="h-10 min-w-0 rounded-full border border-[#DCE6F2] bg-white px-3 text-center text-[13px] font-bold text-[#64748B] outline-none [text-align-last:center] sm:h-11 sm:text-[14px]"
          >
            {ages.map((item) => (
              <option key={item} value={item}>
                {item === "Semua" ? "Usia" : item}
              </option>
            ))}
          </select>

          <select
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            className="h-10 min-w-0 rounded-full border border-[#DCE6F2] bg-white px-3 text-center text-[13px] font-bold text-[#64748B] outline-none [text-align-last:center] sm:h-11 sm:text-[14px]"
          >
            <option value="Semua">Harga</option>
            <option value="Gratis">Gratis</option>
            <option value="Berbayar">Berbayar</option>
          </select>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="flex min-h-[260px] items-center justify-center rounded-[24px] border border-[#EEF2F6] bg-white px-5 text-center">
            <div>
              <h3 className="text-[18px] font-black text-[#173B75]">
                Produk belum ditemukan
              </h3>

              <p className="mt-2 text-[14px] font-semibold text-[#64748B]">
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
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((item, index) => {
              const style = productStyles[index % productStyles.length];
              const detailHref = getProductDetailLoginHref(item.slug);

              return (
                <article
                  key={item.slug}
                  className="flex min-w-0 flex-col rounded-[18px] border-2 p-2.5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:rounded-[22px] sm:p-4"
                  style={{
                    borderColor: style.border,
                    backgroundColor: style.bg,
                  }}
                >
                  <div className="overflow-hidden rounded-[14px] bg-white p-2 sm:rounded-[18px]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-[120px] w-full object-contain sm:h-[170px] md:h-[190px] lg:h-[205px]"
                      onError={(event) => {
                        event.currentTarget.src =
                          "/dashboard/products/product-1.png";
                      }}
                    />
                  </div>

                  <div className="mt-2 flex items-start justify-between gap-2 text-[10px] font-black leading-tight sm:mt-3 sm:text-[12px]">
                    <span className="min-w-0 text-[#FF7900]">{item.age}</span>

                    <span className="shrink-0 text-[#009EFF]">
                      {item.price}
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
                      href={detailHref}
                      className="flex h-9 w-full items-center justify-center rounded-full text-[11px] font-black text-white transition active:scale-[0.98] sm:h-10 sm:text-[13px]"
                      style={{
                        backgroundColor: style.accent,
                      }}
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