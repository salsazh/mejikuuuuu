"use client";

import { clearAdminSession } from "@/lib/admin/adminAccess";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  Box,
  ChevronRight,
  Crown,
  Gift,
  LayoutDashboard,
  LogOut,
  RotateCcw,
  Settings,
  Star,
  Store,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

const menus = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/admin/beranda",
  },
  {
    label: "Member",
    icon: Users,
    href: "/admin/member",
  },
  {
    label: "Level Membership",
    icon: Crown,
    href: "/admin/level-membership",
  },
  {
    label: "Reward",
    icon: Gift,
    href: "/admin/reward",
  },
  {
    label: "Riwayat Redeem",
    icon: RotateCcw,
    href: "/admin/riwayat-redeem",
  },
  {
    label: "Transaksi Bintang",
    icon: Star,
    href: "/admin/transaksi-bintang",
  },
  {
    label: "Klaim Offline",
    icon: Store,
    href: "/admin/klaim-offline",
  },
  {
    label: "Produk",
    icon: Box,
    href: "/admin/produk",
  },
  {
    label: "Laporan",
    icon: BarChart3,
    href: "/admin/laporan",
  },
  {
    label: "Pengaturan",
    icon: Settings,
    href: "/admin/pengaturan",
  },
];

export default function AdminSidebar({ open, setOpen }) {
  const router = useRouter();
  const pathname = usePathname();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleMenuClick = (href) => {
    setOpen(false);
    router.push(href);
  };

  const handleLogout = () => {
    clearAdminSession();
    setShowLogoutModal(false);
    setOpen(false);
    router.push("/");
    router.refresh();
  };

  return (
    <>
      {open ? (
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[900] bg-black/40 lg:hidden"
          aria-label="Tutup sidebar"
        />
      ) : null}

      <aside
        className={`fixed left-0 top-0 z-[1000] flex h-[100dvh] w-[270px] flex-col border-r border-[#EEF2F6] bg-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full min-h-0 flex-col px-5 py-6">
          <div className="mb-10 flex shrink-0 items-center justify-between lg:justify-center">
            <button
              type="button"
              onClick={() => router.push("/admin/beranda")}
              className="flex justify-center"
            >
              <img
                src="/favicon.png"
                alt="Mejiku"
                className="h-auto w-[116px] object-contain"
              />
            </button>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EEF2F6] text-[#64748B] lg:hidden"
              aria-label="Tutup sidebar"
            >
              <X size={18} />
            </button>
          </div>

          <div className="sidebar-scroll flex min-h-0 flex-1 flex-col overflow-y-auto pr-1">
            <nav className="space-y-3">
              {menus.map((item) => {
                const Icon = item.icon;

                const active =
                  pathname === item.href ||
                  (item.href !== "/admin/beranda" &&
                    pathname.startsWith(item.href));

                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleMenuClick(item.href)}
                    className={`flex w-full items-center justify-between rounded-[18px] px-4 py-3.5 text-left text-[18px] font-bold transition-all ${
                      active
                        ? "bg-[#BFE7FF] text-[#5F7391]"
                        : "text-[#5F7391] hover:bg-[#F4F8FB] hover:text-[#173B75]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-4">
                      <Icon
                        size={22}
                        strokeWidth={2}
                        className="shrink-0"
                      />
                      <span className="truncate">{item.label}</span>
                    </span>

                    {active ? (
                      <ChevronRight
                        size={19}
                        strokeWidth={2.4}
                        className="shrink-0"
                      />
                    ) : null}
                  </button>
                );
              })}
            </nav>

            <div className="mt-auto pt-7">
              <button
                type="button"
                onClick={() => setShowLogoutModal(true)}
                className="flex w-full items-center gap-4 rounded-[18px] bg-[#FEF2F2] px-4 py-3.5 text-left text-[15px] font-black text-[#EF4444] transition hover:bg-[#FEE2E2]"
              >
                <LogOut size={20} />
                <span>Keluar</span>
              </button>
            </div>
          </div>
        </div>
      </aside>

      {showLogoutModal ? (
        <div className="fixed inset-0 z-[1300] flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-[360px] rounded-[24px] bg-white p-6 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-[24px]">
              <LogOut size={26} className="text-[#EF4444]" />
            </div>

            <h3 className="text-[18px] font-black text-[#173B75]">
              Keluar dari Admin?
            </h3>

            <p className="mt-2 text-[13px] font-semibold leading-relaxed text-[#64748B]">
              Sesi admin akan diakhiri.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 rounded-full border border-[#E5E7EB] py-3 text-[13px] font-black text-[#64748B]"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="flex-1 rounded-full bg-[#EF4444] py-3 text-[13px] font-black text-white"
              >
                Keluar
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <style jsx>{`
        .sidebar-scroll::-webkit-scrollbar {
          display: none;
        }

        .sidebar-scroll {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}