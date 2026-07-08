"use client";

export default function KeanggotaanProgress({ user }) {
  const currentPoint = user?.poin ?? 0;
  const targetPoint = 2000;
  const progress = Math.min((currentPoint / targetPoint) * 100, 100);
  const remainingPoint = Math.max(targetPoint - currentPoint, 0);

  const avatar =
    user?.avatar_url && user.avatar_url.trim() !== ""
      ? user.avatar_url
      : "/dashboard/profile/avatar.png";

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
        Progres Level
      </h3>

      {/* PROFILE */}
      <div className="flex flex-row items-center gap-4">
        <img
          src={avatar}
          alt="avatar"
          className="
            h-14 w-14 shrink-0 rounded-full
            border-2 border-[#FFD7B8] object-cover
            sm:h-16 sm:w-16
          "
          onError={(e) => {
            e.currentTarget.src = "/dashboard/hero/pahlawan.png";
          }}
        />

        <div className="min-w-0 flex-1">
          <h4
            className="
              text-[18px] font-black leading-tight text-black
              sm:text-[22px]
            "
          >
            {user?.role || "Pahlawan Cilik"}
          </h4>

          <p className="mt-1 text-[12px] font-bold text-[#7B8AA5] sm:text-[14px]">
            {currentPoint.toLocaleString("id-ID")}/
            {targetPoint.toLocaleString("id-ID")} Bintang
          </p>
        </div>
      </div>

      {/* PROGRESS */}
      <div className="mt-7">
        <div className="mb-2 flex justify-between gap-3 text-[11px] font-bold text-[#7B8AA5] sm:text-[13px]">
          <span>Proses ke Legenda Cilik</span>
          <span className="shrink-0 text-[#0EA5F5]">
            {Math.round(progress)}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-[#EEF2F6]">
          <div
            className="h-3 rounded-full bg-[#0EA5F5]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-3 text-[12px] font-black text-[#7B8AA5] sm:text-[13px]">
          {remainingPoint > 0 ? (
            <>
              Butuh{" "}
              <span className="text-[#FF7900]">
                {remainingPoint.toLocaleString("id-ID")} bintang
              </span>{" "}
              lagi untuk naik level
            </>
          ) : (
            "Selamat! Kamu sudah bisa naik level"
          )}
        </p>
      </div>
    </section>
  );
}