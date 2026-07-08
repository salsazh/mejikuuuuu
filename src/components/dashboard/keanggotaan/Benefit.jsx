"use client";

const benefits = [
  {
    title: "Diskon 30% Semua Produk",
    icon: "/dashboard/keanggotaan/benefit/benefit-discount.png",
  },
  {
    title: "Print and Play gratis unlimited",
    icon: "/dashboard/keanggotaan/benefit/benefit-infinity.png",
  },
  {
    title: "Hadiah Fisik Eksklusif Bulanan",
    icon: "/dashboard/keanggotaan/benefit/benefit-gift.png",
  },
  {
    title: "Konsultasi kurikulum pribadi",
    icon: "/dashboard/keanggotaan/benefit/benefit-phone.png",
  },
  {
    title: "Poin bintang 5x lebih banyak",
    icon: "/dashboard/keanggotaan/benefit/benefit-flash.png",
  },
  {
    title: "Akses beta fitur terbaru",
    icon: "/dashboard/keanggotaan/benefit/benefit-beta.png",
  },
  {
    title: "Early Access produk baru",
    icon: "/dashboard/keanggotaan/benefit/benefit-early.png",
  },
  {
    title: "Grup VIP komunitas",
    icon: "/dashboard/keanggotaan/benefit/benefit-group.png",
  },
];

export default function KeanggotaanBenefit() {
  return (
    <section
      className="
        rounded-[24px] border border-[#EEF2F6] bg-white
        p-5 shadow-sm
        sm:p-7
      "
    >
      <h3
        className="
          mb-5 text-[20px] font-black text-[#1F2937]
          sm:text-[28px]
        "
      >
        Benefit Aktif
      </h3>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {benefits.map((item) => (
          <div
            key={item.title}
            className="
              flex items-center justify-between gap-4
              rounded-[16px] bg-[#FFF0E2]
              px-4 py-3
              sm:px-5 sm:py-4
            "
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="
                  flex h-9 w-9 shrink-0 items-center justify-center
                  rounded-[12px] bg-white
                "
              >
                <img
                  src={item.icon}
                  alt={item.title}
                  className="h-5 w-5 object-contain"
                />
              </span>

              <p
                className="
                  min-w-0 text-[13px] font-black text-[#1F2937]
                  sm:text-[15px]
                  lg:text-[16px]
                "
              >
                {item.title}
              </p>
            </div>

            <img
              src="/dashboard/keanggotaan/icons/check.png"
              alt="Aktif"
              className="h-5 w-5 shrink-0 object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
}