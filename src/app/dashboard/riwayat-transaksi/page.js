"use client";

import { useEffect, useMemo, useState } from "react";
import { useProfile } from "@/app/hook/useProfile";

import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardTopbar from "@/components/layout/DashboardTopbar";
import TransactionCard from "@/components/dashboard/riwayat-transaksi/TransactionCard";
import { demoTransactions } from "@/data/dashboard/demoTransactions";
import { formatRupiah, getTransactions } from "@/lib/commerce/commerceApi";

const filters = [
  { id: "semua", label: "Semua" },
  { id: "selesai", label: "Selesai" },
  { id: "diproses", label: "Diproses" },
  { id: "dibatalkan", label: "Dibatalkan" },
];

export default function RiwayatTransaksiPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("semua");

  const profileResult = useProfile();

  const user =
    profileResult?.profile ||
    profileResult?.user ||
    profileResult?.data ||
    {};

  useEffect(() => {
    setTransactions(getTransactions(demoTransactions));
  }, []);

  const filteredTransactions = useMemo(() => {
    const keyword = query.toLowerCase().trim();

    return transactions.filter((transaction) => {
      const normalizedStatus =
        transaction.status === "dikirim" ? "diproses" : transaction.status;

      const matchStatus =
        activeFilter === "semua" || normalizedStatus === activeFilter;

      const matchKeyword =
        !keyword ||
        String(transaction.productName || "").toLowerCase().includes(keyword) ||
        String(transaction.id || "").toLowerCase().includes(keyword);

      return matchStatus && matchKeyword;
    });
  }, [transactions, query, activeFilter]);

  const totalBelanja = transactions.reduce((total, transaction) => {
    return total + Number(transaction.total || 0);
  }, 0);

  const totalBintang = transactions.reduce((total, transaction) => {
    if (transaction.status === "dibatalkan") return total;
    return total + Number(transaction.rewardStars || 0);
  }, 0);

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

      <main className="min-h-screen pt-[72px] lg:pl-[270px]">
        <div className="mx-auto w-full max-w-[1180px] px-3 pb-10 pt-3 sm:px-5 sm:pt-5 lg:px-8">
          <div className="mb-5">
            <h1 className="text-[22px] font-black text-[#111827] sm:text-[28px]">
              Riwayat Transaksi
            </h1>

            <p className="mt-1 text-[13px] font-semibold text-[#9CA3AF] sm:text-[14px]">
              Pantau semua riwayat belanja dan pengiriman kamu.
            </p>
          </div>

          <section className="mb-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-[18px] border border-[#E5E7EB] bg-white p-4 text-center shadow-sm">
              <p className="text-[22px] font-black text-[#111827]">
                {transactions.length}
              </p>
              <p className="text-[12px] font-bold text-[#9CA3AF]">
                Total Transaksi
              </p>
            </div>

            <div className="rounded-[18px] border border-[#FFDFC2] bg-white p-4 text-center shadow-sm">
              <p className="text-[22px] font-black text-[#FF7900]">
                {formatRupiah(totalBelanja)}
              </p>
              <p className="text-[12px] font-bold text-[#9CA3AF]">
                Total Belanja
              </p>
            </div>

            <div className="rounded-[18px] border border-[#E5E7EB] bg-white p-4 text-center shadow-sm">
              <p className="text-[22px] font-black text-[#111827]">
                +{totalBintang}
              </p>
              <p className="text-[12px] font-bold text-[#9CA3AF]">
                Total Bintang
              </p>
            </div>
          </section>

          <section className="mb-4 rounded-[18px] border border-[#E5E7EB] bg-white p-3 shadow-sm">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari ID transaksi atau nama produk..."
                className="h-11 w-full rounded-full border border-[#E5E7EB] px-5 text-[13px] font-semibold outline-none transition placeholder:text-[#A3AAB8] focus:border-[#009EFF] lg:max-w-md"
              />

              <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`h-10 shrink-0 rounded-full px-5 text-[12px] font-black transition ${
                      activeFilter === filter.id
                        ? "bg-[#009EFF] text-white"
                        : "bg-[#F9FAFB] text-[#6B7280] hover:bg-[#E5E7EB]"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <div className="space-y-3">
            {filteredTransactions.map((transaction) => (
              <TransactionCard
                key={transaction.id}
                transaction={transaction}
              />
            ))}

            {filteredTransactions.length === 0 ? (
              <div className="rounded-[18px] border border-dashed border-[#E5E7EB] bg-white p-8 text-center text-[14px] font-bold text-[#9CA3AF]">
                Transaksi belum ditemukan.
              </div>
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}