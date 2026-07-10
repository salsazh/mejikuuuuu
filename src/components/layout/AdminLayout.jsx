"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/layout/AdminSidebar";
import AdminTopbar from "@/components/layout/AdminTopbar";
import { ADMIN_LOGIN_PATH, getAdminSession } from "@/lib/admin/adminAccess";

export default function AdminLayout({ children }) {
  const router = useRouter();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const session = getAdminSession();

    if (!session) {
      router.replace(ADMIN_LOGIN_PATH);
      return;
    }

    setAdmin(session);
    setChecking(false);
  }, [router]);

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [sidebarOpen]);

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFFDF8]">
        <p className="text-[14px] font-black text-[#173B75]">
          Memuat dashboard admin...
        </p>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#171C26]">
      <AdminSidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      <AdminTopbar open={sidebarOpen} setOpen={setSidebarOpen} admin={admin} />

      <main className="min-h-screen pt-[72px] lg:pl-[270px]">
        <div className="px-4 py-6 sm:px-5 lg:px-8 lg:py-8">
          {children}
        </div>
      </main>
    </div>
  );
}