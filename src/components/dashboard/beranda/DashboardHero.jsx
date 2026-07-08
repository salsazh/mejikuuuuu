"use client";

export default function DashboardHero({ user }) {
  return (
    <section
      className="
        rounded-[22px] bg-[#0EA5F5] px-4 py-5 text-white shadow-sm
        sm:rounded-[24px] sm:px-7 sm:py-6
        lg:px-8
      "
    >
      <div
        className="
          flex items-start justify-between gap-3
          md:flex-row md:items-center md:justify-between
        "
      >
        {/* LEFT */}
        <div className="min-w-0 flex-1">
          <p
            className="
              text-[13px] font-black leading-none opacity-95
              sm:text-[18px]
            "
          >
            Selamat Datang 👋
          </p>

          <h2
            className="
              mt-2 line-clamp-2 text-[23px] font-black leading-none
              sm:text-[42px]
            "
          >
            {user?.nama || "Bunda Sari"}!
          </h2>

          {/* BADGE GROUP */}
          <div
            className="
              mt-4 flex flex-wrap items-center gap-x-4 gap-y-2
              leading-none
              sm:mt-4 sm:gap-2
            "
          >
            {/* ROLE */}
            <span
              className="
                inline-flex h-[16px] items-center gap-1.5 rounded-full
                text-[10px] font-bold leading-none
                sm:h-auto sm:px-3 sm:py-1 sm:text-[13px]
              "
            >
              <img
                src="/dashboard/hero/cilik.png"
                alt="Role"
                className="block h-3 w-3 shrink-0 object-contain sm:h-4 sm:w-4"
              />
              <span className="leading-none">
                {user?.role || "Pahlawan Cilik"}
              </span>
            </span>

            {/* MEMBER STATUS */}
            <span
              className="
                inline-flex h-[16px] items-center gap-1.5 rounded-full
                text-[10px] font-bold leading-none
                sm:h-auto sm:px-3 sm:py-1 sm:text-[13px]
              "
            >
              <span className="block h-2 w-2 shrink-0 rounded-full bg-green-300 sm:h-2.5 sm:w-2.5" />
              <span className="leading-none">Member Aktif</span>
            </span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="shrink-0 pt-5 text-right sm:pt-0">
          <p
            className="
              text-[34px] font-black leading-none
              sm:text-[48px]
            "
          >
            {(user?.poin ?? 0).toLocaleString("id-ID")}
          </p>

          <p
            className="
              mt-2 flex items-center justify-end gap-1
              text-[10px] font-bold leading-none
              sm:text-[13px]
            "
          >
            <img
              src="/dashboard/icons/bintang.png"
              alt="Bintang"
              className="block h-3.5 w-3.5 shrink-0 object-contain sm:h-4 sm:w-4"
            />
            <span className="leading-none">Bintang aktif</span>
          </p>
        </div>
      </div>
    </section>
  );
}