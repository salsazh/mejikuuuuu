"use client";

import { formatNumber } from "@/lib/admin/adminData";

export default function MembershipDistribution({ items }) {
  const total = items.reduce((sum, item) => sum + item.count, 0);

  return (
    <section className="rounded-[24px] border border-[#E5EAF1] bg-white p-6 shadow-sm sm:p-7">
      <div className="mb-7 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[21px] font-black leading-none text-[#171C26]">
            Distribusi Membership
          </h3>

          <p className="mt-2 text-[14px] font-semibold text-[#7B8AA5]">
            Total {formatNumber(total)} member terdaftar
          </p>
        </div>

        <button className="text-[14px] font-black text-[#0EA5F5]">
          Lihat Semua
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="space-y-4">
          {items.map((item) => {
            const percent = total ? (item.count / total) * 100 : 0;

            return (
              <div key={item.id}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <p className="text-[17px] font-semibold text-[#243248]">
                    {item.name}
                  </p>

                  <p className="shrink-0 text-[14px] font-semibold text-[#64748B]">
                    <span className="text-[16px] font-black text-[#171C26]">
                      {formatNumber(item.count)}
                    </span>{" "}
                    member
                  </p>
                </div>

                <div className="h-[9px] overflow-hidden rounded-full bg-[#F0F4F8]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(8, percent)}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col items-center justify-center">
          <DonutChart items={items} total={total} />

          <div className="mt-6 grid grid-cols-1 gap-2 text-[13px] font-semibold text-[#64748B]">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DonutChart({ items, total }) {
  let current = 0;

  const gradient = items
    .map((item) => {
      const start = current;
      const end = current + (item.count / total) * 100;

      current = end;

      return `${item.color} ${start}% ${end}%`;
    })
    .join(", ");

  return (
    <div
      className="relative h-[180px] w-[180px] rounded-full sm:h-[210px] sm:w-[210px]"
      style={{
        background: `conic-gradient(${gradient})`,
      }}
    >
      <div className="absolute inset-[43px] rounded-full bg-white sm:inset-[52px]" />
    </div>
  );
}