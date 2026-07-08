"use client";

import Link from "next/link";
import { dashboardProducts } from "@/data/dashboard/dashboardProducts";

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

export default function ProductRecommendation() {
  return (
    <section className="rounded-[22px] bg-white p-4 shadow-sm sm:p-6 lg:rounded-[28px] lg:p-7">
      {/* HEADER */}
      <div className="mb-4 flex items-start justify-between gap-4 sm:mb-6">
        <h3 className="text-[21px] font-black leading-tight text-[#1F2937] sm:text-[28px] whitespace-nowrap">
          Rekomendasi Produk
        </h3>

        <Link
          href="/dashboard/katalog"
          className="pt-1 text-[12px] font-black text-[#FF7900] sm:text-[16px]"
        >
          Katalog
        </Link>
      </div>

      {/* CARD WRAPPER */}
      <div className="-mx-4 overflow-x-auto px-4 pb-2 scrollbar-hide sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0">
        <div className="flex w-max gap-3 sm:grid sm:w-full sm:grid-cols-2 sm:gap-4 lg:gap-5">
          {dashboardProducts.slice(0, 2).map((item, index) => {
            const style = cardStyles[index % cardStyles.length];

            return (
              <article
                key={`${item.title}-${index}`}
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
                {/* IMAGE */}
                <div className="overflow-hidden rounded-[15px] bg-white sm:rounded-[18px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    draggable={false}
                    className="h-[145px] w-full object-contain p-2 sm:h-[240px] lg:h-[270px]"
                  />
                </div>

                {/* TAG */}
                <div className="mt-3 flex items-center justify-between gap-2 sm:mt-4">
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-black text-[#FF7900] ring-1 ring-[#FFD7B8] sm:px-3 sm:py-1 sm:text-[12px]">
                    {item.age}
                  </span>

                  <span className="text-[13px] font-black text-[#009EFF] sm:text-[14px]">
                    {item.price}
                  </span>
                </div>

                {/* TITLE */}
                <h4 className="mt-2 line-clamp-2 text-[15px] font-black leading-snug text-black sm:mt-4 sm:text-[20px]">
                  {item.title}
                </h4>

                {/* DESC */}
                <p className="mt-2 line-clamp-2 text-[13px] font-medium leading-5 text-[#333333] sm:mt-3 sm:text-[14px] sm:leading-6">
                  {item.description}
                </p>

                {/* BUTTON */}
                <div className="mt-auto pt-4 sm:pt-6">
                  <Link
                    href={item.detailHref || "/dashboard/katalog"}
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

      {/* SCROLLBAR HIDE */}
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