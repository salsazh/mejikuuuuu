"use client";

import { useState } from "react";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardTopbar from "@/components/layout/DashboardTopbar";

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FFFDF8]">
      {/* Sidebar */}
      <DashboardSidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      {/* Main content */}
      <section
        className={`flex min-h-screen min-w-0 flex-col transition-all duration-300 ${
          sidebarOpen ? "md:pl-[250px]" : "md:pl-0"
        }`}
      >
        {/* Topbar */}
        <DashboardTopbar open={sidebarOpen} setOpen={setSidebarOpen} />

        {/* Page Content */}
        <main className="w-full max-w-full px-4 pb-8 pt-[24px] sm:px-5 sm:pt-[32px] md:px-8 md:pt-[40px] lg:pt-[48px]">
          {children}
        </main>
      </section>
    </div>
  );
}