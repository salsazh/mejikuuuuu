"use client";

import { usePathname } from "next/navigation";
import { Bell, ChevronRight, Menu, Search } from "lucide-react";

function getPageTitle(pathname) {
  if (pathname.includes("/admin/member")) return "Member";
  if (pathname.includes("/admin/level-membership")) return "Level Membership";
  if (pathname.includes("/admin/reward")) return "Reward";
  if (pathname.includes("/admin/riwayat-redeem")) return "Riwayat Redeem";
  if (pathname.includes("/admin/transaksi-bintang")) return "Transaksi Bintang";
  if (pathname.includes("/admin/klaim-offline")) return "Klaim Offline";
  if (pathname.includes("/admin/produk")) return "Produk";
  if (pathname.includes("/admin/laporan")) return "Laporan";
  if (pathname.includes("/admin/pengaturan")) return "Pengaturan";

  return "Dashboard";
}

export default function AdminTopbar({ open, setOpen, admin }) {
  const pathname = usePathname();
  const pageTitle = getPageTitle(pathname);

  return (
    <header className="fixed left-0 right-0 top-0 z-[850] border-b border-[#EEF2F6] bg-white/95 backdrop-blur lg:left-[270px]">
      <div className="flex h-[72px] items-center justify-between gap-4 px-4 sm:px-5 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#173B75] shadow-sm transition active:scale-[0.96] lg:hidden"
            aria-label={open ? "Tutup sidebar" : "Buka sidebar"}
          >
            <Menu size={20} />
          </button>

          <div className="min-w-0">
            <div className="hidden items-center gap-2 text-[13px] font-semibold text-[#9AA8BC] sm:flex">
              <span>Beranda</span>
              <ChevronRight size={14} />
              <span className="font-black text-[#0EA5F5]">{pageTitle}</span>
            </div>

            <h1 className="mt-0.5 truncate text-[20px] font-black text-[#171C26]">
              {pageTitle}
            </h1>
          </div>
        </div>

        <div className="ml-auto flex min-w-0 items-center justify-end gap-3">
          <div className="hidden h-[40px] w-[250px] items-center gap-2 rounded-full border border-[#E5EAF1] bg-[#F8FAFC] px-4 md:flex xl:w-[320px]">
            <Search size={17} className="shrink-0 text-[#9AA8BC]" />

            <input
              type="text"
              placeholder="Cari member, produk..."
              className="w-full bg-transparent text-[14px] font-semibold text-[#64748B] outline-none placeholder:text-[#94A3B8]"
            />
          </div>

          <button
            type="button"
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5EAF1] bg-white text-[#64748B] shadow-sm transition active:scale-[0.96]"
            aria-label="Notifikasi"
          >
            <Bell size={19} />

            <span className="absolute right-2.5 top-2 h-2 w-2 rounded-full bg-[#FF7900]" />
          </button>

          <div className="hidden h-10 w-px bg-[#EEF2F6] sm:block" />

          <div className="flex shrink-0 items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF6B00] text-[14px] font-black text-white">
              AD
            </div>

            <div className="hidden sm:block">
              <p className="text-[14px] font-black leading-none text-[#171C26]">
                {admin?.name || "Admin Mejiku"}
              </p>

              <p className="mt-1 text-[12px] font-semibold leading-none text-[#94A3B8]">
                {admin?.role || "Super Admin"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}