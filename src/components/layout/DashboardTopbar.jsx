"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const PROFILE_STORAGE_KEY = "mejiku-profile-v2";

function getSavedProfile() {
  if (typeof window === "undefined") return {};

  try {
    const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

export default function DashboardTopbar({ open, setOpen, user }) {
  const router = useRouter();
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
  const avatar =
    mergedUser?.avatar ||
    mergedUser?.avatar_url ||
    "/dashboard/profile/avatar.png";

  return (
    <header className="fixed left-0 right-0 top-0 z-[850] border-b border-[#EEF2F6] bg-[#FFFDF8]/95 backdrop-blur lg:left-[270px]">
      <div className="flex h-[72px] items-center justify-between gap-3 px-4 sm:px-5 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[18px] font-black text-[#173B75] shadow-sm transition-all hover:bg-[#FFF4EC] active:scale-[0.96] lg:hidden"
            aria-label={open ? "Tutup sidebar" : "Buka sidebar"}
          >
            {open ? "✕" : "☰"}
          </button>

          <div className="hidden sm:block">
            <h1 className="text-[15px] font-black text-[#173B75]">
              Mejiku.id
            </h1>
          </div>
        </div>

        <div className="ml-auto flex items-center justify-end gap-2 sm:gap-3 lg:gap-4">
          <div className="flex items-center gap-1 rounded-full bg-[#FFF3C4] px-3 py-2 sm:hidden">
            <img
              src="/dashboard/icons/bintang.png"
              alt="Bintang"
              className="h-4 w-4 object-contain"
            />
            <span className="text-[12px] font-black text-[#173B75]">
              {poin.toLocaleString("id-ID")}
            </span>
          </div>

          <div className="hidden items-center gap-2 rounded-full bg-[#FFF3C4] px-4 py-2 sm:flex">
            <img
              src="/dashboard/icons/bintang.png"
              alt="Bintang"
              className="h-4 w-4 object-contain"
            />
            <span className="text-[12px] font-black text-[#173B75]">
              {poin.toLocaleString("id-ID")}
            </span>
          </div>

          <button
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-white shadow-sm transition-all hover:bg-[#FFF4EC] active:scale-[0.96] md:h-11 md:w-11"
            aria-label="Notifikasi"
          >
            <img
              src="/dashboard/icons/notification.png"
              alt="Notification Icon"
              className="h-5 w-5 object-contain"
            />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#FF7900]" />
          </button>

          <button
            type="button"
            onClick={() => router.push("/dashboard/profile")}
            className="shrink-0 rounded-full transition active:scale-[0.96]"
            aria-label="Buka profil"
          >
            <img
              src={avatar}
              alt="profile"
              className="h-10 w-10 rounded-full border border-[#FAB800] bg-white object-cover md:h-11 md:w-11"
              onError={(e) => {
                e.currentTarget.src = "/dashboard/profile/avatar.png";
              }}
            />
          </button>
        </div>
      </div>
    </header>
  );
}