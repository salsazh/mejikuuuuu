"use client";

export default function KeanggotaanCardDigital({ user }) {
  const currentPoint = user?.poin ?? 0;

  const defaultAvatar = "/dashboard/profile/avatar.png";

  const avatar =
    user?.avatar_url && user.avatar_url.trim() !== ""
      ? user.avatar_url
      : defaultAvatar;

  const nama =
    user?.nama ||
    user?.name ||
    user?.full_name ||
    "Bunda Sari Wahyuni";

  const role = user?.role || "Pahlawan Cilik";

  const kodeAnggota =
    user?.kode_anggota ||
    user?.member_code ||
    "MJK-2026-0101-01";

  const tanggalBergabung =
    user?.tanggal_bergabung ||
    user?.bergabung ||
    "Januari 2026";

  const tanggalPerpanjangan =
    user?.tanggal_perpanjangan ||
    user?.perpanjangan ||
    "1 Januari 2026";

  return (
    <section
      className="
        overflow-hidden rounded-[26px] bg-[#149CED] text-white shadow-sm
        px-4 py-4
        sm:rounded-[30px] sm:px-8 sm:py-8
      "
    >
      {/* TOP */}
      <div className="flex items-start justify-between gap-3">
        <img
          src="/favicon.png"
          alt="Mejiku"
          className="h-9 w-auto object-contain sm:h-14"
        />

        <div className="flex items-center gap-2 sm:gap-3">
          <img
            src={avatar}
            alt="avatar"
            className="
              h-10 w-10 rounded-full border-2 border-[#FFB067] object-cover
              sm:h-14 sm:w-14
            "
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = defaultAvatar;
            }}
          />

          <span className="text-[12px] font-black leading-none sm:text-[18px]">
            {role}
          </span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="mt-5 grid grid-cols-[1fr_auto] gap-x-4 gap-y-6 sm:mt-9 sm:gap-x-10 sm:gap-y-10">
        {/* LEFT TOP */}
        <div className="min-w-0">
          <p className="text-[10px] font-bold text-white/80 sm:text-[15px]">
            Nama Anggota
          </p>

          <h2
            className="
              mt-1 text-[18px] font-black leading-tight
              sm:text-[34px]
            "
          >
            {nama}
          </h2>

          <p className="mt-1 text-[10px] font-bold text-white/85 sm:text-[15px]">
            {kodeAnggota}
          </p>
        </div>

        {/* RIGHT TOP */}
        <div className="min-w-0 self-end text-right">
          <p className="text-[10px] font-bold text-white/80 sm:text-[15px]">
            Total Bintang
          </p>

          <h3 className="mt-1 text-[24px] font-black leading-none sm:text-[54px]">
            {currentPoint.toLocaleString("id-ID")}
          </h3>

          <p className="mt-1 flex items-center justify-end gap-1 text-[10px] font-black sm:text-[16px]">
            <img
              src="/dashboard/icons/bintang.png"
              alt="Bintang"
              className="h-3.5 w-3.5 object-contain sm:h-5 sm:w-5"
            />
            Bintang aktif
          </p>
        </div>

        {/* LEFT BOTTOM */}
        <div className="flex items-start gap-5 sm:gap-10">
          <div>
            <p className="text-[10px] font-bold text-white/80 sm:text-[15px]">
              Bergabung
            </p>
            <p className="text-[11px] font-black sm:text-[17px]">
              {tanggalBergabung}
            </p>
          </div>

          <div>
            <p className="text-[10px] font-bold text-white/80 sm:text-[15px]">
              Perpanjangan
            </p>
            <p className="text-[11px] font-black sm:text-[17px]">
              {tanggalPerpanjangan}
            </p>
          </div>
        </div>

        {/* RIGHT BOTTOM */}
        <div className="flex items-end justify-end">
          <button
            className="
              inline-flex items-center gap-2 rounded-full border-2 border-[#FFB067]
              bg-white px-4 py-2 text-[11px] font-black text-[#FF7900] shadow-sm
              transition active:scale-[0.98]
              sm:px-7 sm:py-3 sm:text-[15px]
            "
          >
            <img
              src="/dashboard/keanggotaan/icons/cetak.png"
              alt="Cetak"
              className="h-3.5 w-3.5 object-contain sm:h-4 sm:w-4"
            />
            Cetak
          </button>
        </div>
      </div>
    </section>
  );
}