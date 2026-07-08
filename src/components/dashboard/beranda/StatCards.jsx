"use client";

const stats = [
  {
    key: "poin",
    title: "Bintang",
    desktopTitle: "Bintang Aktif",
    suffix: "Bintang",
    desc: "Bisa Ditukar!",
    icon: "/dashboard/icons/star.png",
    color: "#FBBF24",
    glow: "bg-yellow-300/30",
  },
  {
    key: "voucherAktif",
    title: "Voucher",
    desktopTitle: "Voucher Aktif",
    suffix: "",
    desc: "Voucher Tersedia",
    icon: "/dashboard/icons/voucher.png",
    color: "#FF7A00",
    glow: "bg-orange-400/25",
  },
  {
    key: "printPlayBaru",
    title: "Print",
    desktopTitle: "Print & Play",
    suffix: "",
    desc: "Game Baru di minggu ini",
    icon: "/dashboard/icons/gamepad.png",
    color: "#009EFF",
    glow: "bg-blue-400/25",
  },
];

export default function StatCards({ user }) {
  return (
    <section
      className="
        grid grid-cols-3 gap-2
        sm:grid-cols-3 sm:gap-3
        lg:gap-4
      "
    >
      {stats.map((item) => {
        const value = user?.[item.key] ?? 0;
        const isPrintPlay = item.key === "printPlayBaru";

        return (
          <div
            key={item.key}
            className="
              relative overflow-hidden rounded-[16px]
              border border-[#EEF2F6] bg-white
              p-3 shadow-sm
              sm:rounded-[18px] sm:p-5
            "
          >
            {/* GLOW CARD */}
            <div
              className={`
                absolute -top-8 -right-8 h-20 w-20 rounded-full blur-3xl
                sm:-top-10 sm:-right-10 sm:h-28 sm:w-28
                ${item.glow}
              `}
            />

            {/* ICON GLOW MOBILE */}
            <div
              className={`
                absolute -right-2 -top-2 h-12 w-12 rounded-full blur-2xl
                sm:hidden
                ${item.glow}
              `}
            />

            {/* ICON MOBILE */}
            <div
              className="
                absolute right-2 top-2 z-10
                flex h-8 w-8 items-center justify-center rounded-full
                sm:hidden
              "
              style={{
                backgroundColor: `${item.color}18`,
                boxShadow: `0 8px 18px ${item.color}26`,
              }}
            >
              <img
                src={item.icon}
                alt={item.desktopTitle}
                className="h-4 w-4"
              />
            </div>

            <div
              className="
                relative flex flex-col gap-2
                sm:flex-row sm:items-start sm:justify-between sm:gap-3
              "
            >
              <div className="min-w-0 sm:pr-0">
                {/* TITLE */}
                <p
                  className="
                    truncate pr-7 text-[10px] font-black text-[#173B75]
                    sm:pr-0 sm:text-[14px]
                  "
                >
                  <span className="sm:hidden">{item.title}</span>
                  <span className="hidden sm:inline">{item.desktopTitle}</span>
                </p>

                {/* VALUE */}
                <div
                  className="
                    mt-2 flex items-end gap-1
                    sm:mt-3 sm:gap-2
                  "
                >
                  <h3
                    className="
                      text-[28px] font-black leading-none
                      sm:text-[38px]
                    "
                    style={{ color: item.color }}
                  >
                    {Number(value).toLocaleString("id-ID")}
                  </h3>

                  <span
                    className="
                      hidden text-[12px] font-bold text-[#7B8AA5]
                      sm:inline
                    "
                  >
                    {item.suffix}
                  </span>
                </div>

                {/* DESC */}
                <p
                  className={`
                    mt-1 font-bold text-[#7B8AA5]
                    sm:mt-2 sm:whitespace-nowrap sm:text-[12px] sm:leading-normal sm:tracking-normal
                    ${
                      isPrintPlay
                        ? "text-[8.6px] leading-[10px] tracking-[-0.3px]"
                        : "whitespace-nowrap text-[8.6px] leading-none tracking-[-0.55px]"
                    }
                  `}
                >
                  {isPrintPlay ? (
                    <>
                      <span className="sm:hidden">
                        Game Baru
                        <br />
                        di minggu ini
                      </span>
                      <span className="hidden sm:inline">{item.desc}</span>
                    </>
                  ) : (
                    item.desc || item.suffix
                  )}
                </p>
              </div>

              {/* ICON DESKTOP / TABLET */}
              <div
                className="
                  hidden h-12 w-12 shrink-0 items-center justify-center rounded-full
                  sm:flex
                "
                style={{
                  backgroundColor: `${item.color}18`,
                  boxShadow: `0 8px 18px ${item.color}26`,
                }}
              >
                <img
                  src={item.icon}
                  alt={item.desktopTitle}
                  className="h-6 w-6"
                />
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}