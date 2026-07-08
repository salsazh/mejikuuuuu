"use client";

const completedMissions = [
  {
    title: "Bintang Kecil",
    completed: true,
    icon: "/dashboard/icons/bintang.png",
  },
  {
    title: "Penjelajah",
    completed: true,
    icon: "/dashboard/icons/penjelajah.png",
  },
  {
    title: "Pahlawan Cilik",
    completed: false,
    icon: "/dashboard/icons/level-star.png",
  },
  {
    title: "Pahlawan Utama",
    completed: false,
    icon: "/dashboard/icons/level-star.png",
  },
];

export default function MembershipLevelCard({ user }) {
  const currentPoint = user?.poin ?? 0;
  const targetPoint = 2000;
  const progress = Math.min((currentPoint / targetPoint) * 100, 100);
  const remainingPoint = Math.max(targetPoint - currentPoint, 0);

  const unlockedMissions = completedMissions.filter((item) => item.completed);

  // 🔥 FIX: avatar fallback biar tidak blank
  const avatar =
    user?.avatar_url && user.avatar_url.trim() !== ""
      ? user.avatar_url
      : "/dashboard/hero/pahlawan.png";

  return (
    <section className="rounded-[24px] border border-[#EEF2F6] bg-white p-6 shadow-sm sm:p-7">
      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-[20px] font-black text-[#173B75]">
          Level Keanggotaan
        </h3>

        <button className="text-[13px] font-black text-[#FF7900]">
          Detail
        </button>
      </div>

      {/* PROFILE WRAPPER */}
      <div>
        {/* PROFILE */}
        <div className="flex flex-row items-center gap-4">
          {/* AVATAR */}
          <img
            src={avatar}
            alt="avatar"
            className="
              h-16 w-16 shrink-0
              rounded-full border-2 border-[#FFD7B8]
              object-cover
              sm:h-18 sm:w-18
            "
            onError={(e) => {
              e.currentTarget.src = "/dashboard/hero/pahlawan.png";
            }}
          />

          {/* INFO */}
          <div className="min-w-0 flex-1">
            <h4 className="text-[18px] font-black leading-tight text-[#173B75] sm:text-[19px]">
              {user?.role || "Pahlawan Cilik"}
            </h4>

            <p className="mt-1 text-[13px] font-bold text-[#7B8AA5] sm:text-[14px]">
              {currentPoint.toLocaleString("id-ID")}/
              {targetPoint.toLocaleString("id-ID")} Bintang
            </p>
          </div>
        </div>

        {/* PROGRESS DI BAWAH PROFILE */}
        <div className="mt-5">
          <div className="mb-2 flex justify-between gap-3 text-[11px] font-bold text-[#7B8AA5] sm:text-[12px]">
            <span>Proses ke Legenda Cilik</span>
            <span className="shrink-0">{Math.round(progress)}%</span>
          </div>

          <div className="h-2 rounded-full bg-[#EEF2F6]">
            <div
              className="h-2 rounded-full bg-[#0EA5F5]"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* SISA BINTANG */}
          <p className="mt-3 text-[12px] font-black text-[#7B8AA5] sm:text-[13px]">
            {remainingPoint > 0 ? (
              <>
                Butuh{" "}
                <span className="text-[#FF7900]">
                  {remainingPoint.toLocaleString("id-ID")} Bintang
                </span>{" "}
                lagi untuk naik level
              </>
            ) : (
              "Selamat! Kamu sudah bisa naik level"
            )}
          </p>
        </div>
      </div>

      {/* MISSIONS */}
      <div className="mt-6">
        <p className="mb-3 text-[14px] font-black text-[#173B75]">
          Misi yang sudah selesai
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {unlockedMissions.map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8FFF7]">
                <img src={item.icon} alt={item.title} className="h-5 w-5" />
              </span>

              <div>
                <p className="text-[13px] font-black text-[#173B75]">
                  {item.title}
                </p>
                <p className="text-[11px] font-bold text-[#42CFA1]">
                  Misi selesai
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}