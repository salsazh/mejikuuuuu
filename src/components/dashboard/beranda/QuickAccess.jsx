"use client";

const items = [
  {
    title: "Cari Kado Tepat",
    icon: "/dashboard/icons/search.png",
    href: "/dashboard/recommendation",
    bg: "bg-[#FFB37A]",
  },
  {
    title: "Print & Play",
    icon: "/dashboard/icons/print.png",
    href: "/dashboard/print-play",
    bg: "bg-[#7CC8FF]",
  },
  {
    title: "Redeem Store",
    icon: "/dashboard/icons/cart.png",
    href: "/dashboard/redeem",
    bg: "bg-[#7CF2C2]",
  },
  {
    title: "Riwayat Token",
    icon: "/dashboard/icons/token.png",
    href: "/dashboard/history",
    bg: "bg-[#FFE26B]",
  },
  {
    title: "Katalog Produk",
    icon: "/dashboard/icons/katalog.png",
    href: "/dashboard/catalog",
    bg: "bg-[#FF9F6E]",
  },
  {
    title: "Profil Anak",
    icon: "/dashboard/icons/profile-child.png",
    href: "/dashboard/profile",
    bg: "bg-[#6EC1FF]",
  },
];

export default function QuickAccess() {
  const goTo = (href) => {
    window.location.href = href;
  };

  return (
    <section className="rounded-[24px] border border-[#EEF2F6] bg-white p-5 shadow-sm sm:p-6">

      <h3 className="mb-5 text-[18px] font-black text-[#173B75]">
        Akses Cepat
      </h3>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

        {items.map((item) => (
          <button
            key={item.title}
            onClick={() => goTo(item.href)}
            className="rounded-2xl border border-[#E5E7EB] bg-white p-4 text-center transition hover:-translate-y-1 hover:shadow-md active:scale-[0.98]"
          >

            {/* ICON */}
            <span
              className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${item.bg}`}
            >
              <img
                src={item.icon}
                className="h-6 w-6 brightness-200 contrast-125"
              />
            </span>

            {/* 🔥 TITLE FIX: 1 BARIS + FONT LEBIH KECIL */}
            <p
              className="
                mt-3
                text-[12px] sm:text-[14px]
                font-black text-[#173B75]
                leading-tight
                whitespace-nowrap
                overflow-hidden
                text-ellipsis
              "
            >
              {item.title}
            </p>

          </button>
        ))}

      </div>
    </section>
  );
}