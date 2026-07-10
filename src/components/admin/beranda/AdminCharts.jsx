"use client";

import { Box, RefreshCcw, TrendingUp } from "lucide-react";

export default function AdminCharts({ memberGrowth, redeemGrowth, products }) {
  return (
    <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
      <ChartCard
        title="Pertumbuhan Member"
        subtitle="Jan - Jun 2026"
        icon={<TrendingUp size={20} className="text-[#22C55E]" />}
      >
        <LineChart data={memberGrowth} />
      </ChartCard>

      <ChartCard
        title="Transaksi Redeem"
        subtitle="Jan - Jun 2026"
        icon={<RefreshCcw size={20} className="text-[#FF6B00]" />}
      >
        <BarChart data={redeemGrowth} />
      </ChartCard>

      <ChartCard
        title="Produk Terlaris"
        subtitle="Berdasarkan penjualan"
        icon={<Box size={20} className="text-[#FFC328]" />}
      >
        <ProductBars data={products} />
      </ChartCard>
    </section>
  );
}

function ChartCard({ title, subtitle, icon, children }) {
  return (
    <section className="rounded-[24px] border border-[#E5EAF1] bg-white p-6 shadow-sm sm:p-7">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[21px] font-black leading-none text-[#171C26]">
            {title}
          </h3>

          <p className="mt-2 text-[18px] font-semibold leading-none text-[#7B8AA5]">
            {subtitle}
          </p>
        </div>

        <span className="mt-1">{icon}</span>
      </div>

      {children}
    </section>
  );
}

function LineChart({ data }) {
  const max = Math.max(...data.map((item) => item.value));
  const min = 0;

  const points = data.map((item, index) => {
    const x = 35 + index * 47;
    const y = 135 - ((item.value - min) / (max - min)) * 112;

    return {
      x,
      y,
      ...item,
    };
  });

  const line = points.map((item) => `${item.x},${item.y}`).join(" ");

  return (
    <div className="h-[210px] w-full overflow-hidden">
      <svg viewBox="0 0 310 190" className="h-full w-full">
        <defs>
          <linearGradient id="memberGradient" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#1EA0FF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1EA0FF" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {[0, 1, 2, 3, 4].map((item) => (
          <line
            key={item}
            x1="35"
            x2="285"
            y1={25 + item * 30}
            y2={25 + item * 30}
            stroke="#EAF0F7"
            strokeDasharray="4 4"
          />
        ))}

        {[0, 1, 2, 3, 4, 5].map((item) => (
          <line
            key={item}
            x1={35 + item * 47}
            x2={35 + item * 47}
            y1="24"
            y2="138"
            stroke="#EAF0F7"
            strokeDasharray="4 4"
          />
        ))}

        <polygon
          points={`35,135 ${line} 285,135`}
          fill="url(#memberGradient)"
        />

        <polyline
          points={line}
          fill="none"
          stroke="#1EA0FF"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((item) => (
          <circle
            key={item.month}
            cx={item.x}
            cy={item.y}
            r="5"
            fill="#1EA0FF"
            stroke="white"
            strokeWidth="3"
          />
        ))}

        {data.map((item, index) => (
          <text
            key={item.month}
            x={35 + index * 47}
            y="172"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="#94A3B8"
          >
            {item.month}
          </text>
        ))}
      </svg>
    </div>
  );
}

function BarChart({ data }) {
  const max = Math.max(...data.map((item) => item.value));

  return (
    <div className="flex h-[210px] items-end justify-between gap-3 border-b border-l border-[#EAF0F7] px-4 pb-7 pt-5">
      {data.map((item) => (
        <div
          key={item.month}
          className="flex h-full flex-1 flex-col items-center justify-end gap-3"
        >
          <div
            className="w-full max-w-[38px] rounded-t-xl bg-[#FF6B00]"
            style={{
              height: `${Math.max(30, (item.value / max) * 140)}px`,
            }}
          />

          <span className="text-[13px] font-bold text-[#94A3B8]">
            {item.month}
          </span>
        </div>
      ))}
    </div>
  );
}

function ProductBars({ data }) {
  const sliced = data.slice(0, 5);
  const max = Math.max(...sliced.map((item) => item.sales));

  return (
    <div className="space-y-4 pt-3">
      {sliced.map((item) => (
        <div
          key={item.id}
          className="grid grid-cols-[108px_1fr] items-center gap-3"
        >
          <p className="text-right text-[13px] font-semibold leading-4 text-[#64748B]">
            {item.name}
          </p>

          <div className="h-[27px] overflow-hidden rounded-lg bg-[#F1F5F9]">
            <div
              className="h-full rounded-lg bg-[#FFC328]"
              style={{
                width: `${Math.max(14, (item.sales / max) * 100)}%`,
              }}
            />
          </div>
        </div>
      ))}

      <div className="ml-[121px] flex justify-between text-[13px] font-semibold text-[#94A3B8]">
        <span>0</span>
        <span>85</span>
        <span>170</span>
        <span>255</span>
        <span>340</span>
      </div>
    </div>
  );
}