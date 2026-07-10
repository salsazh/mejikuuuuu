"use client";

import { Eye } from "lucide-react";
import { formatNumber } from "@/lib/admin/adminData";

export default function StarTransactionTable({ items }) {
  return (
    <section className="rounded-[24px] border border-[#E5EAF1] bg-white shadow-sm">
      <div className="flex items-start justify-between gap-4 px-6 py-6 sm:px-8">
        <div>
          <h3 className="text-[23px] font-black leading-none text-[#171C26]">
            Riwayat Transaksi Bintang
          </h3>

          <p className="mt-3 text-[16px] font-semibold leading-none text-[#7B8AA5]">
            Transaksi terbaru
          </p>
        </div>

        <button className="inline-flex items-center gap-2 text-[15px] font-black text-[#0EA5F5]">
          <Eye size={18} />
          Lihat Semua
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[880px] border-collapse">
          <thead>
            <tr className="bg-[#F6F9FC] text-left text-[13px] font-black uppercase tracking-[0.08em] text-[#94A3B8]">
              <th className="px-6 py-5 sm:px-8">Nama Member</th>
              <th className="px-6 py-5">Sumber</th>
              <th className="px-6 py-5">Jumlah Bintang</th>
              <th className="px-6 py-5">Bonus</th>
              <th className="px-6 py-5">Tanggal</th>
              <th className="px-6 py-5">Status</th>
            </tr>
          </thead>

          <tbody>
            {items.slice(0, 6).map((item) => (
              <tr
                key={item.id}
                className="border-b border-[#EEF2F6] text-[18px] font-semibold text-[#64748B] last:border-b-0"
              >
                <td className="px-6 py-6 font-bold text-[#171C26] sm:px-8">
                  {item.memberName}
                </td>

                <td className="px-6 py-6">{item.source}</td>

                <td
                  className={`px-6 py-6 font-black ${
                    item.stars >= 0 ? "text-[#00A84F]" : "text-[#EF4444]"
                  }`}
                >
                  {item.stars >= 0 ? "+" : ""}
                  {formatNumber(item.stars)}
                </td>

                <td className="px-6 py-6 font-black text-[#FFB800]">
                  {item.bonus ? `+${formatNumber(item.bonus)}` : "—"}
                </td>

                <td className="px-6 py-6">{item.date}</td>

                <td className="px-6 py-6">
                  <span
                    className={`inline-flex rounded-full px-4 py-2 text-[14px] font-black ${
                      item.status === "Berhasil"
                        ? "bg-[#EAFBF1] text-[#16A34A]"
                        : "bg-[#F2F6FA] text-[#64748B]"
                    }`}
                  >
                    {item.status === "Berhasil" ? "✓ " : ""}
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}