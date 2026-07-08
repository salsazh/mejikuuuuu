"use client";

const stats = [
  {
    key: "poin",
    title: "Bintang Aktif",
    mobileTitle: "Bintang",
    valueType: "current",
    desc: "Bisa Ditukar!",
    suffix: "Bintang",
    icon: "/dashboard/icons/star.png",
    color: "#FBBF24",
    glow: "bg-yellow-300/30",
  },
  {
    key: "bintangTerbanyak",
    title: "Bintang Terbanyak",
    mobileTitle: "Terbanyak",
    valueType: "highest",
    desc: "Total diraih",
    suffix: "",
    icon: "/dashboard/keanggotaan/icons/trophy.png",
    color: "#FF7900",
    glow: "bg-orange-400/25",
  },
  {
    key: "menujuLevel",
    title: "Menuju Level Berikutnya",
    mobileTitle: "Level",
    valueType: "remaining",
    desc: "Diperlukan",
    suffix: "",
    icon: "/dashboard/keanggotaan/icons/target.png",
    color: "#009EFF",
    glow: "bg-blue-400/25",
  },
];

export default function KeanggotaanStats({ user }) {
  const currentPoint = user?.poin ?? 0;
  const highestPoint = user?.bintang_terbanyak ?? currentPoint;
  const targetPoint = 2000;
  const remainingPoint = Math.max(targetPoint - currentPoint, 0);

  const getValue = (item) => {
    if (item.valueType === "highest") return highestPoint;
    if (item.valueType === "remaining") return remainingPoint;
    return currentPoint;
  };

  return (
    <section
      className="
        grid grid-cols-3
        gap-[6px]
        sm:gap-4
        lg:gap-6
      "
    >
      {stats.map((item) => {
        const value = getValue(item);

        return (
          <div
            key={item.title}
            className="
              relative min-w-0 overflow-hidden
              rounded-[16px] border border-[#EEF2F6]
              bg-white px-2.5 py-3 shadow-sm

              sm:rounded-[22px] sm:p-5
              lg:p-6
            "
          >
            {/* GLOW BESAR */}
            <div
              className={`
                pointer-events-none absolute
                -right-6 -top-6
                h-16 w-16 rounded-full blur-3xl
                sm:-right-8 sm:-top-8 sm:h-24 sm:w-24
                ${item.glow}
              `}
            />

            {/* GLOW BULATAN ICON */}
            <div
              className="
                pointer-events-none absolute
                right-1.5 top-1.5
                h-[clamp(28px,8vw,38px)]
                w-[clamp(28px,8vw,38px)]
                rounded-full blur-xl

                sm:right-3 sm:top-3 sm:h-12 sm:w-12 sm:blur-2xl
              "
              style={{
                backgroundColor: `${item.color}2E`,
              }}
            />

            {/* ICON BULAT */}
            <div
              className="
                absolute
                right-1.5 top-1.5 z-10
                flex
                h-[clamp(25px,7vw,32px)]
                w-[clamp(25px,7vw,32px)]
                items-center justify-center rounded-full

                sm:right-3 sm:top-3 sm:h-12 sm:w-12
              "
              style={{
                backgroundColor: `${item.color}18`,
                boxShadow: `0 8px 18px ${item.color}24`,
              }}
            >
              <img
                src={item.icon}
                alt={item.title}
                className="
                  h-[clamp(13px,3.8vw,17px)]
                  w-[clamp(13px,3.8vw,17px)]
                  object-contain

                  sm:h-6 sm:w-6
                "
              />
            </div>

            <div className="relative min-w-0">
              {/* TITLE */}
              <p
                className="
                  min-w-0 truncate pr-[32px]
                  text-[clamp(8.5px,2.5vw,10px)]
                  font-black leading-tight text-[#1F2937]

                  sm:pr-14 sm:text-[15px]
                "
              >
                <span className="sm:hidden">{item.mobileTitle}</span>
                <span className="hidden sm:inline">{item.title}</span>
              </p>

              {/* VALUE */}
              <div
                className="
                  mt-5 flex min-w-0 items-end gap-1
                  sm:mt-5 sm:gap-2
                "
              >
                <h3
                  className="
                    min-w-0 truncate
                    text-[clamp(20px,6vw,26px)]
                    font-black leading-none

                    sm:text-[34px]
                    lg:text-[42px]
                  "
                  style={{ color: item.color }}
                >
                  {Number(value).toLocaleString("id-ID")}
                </h3>

                {item.suffix && (
                  <span
                    className="
                      hidden pb-1 text-[13px] font-bold text-[#7B8AA5]
                      sm:inline
                    "
                  >
                    {item.suffix}
                  </span>
                )}
              </div>

              {/* DESC */}
              <p
                className="
                  mt-2 truncate
                  text-[clamp(7.5px,2.2vw,9px)]
                  font-bold leading-tight text-[#6B7280]

                  sm:mt-3 sm:text-[13px]
                  lg:text-[15px]
                "
              >
                {item.desc}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}