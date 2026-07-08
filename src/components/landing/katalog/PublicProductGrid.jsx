"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const cardThemes = [
  {
    card: "border-[#FF8A3D] bg-[#FFF1E8]",
    imageBox: "bg-white",
  },
  {
    card: "border-[#F6B800] bg-[#FFF8D9]",
    imageBox: "bg-white",
  },
  {
    card: "border-[#009EFF] bg-[#EFFFFF]",
    imageBox: "bg-white",
  },
  {
    card: "border-[#FF8A3D] bg-[#FFF1E8]",
    imageBox: "bg-white",
  },
];

export default function PublicProductGrid({ products = [] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [age, setAge] = useState("Usia");

  const categories = useMemo(() => {
    const values = products.map((item) => item.category).filter(Boolean);
    return ["Semua", ...Array.from(new Set(values))];
  }, [products]);

  const ages = useMemo(() => {
    const values = products.map((item) => item.age).filter(Boolean);
    return ["Usia", ...Array.from(new Set(values))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const keyword = search.toLowerCase().trim();

      const matchSearch =
        !keyword ||
        item.title?.toLowerCase().includes(keyword) ||
        item.description?.toLowerCase().includes(keyword) ||
        item.category?.toLowerCase().includes(keyword);

      const matchCategory =
        category === "Semua" || item.category === category;

      const matchAge = age === "Usia" || item.age === age;

      return matchSearch && matchCategory && matchAge;
    });
  }, [products, search, category, age]);

  return (
    <section className="bg-[#FFFCF7] px-4 pb-16 pt-5">
      <div className="mx-auto w-full max-w-[1180px]">
        {/* FILTER AREA */}
        <div className="mx-auto mb-5 w-full max-w-[820px]">
          {/* Baris 1: Search */}
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari Produk..."
            className="h-9 w-full rounded-full border border-[#DDE5EF] bg-white px-6 text-[12px] font-medium text-[#111827] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#009EFF]"
          />

          {/* Baris 2: Semua filter dalam 1 baris */}
          <div className="mt-3 overflow-x-auto pb-1">
            <div className="flex min-w-[620px] items-center gap-3 sm:min-w-0">
              <button
                type="button"
                onClick={() => {
                  setCategory("Semua");
                  setAge("Usia");
                }}
                className="h-9 flex-1 rounded-full bg-[#009EFF] px-4 text-[11px] font-black text-white transition active:scale-[0.98] sm:text-[12px]"
              >
                Semua
              </button>

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="h-9 flex-1 rounded-full border border-[#DDE5EF] bg-white px-4 text-center text-[11px] font-bold text-[#6B7280] outline-none transition focus:border-[#009EFF] sm:text-[12px]"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item === "Semua" ? "Jenis Edugame" : item}
                  </option>
                ))}
              </select>

              <select
                value={age}
                onChange={(event) => setAge(event.target.value)}
                className="h-9 flex-1 rounded-full border border-[#DDE5EF] bg-white px-4 text-center text-[11px] font-bold text-[#6B7280] outline-none transition focus:border-[#009EFF] sm:text-[12px]"
              >
                {ages.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <button
                type="button"
                className="h-9 flex-1 rounded-full border border-[#DDE5EF] bg-white px-4 text-[11px] font-bold text-[#6B7280] transition active:scale-[0.98] sm:text-[12px]"
              >
                Gratis
              </button>
            </div>
          </div>
        </div>

        <div className="mb-5">
          <span className="inline-flex h-7 items-center rounded-full bg-[#FFF0BD] px-4 text-[11px] font-black text-[#D89000]">
            Produk Gratis
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="flex min-h-[260px] items-center justify-center rounded-[24px] border border-dashed border-[#FFD7B8] bg-white px-5 text-center">
            <div>
              <h2 className="text-[18px] font-black text-[#173B75]">
                Produk gratis belum tersedia
              </h2>

              <p className="mt-2 text-[13px] font-medium text-[#6B7280]">
                Produk gratis akan tampil otomatis setelah data ditambahkan dari
                dashboard admin.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product, index) => {
              const nextDetail = `/katalog/${product.slug}`;
              const loginHref = `/login?next=${encodeURIComponent(nextDetail)}`;
              const theme = cardThemes[index % cardThemes.length];

              return (
                <article
                  key={product.slug}
                  className={`flex min-h-[420px] flex-col rounded-[20px] border-2 p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${theme.card}`}
                >
                  <div
                    className={`flex h-[210px] items-center justify-center overflow-hidden rounded-[16px] ${theme.imageBox}`}
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-contain p-3"
                      onError={(event) => {
                        event.currentTarget.src =
                          "/dashboard/products/product-2.png";
                      }}
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="inline-flex h-6 items-center rounded-full bg-white/70 px-3 text-[10px] font-black text-[#FF7900]">
                      {product.age}
                    </span>

                    <span className="text-[11px] font-black text-[#009EFF]">
                      {product.price}
                    </span>
                  </div>

                  <h3 className="mt-3 line-clamp-2 min-h-[38px] text-[14px] font-black leading-tight text-[#173B75]">
                    {product.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 min-h-[36px] text-[12px] font-medium leading-relaxed text-[#374151]">
                    {product.description}
                  </p>

                  <div className="mt-auto pt-5">
                    <Link
                      href={loginHref}
                      className="flex h-11 w-full items-center justify-center rounded-full bg-[#FF7900] text-[12px] font-black text-white transition hover:bg-[#E86D00] active:scale-[0.98]"
                    >
                      Lihat Detail Produk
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