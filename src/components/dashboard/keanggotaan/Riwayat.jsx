"use client";

const defaultRows = [
  {
    bulan: "Februari",
    diperoleh: 0,
    ditukar: 0,
    net: 0,
  },
  {
    bulan: "Maret",
    diperoleh: 0,
    ditukar: 0,
    net: 0,
  },
  {
    bulan: "April",
    diperoleh: 0,
    ditukar: 0,
    net: 0,
  },
];

export default function KeanggotaanRiwayat({ user }) {
  const rows =
    Array.isArray(user?.riwayat_bintang) && user.riwayat_bintang.length > 0
      ? user.riwayat_bintang
      : defaultRows;

  const formatSigned = (value) => {
    const number = Number(value) || 0;

    if (number > 0) return `+${number.toLocaleString("id-ID")}`;
    if (number < 0) return number.toLocaleString("id-ID");

    return "0";
  };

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
          sm:mb-6 sm:text-[28px]
        "
      >
        Riwayat Bintang
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse">
          <thead>
            <tr className="border-b border-[#E5E7EB]">
              <th className="py-4 text-left text-[13px] font-black text-[#9CA3AF]">
                Bulan
              </th>

              <th className="py-4 text-center text-[13px] font-black text-[#9CA3AF]">
                Diperoleh
              </th>

              <th className="py-4 text-center text-[13px] font-black text-[#9CA3AF]">
                Ditukar
              </th>

              <th className="py-4 text-center text-[13px] font-black text-[#9CA3AF]">
                Net
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((item, index) => {
              const diperoleh = Number(item.diperoleh) || 0;
              const ditukar = Number(item.ditukar) || 0;

              const net =
                typeof item.net !== "undefined"
                  ? Number(item.net) || 0
                  : diperoleh + ditukar;

              return (
                <tr
                  key={`${item.bulan}-${index}`}
                  className="border-b border-[#F1F5F9] last:border-b-0"
                >
                  <td className="py-4 text-left text-[14px] font-black text-[#1F2937]">
                    {item.bulan}
                  </td>

                  <td className="py-4 text-center text-[14px] font-black text-[#10B981]">
                    {formatSigned(diperoleh)}
                  </td>

                  <td className="py-4 text-center text-[14px] font-black text-[#EF4444]">
                    {formatSigned(ditukar)}
                  </td>

                  <td className="py-4 text-center text-[14px] font-black text-[#111827]">
                    {formatSigned(net)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}