"use client";

import { useState } from "react";
import { useProfile } from "@/app/hook/useProfile";

import DashboardTopbar from "@/components/layout/DashboardTopbar";
import DashboardSidebar from "@/components/layout/DashboardSidebar";

import DashboardHero from "@/components/dashboard/beranda/DashboardHero";
import StatCards from "@/components/dashboard/beranda/StatCards";
import MembershipLevelCard from "@/components/dashboard/beranda/MembershipLevelCard";
import QuickAccess from "@/components/dashboard/beranda/QuickAccess";
import ProductRecommendation from "@/components/dashboard/beranda/ProductRecommendation";

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, loading } = useProfile();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFDF8]">
        <p className="text-[16px] font-bold text-[#173B75]">Loading...</p>
      </div>
    );
  }

  const safeUser = {
    id: user?.id || "demo-user",
    nama: user?.nama || "Bunda Sari",
    avatar_url: user?.avatar_url || "/dashboard/profile/avatar.png",
    role: user?.role || "Pahlawan Cilik",
    poin: user?.poin ?? 0,
    voucherAktif: user?.voucherAktif ?? 0,
    printPlayBaru: user?.printPlayBaru ?? 0,
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8]">

      {/* SIDEBAR */}
      <DashboardSidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        user={safeUser}
      />

      {/* TOPBAR */}
      <DashboardTopbar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        user={safeUser}
      />

      {/* MAIN */}
      <main
        className="
          min-h-screen
          pt-[52px] sm:pt-[60px] lg:pt-[70px]
          px-3 sm:px-4 lg:px-6
          lg:ml-[270px]
        "
      >
        <div className="w-full space-y-4 sm:space-y-5 lg:space-y-6">

          {/* BERANDA COMPONENTS */}
          <DashboardHero user={safeUser} />

          <StatCards user={safeUser} />

          <div className="grid grid-cols-1 gap-4 lg:gap-5 xl:grid-cols-[1fr_1fr]">
            <MembershipLevelCard user={safeUser} />
            <QuickAccess />
          </div>

          <ProductRecommendation />

        </div>
      </main>
    </div>
  );
}