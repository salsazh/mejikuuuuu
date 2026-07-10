"use client";

import { useEffect, useState } from "react";
import {
  createAdminData,
  getAdminDashboardData,
  resetAdminDashboardData,
} from "@/lib/admin/adminApi";

import AdminHero from "./AdminHero";
import StatCards from "./StatCards";
import MembershipDistribution from "./MembershipDistribution";
import QuickAccess from "./QuickAccess";
import AdminCharts from "./AdminCharts";
import StarTransactionTable from "./StarTransactionTable";

export default function AdminDashboardHome() {
  const [data, setData] = useState(null);
  const [loadingAction, setLoadingAction] = useState("");

  const loadDashboard = async () => {
    const result = await getAdminDashboardData();
    setData(result);
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleQuickAction = async (action) => {
    setLoadingAction(action);

    if (action === "products") {
      await createAdminData("products", {
        name: "Produk Baru",
        sales: 0,
      });
    }

    if (action === "rewards") {
      await createAdminData("rewards", {});
    }

    if (action === "stars") {
      await createAdminData("transactions", {
        memberName: "Member Demo",
        source: "Admin Adjustment",
        stars: 100,
        bonus: 20,
        date: "Hari ini",
      });
    }

    if (action === "offline") {
      await createAdminData("transactions", {
        memberName: "Member Offline",
        source: "Klaim Offline",
        stars: 250,
        bonus: 0,
        date: "Hari ini",
      });
    }

    if (action === "members") {
      await createAdminData("members", {});
    }

    if (action === "reset") {
      await resetAdminDashboardData();
    }

    await loadDashboard();
    setLoadingAction("");
  };

  if (!data) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-[14px] font-black text-[#173B75]">
          Memuat beranda admin...
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1280px] space-y-6">
      <AdminHero overview={data.overview} />

      <StatCards overview={data.overview} />

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.52fr_1fr]">
        <MembershipDistribution items={data.membershipDistribution} />

        <QuickAccess
          loadingAction={loadingAction}
          onAction={handleQuickAction}
        />
      </section>

      <AdminCharts
        memberGrowth={data.memberGrowth}
        redeemGrowth={data.redeemGrowth}
        products={data.products}
      />

      <StarTransactionTable items={data.starTransactions} />
    </div>
  );
}