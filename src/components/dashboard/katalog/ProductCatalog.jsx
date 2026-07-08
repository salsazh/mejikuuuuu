"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { dashboardProducts } from "@/data/dashboard/dashboardProducts";

const productStyles = [
  { border: "border-[#FF8A4C]", bg: "bg-[#FFF0E8]" },
  { border: "border-[#FAB800]", bg: "bg-[#FFF9D9]" },
  { border: "border-[#009EFF]", bg: "bg-[#EAF8FF]" },
];

export default function ProductCatalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [age, setAge] = useState("Semua");
  const [price, setPrice] = useState("Semua");

  const filteredProducts = useMemo(() => {
    return dashboardProducts.filter((item) => {
      const title = item.title?.toLowerCase() || "";
      const desc = item.description?.toLowerCase() || "";
      const keyword = search.toLowerCase();

      return (
        (title.includes(keyword) || desc.includes(keyword)) &&
        (category === "Semua" || item.category === category) &&
        (age === "Semua" || item.age === age) &&
        (price === "Semua" || item.price === price)
      );
    });
  }, [search, category, age, price]);

  return (
    <section
      className="
        w-full overflow-x-hidden
        pt-[70px] sm:pt-[80px] lg:pt-[60px]
        lg:ml-[270px] lg:w-[calc(100%-270px)]
      "
    >
      <div className="w-full px-2 sm:px-3 lg:px-4">
        {/* SEARCH */}
        <div className="relative mb-3">
          <img
            src="/dashboard/icons/search.png"
            alt="Search"
            className="
              absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2
              sm:h-5 sm:w-5
              lg:h-4 lg:w-4
            "
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari Produk..."
            className="
              h-11 w-full rounded-full border border-[#17396B]
              pl-11 pr-4 text-[14px] outline-none
              placeholder:text-gray-400
              sm:h-12 sm:text-[16px]
              md:text-[17px]
              lg:h-11 lg:text-[14px]
            "
          />
        </div>

        {/* FILTER */}
        <div
          className="
            mb-4 grid grid-cols-2 gap-2 text-center
            md:grid-cols-4
          "
        >
          <button
            type="button"
            onClick={() => {
              setCategory("Semua");
              setAge("Semua");
              setPrice("Semua");
            }}
            className={`
              flex h-10 w-full min-w-0 items-center justify-center
              rounded-full px-3 text-center
              text-[13px] font-bold
              sm:h-11 sm:text-[15px]
              md:text-[16px]
              lg:h-10 lg:text-[16px]
              ${
                category === "Semua" && age === "Semua" && price === "Semua"
                  ? "bg-[#009EFF] text-white"
                  : "border border-[#009EFF] text-[#009EFF]"
              }
            `}
          >
            Semua
          </button>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="
              h-10 w-full min-w-0 rounded-full
              border border-[#009EFF] bg-white
              px-2 text-center [text-align-last:center]
              text-[13px] font-medium text-[#009EFF]
              outline-none
              sm:h-11 sm:text-[15px]
              md:text-[16px]
              lg:h-10 lg:text-[16px]
            "
          >
            <option value="Semua">Jenis Produk</option>
            <option value="Edugame">Edugame</option>
            <option value="Buku">Buku</option>
            <option value="Worksheet">Worksheet</option>
          </select>

          <select
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="
              h-10 w-full min-w-0 rounded-full
              border border-[#009EFF] bg-white
              px-2 text-center [text-align-last:center]
              text-[13px] font-medium text-[#009EFF]
              outline-none
              sm:h-11 sm:text-[15px]
              md:text-[16px]
              lg:h-10 lg:text-[16px]
            "
          >
            <option value="Semua">Usia</option>
            <option value="Usia 4-8 Tahun">Usia 4-8 Tahun</option>
          </select>

          <select
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="
              h-10 w-full min-w-0 rounded-full
              border border-[#009EFF] bg-white
              px-2 text-center [text-align-last:center]
              text-[13px] font-medium text-[#009EFF]
              outline-none
              sm:h-11 sm:text-[15px]
              md:text-[16px]
              lg:h-10 lg:text-[16px]
            "
          >
            <option value="Semua">Harga</option>
            <option value="Gratis">Gratis</option>
          </select>
        </div>

        {/* GRID */}
        <div
          className="
            grid w-full grid-cols-2
            gap-2
            sm:gap-3
            md:grid-cols-2 md:gap-3
            lg:grid-cols-3 lg:gap-4
          "
        >
          {filteredProducts.map((item, index) => {
            const style = productStyles[index % productStyles.length];

            return (
              <article
                key={item.slug}
                className={`
                  flex w-full min-w-0 flex-col
                  rounded-[16px] border-2
                  ${style.border} ${style.bg}
                  p-2.5
                  sm:p-4
                  lg:p-4
                `}
              >
                {/* IMAGE */}
                <div
                  className="
                    overflow-hidden rounded-[12px] bg-white
                    p-1
                    sm:p-2
                    lg:p-0
                  "
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="
                      h-[115px] w-full object-contain
                      sm:h-[155px]
                      md:h-[180px]
                      lg:h-[220px]
                    "
                  />
                </div>

                {/* TAG */}
                <div
                  className="
                    mt-2 flex items-center justify-between gap-1
                    text-[10px] font-bold leading-tight
                    sm:mt-3 sm:text-[12px]
                    md:text-[13px]
                    lg:text-[12px]
                  "
                >
                  <span className="min-w-0 text-[#FF7900]">{item.age}</span>
                  <span className="shrink-0 text-[#009EFF]">{item.price}</span>
                </div>

                {/* TITLE */}
                <h3
                  className="
                    mt-1.5 line-clamp-2
                    text-[13px] font-extrabold leading-tight text-[#17396B]
                    sm:mt-2 sm:text-[16px]
                    md:text-[17px]
                    lg:text-[18px]
                  "
                >
                  {item.title}
                </h3>

                {/* DESC */}
                <p
                  className="
                    mt-1 line-clamp-2
                    text-[10.5px] leading-snug text-gray-600
                    sm:text-[13px]
                    md:text-[14px]
                    lg:text-[12px]
                  "
                >
                  {item.description}
                </p>

                {/* BUTTON */}
                <div className="mt-auto pt-2 sm:pt-3">
                  <Link
                    href={`/dashboard/katalog/${item.slug}`}
                    className="
                      block w-full rounded-full bg-[#FF7900]
                      py-2 text-center text-[11px] font-bold text-white
                      transition hover:bg-[#E86D00] active:scale-[0.98]
                      sm:py-2.5 sm:text-[13px]
                      md:text-[14px]
                      lg:py-2 lg:text-[13px]
                    "
                  >
                    Lihat Detail
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}