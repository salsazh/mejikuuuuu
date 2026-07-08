import { plans } from "@/data/plans";

export default function bundlingSection() {
  return (
    <section id="berlangganan" className="bg-transparent py-8 md:py-10">
      {/* HEADER */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex rounded-full bg-[#FFF1C8] px-4 py-1 font-heading text-xs font-semibold text-[#F66606]">
          Paket Bundling
        </span>

        <h2 className="mt-4 max-w-[620px] font-heading text-[28px] font-bold leading-tight text-black md:text-[34px]">
          <span className="text-[#009EFF]">Paket belajar</span> lengkap untuk
          pengalaman bermain yang maksimal!
        </h2>
      </div>

      {/* SLIDER */}
      <div className="mt-6 w-full overflow-x-auto overflow-y-visible scrollbar-hide">
        <div className="flex w-max gap-4 px-4 pb-5 pt-1 sm:px-6 lg:px-[calc((100vw-1280px)/2+32px)]">
          {plans.map((plan, index) => {
            const borderColors = [
              "border-[#FAB800]",
              "border-[#F66606]",
              "border-[#FAB800]",
              "border-[#F66606]",
              "border-[#009EFF]",
            ];

            return (
              <article
                key={plan.title}
                className={`flex min-h-[500px] w-[270px] shrink-0 flex-col rounded-[22px] border-2 bg-white p-3 shadow-sm transition hover:shadow-md sm:min-h-[520px] sm:w-[290px] sm:p-4 md:min-h-[540px] md:w-[315px] ${
                  borderColors[index % borderColors.length]
                }`}
              >
                {/* IMAGE */}
                <div className="mb-5 h-[245px] rounded-[16px] sm:h-[260px] md:h-[285px]">
                  <img
                    src={plan.image}
                    alt={plan.title}
                    className="h-full w-full translate-y-3 scale-y-[1.08] rounded-[16px] object-cover object-center"
                  />
                </div>

                {/* TAG */}
                <span className="mt-3 w-fit rounded-full bg-[#FFF1C8] px-3 py-1.5 font-heading text-[10px] font-semibold text-[#F66606] sm:text-xs">
                  {plan.tag}
                </span>

                {/* TITLE */}
                <h3 className="mt-5 font-heading text-[17px] font-bold leading-tight text-black sm:text-[19px] md:text-[20px]">
                  {plan.title}
                </h3>

                {/* PRICE */}
                <p className="mt-3 font-heading text-[15px] font-bold text-[#009EFF] sm:text-[16px]">
                  {plan.priceLabel}
                </p>

                {/* BUTTON */}
                <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
                  <button className="flex h-10 items-center justify-center rounded-full bg-[#009EFF] px-3 font-heading text-[11px] font-semibold text-white transition hover:bg-[#1EAAFF] sm:h-11 sm:text-xs md:h-12 md:text-sm">
                    Lihat Detail
                  </button>

                  <button className="flex h-10 items-center justify-center rounded-full border-2 border-[#009EFF] bg-white px-3 font-heading text-[11px] font-extrabold text-black transition hover:bg-[#EAF7FF] sm:h-11 sm:text-xs md:h-12 md:text-sm">
                    Coba
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}