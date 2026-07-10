"use client";

import { Box, Gift, Star, Users } from "lucide-react";
import { formatNumber } from "@/lib/admin/adminData";

export default function StatCards({ overview }) {
  const cards = [
    {
      icon: Users,
      value: formatNumber(overview.totalMembers),
      label: `+${overview.totalMemberGrowth} member bulan ini`,
      badge: `+${overview.totalMemberGrowth} bln ini`,
      color: "blue",
    },
    {
      icon: Star,
      value: formatNumber(overview.activeStars),
      label: "Bintang aktif seluruh member",
      badge: `+${formatNumber(overview.activeStarsGrowth)} bln ini`,
      color: "yellow",
    },
    {
      icon: Gift,
      value: formatNumber(overview.redeemedRewards),
      label: "Reward berhasil ditukar",
      badge: `+${overview.redeemedRewardsGrowth} bln ini`,
      color: "orange",
    },
    {
      icon: Box,
      value: formatNumber(overview.activeProducts),
      label: "Produk aktif",
      badge: `+${overview.activeProductsGrowth} bln ini`,
      color: "green",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((item) => (
        <StatCard key={item.label} item={item} />
      ))}
    </section>
  );
}

function StatCard({ item }) {
  const Icon = item.icon;

  const styleMap = {
    blue: {
      icon: "bg-[#E4F5FF] text-[#0EA5F5]",
      badge: "bg-[#E4F5FF] text-[#0EA5F5]",
    },
    yellow: {
      icon: "bg-[#FFF5D6] text-[#FFB800]",
      badge: "bg-[#FFF5D6] text-[#FFB800]",
    },
    orange: {
      icon: "bg-[#FFF0E5] text-[#FF6B00]",
      badge: "bg-[#FFF0E5] text-[#FF6B00]",
    },
    green: {
      icon: "bg-[#E8FAF0] text-[#22C55E]",
      badge: "bg-[#E8FAF0] text-[#22C55E]",
    },
  };

  return (
    <article className="rounded-[20px] border border-[#E5EAF1] bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between gap-4">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-full ${
            styleMap[item.color].icon
          }`}
        >
          <Icon size={24} strokeWidth={2.4} />
        </span>

        <span
          className={`rounded-full px-4 py-2 text-[13px] font-black leading-none ${
            styleMap[item.color].badge
          }`}
        >
          {item.badge}
        </span>
      </div>

      <p className="text-[30px] font-black leading-none tracking-[-0.8px] text-[#171C26]">
        {item.value}
      </p>

      <p className="mt-4 text-[16px] font-semibold leading-6 text-[#5F7391]">
        {item.label}
      </p>
    </article>
  );
}