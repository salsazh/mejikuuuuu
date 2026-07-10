"use client";

import { useState } from "react";
import { useProfile } from "@/app/hook/useProfile";

import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardTopbar from "@/components/layout/DashboardTopbar";

import KeanggotaanCardDigital from "@/components/dashboard/keanggotaan/CardDigital";
import KeanggotaanStats from "@/components/dashboard/keanggotaan/Stats";
import KeanggotaanProgress from "@/components/dashboard/keanggotaan/Progress";
import KeanggotaanClaimCode from "@/components/dashboard/keanggotaan/ClaimCode";
import KeanggotaanBenefit from "@/components/dashboard/keanggotaan/Benefit";
import KeanggotaanRiwayat from "@/components/dashboard/keanggotaan/Riwayat";

export default function KeanggotaanPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const profileResult = useProfile();

  const user =
    profileResult?.profile ||
    profileResult?.user ||
    profileResult?.data ||
    {};

  return (
    <div className="min-h-screen bg-[#FFFCF7]">
      <DashboardSidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        user={user}
      />

      <DashboardTopbar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        user={user}
      />

      <main
        className="
          min-h-screen
          pt-[58px] sm:pt-[62px]
          lg:pl-[270px] lg:pt-[64px]
        "
      >
        <div
          className="
            mx-auto w-full max-w-[1180px]
            px-3 pb-10 pt-0
            sm:px-6 sm:pt-1
            lg:px-8 lg:pt-1
          "
        >
          {/* PAGE HEADER */}
          <div className="mb-3 sm:mb-5">
            <div className="flex items-center gap-2 sm:gap-3">
              <img
                src="/dashboard/keanggotaan/icons/crown.png"
                alt="Keanggotaan"
                className="h-7 w-7 object-contain sm:h-10 sm:w-10"
              />

              <h1
                className="
                  text-[21px] font-black leading-tight text-[#111827]
                  sm:text-[34px]
                "
              >
                Keanggotaan Saya
              </h1>
            </div>

            <p
              className="
                mt-1 text-[12px] font-semibold text-[#9CA3AF]
                sm:mt-1.5 sm:text-[17px]
              "
            >
              Kelola level keanggotaan dan pantau perkembangan bintangmu!
            </p>
          </div>

          <div className="space-y-4 sm:space-y-6">
            <KeanggotaanCardDigital user={user} />

            <KeanggotaanStats user={user} />

            <KeanggotaanProgress user={user} />

            <KeanggotaanClaimCode user={user} />

            <KeanggotaanBenefit user={user} />

            <KeanggotaanRiwayat user={user} />
          </div>
        </div>
      </main>
    </div>
  );
}