"use client";

import { logout } from "@/lib/actions/auth";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const PROFILE_STORAGE_KEY = "mejiku-profile-v2";

const menus = [
  {
    label: "Beranda",
    icon: "/dashboard/icons/home.png",
    href: "/dashboard",
  },
  {
    label: "Keanggotaan",
    icon: "/dashboard/icons/level-star.png",
    href: "/dashboard/keanggotaan",
  },
  {
    label: "Tukar Reward",
    icon: "/dashboard/icons/rewards.png",
    href: "/dashboard/rewards",
  },
  {
    label: "Voucher Bintangku",
    icon: "/dashboard/icons/stars.png",
    href: "/dashboard/voucher",
  },
  {
    label: "Katalog",
    icon: "/dashboard/icons/catalog.png",
    href: "/dashboard/katalog",
  },
  {
    label: "Riwayat Transaksi",
    icon: "/dashboard/icons/history.png",
    href: "/dashboard/riwayat-transaksi",
  },
  {
    label: "Profil",
    icon: "/dashboard/icons/profile-child.png",
    href: "/dashboard/profile",
  },
];

function getSavedProfile() {
  if (typeof window === "undefined") return {};

  try {
    const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

export default function DashboardSidebar({ open, setOpen, user }) {
  const router = useRouter();
  const pathname = usePathname();

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [savedProfile, setSavedProfile] = useState({});

  useEffect(() => {
    const syncProfile = (event) => {
      if (event?.detail) {
        setSavedProfile(event.detail);
        return;
      }

      setSavedProfile(getSavedProfile());
    };

    syncProfile();

    window.addEventListener("storage", syncProfile);
    window.addEventListener("mejiku-profile-updated", syncProfile);

    return () => {
      window.removeEventListener("storage", syncProfile);
      window.removeEventListener("mejiku-profile-updated", syncProfile);
    };
  }, []);

  const mergedUser = {
    ...user,
    ...savedProfile,
  };

  const poin = mergedUser?.poin ?? 0;
  const nama = mergedUser?.nama || mergedUser?.name || "Bunda Sari";
  const role = mergedUser?.role || mergedUser?.level || "Pahlawan Cilik";
  const avatar =
    mergedUser?.avatar ||
    mergedUser?.avatar_url ||
    "/dashboard/profile/avatar.png";

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  const handleMenuClick = (href) => {
    setOpen(false);
    router.push(href);
  };

  const handleEksekusiLogout = async () => {
    setIsLoggingOut(true);

    try {
      setOpen(false);
      setShowLogoutModal(false);

      const res = await logout();

      if (res?.success) {
        router.push("/");
        router.refresh();
      }
    } catch (error) {
      console.error(error);
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      {open && (
        <button
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[900] bg-black/40 lg:hidden"
          aria-label="Tutup sidebar"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-[1000] flex h-[100dvh] w-[270px] flex-col bg-white shadow-xl transition-transform duration-300 lg:translate-x-0 lg:shadow-[0_0_35px_rgba(15,23,42,0.06)] ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full min-h-0 flex-col px-5 py-5">
          <div className="mb-6 flex shrink-0 items-center justify-center">
            <img
              src="/favicon.png"
              alt="Mejiku"
              className="h-auto w-[110px] object-contain"
            />
          </div>

          <button
            type="button"
            onClick={() => handleMenuClick("/dashboard/profile")}
            className="shrink-0 rounded-[22px] bg-[#FF7900] p-4 text-left text-white shadow-sm transition active:scale-[0.99]"
          >
            <div className="flex items-center gap-3">
              <img
                src={avatar}
                alt={nama}
                className="h-12 w-12 shrink-0 rounded-full border-2 border-white bg-white object-cover"
                onError={(e) => {
                  e.currentTarget.src = "/dashboard/profile/avatar.png";
                }}
              />

              <div className="min-w-0">
                <h3 className="truncate text-[14px] font-black leading-tight">
                  {nama}
                </h3>
                <p className="mt-1 text-[11px] font-bold opacity-90">
                  {role}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl bg-white/15 px-3 py-2">
              <div className="flex items-center gap-2">
                <img
                  src="/dashboard/icons/bintang.png"
                  alt="Bintang"
                  className="h-4 w-4 object-contain"
                />
                <span className="text-[12px] font-black">
                  {poin.toLocaleString("id-ID")} Bintang
                </span>
              </div>

              <span className="text-[11px] font-black">Profil &gt;</span>
            </div>
          </button>

          <div className="sidebar-scroll mt-6 flex min-h-0 flex-1 flex-col overflow-y-auto pr-1">
            <nav className="space-y-2">
              {menus.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/dashboard" && pathname.startsWith(item.href));

                return (
                  <button
                    key={item.label}
                    onClick={() => handleMenuClick(item.href)}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-[13px] font-black transition-all ${
                      active
                        ? "bg-[#CDEEFF] text-[#173B75]"
                        : "text-[#7B8AA5] hover:bg-[#F4F8FB] hover:text-[#173B75]"
                    }`}
                  >
                    <img
                      src={item.icon}
                      alt={item.label}
                      className="h-5 w-5 shrink-0 object-contain"
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-auto space-y-3 pt-6">
              <button
                onClick={() => setShowLogoutModal(true)}
                className="flex w-full items-center gap-4 rounded-2xl bg-[#FEF2F2] px-4 py-3 text-left text-[14px] font-bold text-[#EF4444] transition-all hover:bg-[#FEE2E2]"
              >
                <img
                  src="/dashboard/icons/logout.png"
                  alt="Keluar"
                  className="h-5 w-5 shrink-0 object-contain"
                />
                <span>Keluar</span>
              </button>
            </div>
          </div>
        </div>
      </aside>

      {showLogoutModal && (
        <div className="fixed inset-0 z-[1300] flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-[360px] rounded-[24px] border border-gray-100 bg-white p-6 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-[24px]">
              🚨
            </div>

            <h3 className="text-[18px] font-extrabold text-[#173B75]">
              Konfirmasi Keluar
            </h3>

            <p className="mt-2 px-2 text-[13px] font-medium leading-relaxed text-gray-500">
              Apakah kamu yakin ingin keluar dari Akun Petualangmu? Sesi
              belajarmu akan diakhiri.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowLogoutModal(false)}
                disabled={isLoggingOut}
                className="flex-1 rounded-full border border-gray-200 py-3 text-[13px] font-bold text-gray-600 transition-all hover:bg-gray-50 active:scale-[0.98] disabled:opacity-50"
              >
                Batal
              </button>

              <button
                onClick={handleEksekusiLogout}
                disabled={isLoggingOut}
                className="flex-1 rounded-full bg-[#EF4444] py-3 text-[13px] font-bold text-white shadow-sm transition-all hover:bg-red-600 active:scale-[0.98] disabled:opacity-50"
              >
                {isLoggingOut ? "Keluar..." : "Ya, Keluar"}
              </button>
            </div>
          </div>
        </div>
      )}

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