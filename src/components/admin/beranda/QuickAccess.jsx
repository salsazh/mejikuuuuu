"use client";

import {
  BarChart3,
  Box,
  Gift,
  Plus,
  Settings,
  Star,
  Upload,
  UserPlus,
} from "lucide-react";

const actions = [
  {
    id: "products",
    label: "Tambah Produk",
    icon: Plus,
    color: "blue",
  },
  {
    id: "rewards",
    label: "Tambah Reward",
    icon: Gift,
    color: "orange",
  },
  {
    id: "stars",
    label: "Tambah Bintang Member",
    icon: Star,
    color: "yellow",
  },
  {
    id: "offline",
    label: "Generate Klaim Offline",
    icon: Box,
    color: "green",
  },
  {
    id: "members",
    label: "Tambah Member",
    icon: UserPlus,
    color: "purple",
  },
  {
    id: "report",
    label: "Lihat Laporan",
    icon: BarChart3,
    color: "blue",
  },
  {
    id: "upload",
    label: "Upload Print & Play",
    icon: Upload,
    color: "pink",
  },
  {
    id: "reset",
    label: "Pengaturan",
    icon: Settings,
    color: "gray",
  },
];

export default function QuickAccess({ loadingAction, onAction }) {
  return (
    <section className="rounded-[24px] border border-[#E5EAF1] bg-white p-6 shadow-sm sm:p-7">
      <h3 className="mb-7 text-[21px] font-black leading-none text-[#171C26]">
        Aksi Cepat
      </h3>

      <div className="grid grid-cols-2 gap-4">
        {actions.map((item) => (
          <QuickButton
            key={item.id}
            item={item}
            loading={loadingAction === item.id}
            onAction={onAction}
          />
        ))}
      </div>
    </section>
  );
}

function QuickButton({ item, loading, onAction }) {
  const Icon = item.icon;

  const colorMap = {
    blue: "border-[#B8DEFF] bg-[#EFF8FF] text-[#243248]",
    orange: "border-[#FFD8B6] bg-[#FFF7EF] text-[#243248]",
    yellow: "border-[#FFE79A] bg-[#FFFBEA] text-[#243248]",
    green: "border-[#BDEFD1] bg-[#F0FDF4] text-[#243248]",
    purple: "border-[#E6D5FF] bg-[#FAF5FF] text-[#243248]",
    pink: "border-[#FFD1E4] bg-[#FFF1F6] text-[#243248]",
    gray: "border-[#E5EAF1] bg-[#F8FAFC] text-[#243248]",
  };

  const iconColorMap = {
    blue: "text-[#0EA5F5]",
    orange: "text-[#FF6B00]",
    yellow: "text-[#FFB800]",
    green: "text-[#22C55E]",
    purple: "text-[#A855F7]",
    pink: "text-[#EC4899]",
    gray: "text-[#64748B]",
  };

  const handleClick = () => {
    if (item.id === "report") {
      window.location.href = "/admin/laporan";
      return;
    }

    if (item.id === "upload") {
      window.location.href = "/admin/produk";
      return;
    }

    onAction(item.id);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className={`flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-[20px] border px-4 text-center transition active:scale-[0.98] disabled:opacity-60 ${
        colorMap[item.color]
      }`}
    >
      <Icon
        size={28}
        strokeWidth={2.5}
        className={iconColorMap[item.color]}
      />

      <span className="text-[14px] font-black leading-5">
        {loading ? "Memproses..." : item.label}
      </span>
    </button>
  );
}