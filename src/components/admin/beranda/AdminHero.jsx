"use client";

import { ArrowRight, TrendingUp } from "lucide-react";
import { formatNumber } from "@/lib/admin/adminData";

export default function AdminHero({ overview }) {
  return (
    <section className="rounded-[24px] bg-[#1E9BF0] px-5 py-6 text-white shadow-sm sm:px-8 sm:py-8 lg:px-9">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-[17px] font-semibold leading-none text-white/85">
            Selamat Datang 👋
          </p>

          <h2 className="mt-4 text-[34px] font-black leading-none tracking-[-0.8px] sm:text-[44px]">
            Admin Mejiku
          </h2>

          <p className="mt-5 max-w-[620px] text-[16px] font-semibold leading-7 text-white/85">
            Kelola seluruh data member, reward, produk, dan transaksi dari satu
            dashboard yang mudah dan powerful.
          </p>

          <button className="mt-7 inline-flex h-[48px] items-center gap-2 rounded-full bg-white px-7 text-[15px] font-black text-[#0EA5F5] shadow-sm transition active:scale-[0.98]">
            Lihat Laporan
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <MiniStat
            value={formatNumber(overview.totalMembers)}
            label="Total Member"
            note={`+${overview.totalMemberGrowth} bln ini`}
          />

          <MiniStat
            value={formatNumber(overview.activeMembers)}
            label="Membership Aktif"
            note={`${overview.activeRate}% aktif`}
          />
        </div>
      </div>
    </section>
  );
}

function MiniStat({ value, label, note }) {
  return (
    <div className="min-w-[150px] rounded-[18px] border border-white/20 bg-white/15 px-5 py-5 text-center backdrop-blur sm:min-w-[172px]">
      <p className="text-[34px] font-black leading-none tracking-[-1px]">
        {value}
      </p>

      <p className="mt-3 text-[14px] font-bold leading-none text-white/90">
        {label}
      </p>

      <p className="mt-3 flex items-center justify-center gap-1 text-[13px] font-bold leading-none text-[#BDF7D4]">
        <TrendingUp size={14} />
        {note}
      </p>
    </div>
  );
}