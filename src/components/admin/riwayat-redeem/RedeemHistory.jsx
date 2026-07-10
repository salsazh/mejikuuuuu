"use client";

import { useEffect, useMemo, useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { getAdminRedeems } from "@/lib/admin/adminRedeemApi";
import {
  formatNumber,
  getRedeemStats,
} from "@/lib/admin/adminRedeemData";
import {
  CheckSquare,
  Download,
  Eye,
  Hourglass,
  RefreshCcw,
  Search,
  Star,
  X,
} from "lucide-react";

export default function RedeemHistory() {
  const [redeems, setRedeems] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedRedeem, setSelectedRedeem] = useState(null);

  const loadRedeems = async () => {
    setLoading(true);
    const result = await getAdminRedeems();
    setRedeems(result);
    setLoading(false);
  };

  useEffect(() => {
    loadRedeems();

    const syncRedeems = () => {
      loadRedeems();
    };

    window.addEventListener("storage", syncRedeems);
    window.addEventListener("mejiku-admin-redeems-updated", syncRedeems);

    return () => {
      window.removeEventListener("storage", syncRedeems);
      window.removeEventListener("mejiku-admin-redeems-updated", syncRedeems);
    };
  }, []);

  const stats = useMemo(() => getRedeemStats(redeems), [redeems]);

  const filteredRedeems = useMemo(() => {
    const cleanKeyword = keyword.trim().toLowerCase();

    return redeems.filter((item) => {
      return (
        item.id.toLowerCase().includes(cleanKeyword) ||
        item.memberName.toLowerCase().includes(cleanKeyword) ||
        item.memberEmail.toLowerCase().includes(cleanKeyword) ||
        item.rewardName.toLowerCase().includes(cleanKeyword) ||
        item.status.toLowerCase().includes(cleanKeyword)
      );
    });
  }, [keyword, redeems]);

  const handleExport = () => {
    const header = [
      "ID",
      "Member",
      "Email",
      "Reward",
      "Bintang Digunakan",
      "Tanggal",
      "Status",
    ];

    const rows = filteredRedeems.map((item) => [
      item.id,
      item.memberName,
      item.memberEmail,
      item.rewardName,
      item.starsUsed,
      item.date,
      item.status,
    ]);

    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "riwayat-redeem-mejiku.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <AdminLayout>
      <div className="mx-auto w-full max-w-[1280px] space-y-5 sm:space-y-6">
        <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          <SummaryCard
            icon={<RefreshCcw size={24} />}
            title="Total Redeem"
            value={formatNumber(stats.totalRedeem)}
            color="blue"
          />

          <SummaryCard
            icon={<CheckSquare size={24} />}
            title="Berhasil"
            value={formatNumber(stats.success)}
            color="green"
          />

          <SummaryCard
            icon={<Hourglass size={24} />}
            title="Diproses"
            value={formatNumber(stats.process)}
            color="orange"
          />

          <SummaryCard
            icon="❌"
            title="Dibatalkan"
            value={formatNumber(stats.cancelled)}
            color="red"
          />
        </section>

        <section className="overflow-hidden rounded-[22px] border border-[#E5EAF1] bg-white shadow-sm sm:rounded-[24px]">
          <div className="flex flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <h2 className="text-[20px] font-black text-[#171C26] sm:text-[22px]">
              Riwayat Penukaran Reward
            </h2>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="flex h-[40px] w-full items-center gap-2 rounded-full border border-[#E5EAF1] bg-[#F8FAFC] px-4 sm:w-[280px]">
                <Search size={17} className="text-[#94A3B8]" />

                <input
                  value={keyword}
                  onChange={(event) => setKeyword(event.target.value)}
                  placeholder="Cari member / reward..."
                  className="w-full bg-transparent text-[14px] font-semibold text-[#64748B] outline-none placeholder:text-[#94A3B8]"
                />
              </label>

              <button
                type="button"
                onClick={handleExport}
                className="inline-flex h-[40px] items-center justify-center gap-2 rounded-full border border-[#E5EAF1] bg-[#F8FAFC] px-5 text-[14px] font-black text-[#64748B]"
              >
                <Download size={16} />
                Export
              </button>
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1080px] border-collapse">
              <thead>
                <tr className="bg-[#F6F9FC] text-left text-[12px] font-black uppercase tracking-[0.08em] text-[#94A3B8] sm:text-[13px]">
                  <th className="w-[130px] px-5 py-5 sm:px-8">ID</th>
                  <th className="w-[280px] px-5 py-5">Member</th>
                  <th className="w-[260px] px-5 py-5">Reward</th>
                  <th className="w-[160px] px-5 py-5 text-center">
                    Bintang Digunakan
                  </th>
                  <th className="w-[160px] px-5 py-5">Tanggal</th>
                  <th className="w-[160px] px-5 py-5">Status</th>
                  <th className="w-[90px] px-5 py-5 text-center">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-8 py-10 text-center text-[14px] font-bold text-[#64748B]"
                    >
                      Memuat riwayat redeem...
                    </td>
                  </tr>
                ) : null}

                {!loading && filteredRedeems.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-8 py-10 text-center text-[14px] font-bold text-[#64748B]"
                    >
                      Riwayat redeem tidak ditemukan.
                    </td>
                  </tr>
                ) : null}

                {!loading &&
                  filteredRedeems.map((redeem) => (
                    <RedeemRow
                      key={redeem.id}
                      redeem={redeem}
                      onDetail={() => setSelectedRedeem(redeem)}
                    />
                  ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-4 border-t border-[#EEF2F6] px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="text-[13px] font-semibold italic text-[#94A3B8] sm:text-[14px]">
              Menampilkan {filteredRedeems.length} dari {redeems.length} riwayat
            </p>

            <div className="flex items-center gap-2">
              <button className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0EA5F5] text-[14px] font-black text-white">
                1
              </button>

              <button className="flex h-9 w-9 items-center justify-center rounded-full text-[14px] font-black text-[#64748B]">
                2
              </button>

              <button className="flex h-9 w-9 items-center justify-center rounded-full text-[14px] font-black text-[#64748B]">
                3
              </button>
            </div>
          </div>
        </section>

        {selectedRedeem ? (
          <RedeemDetailModal
            redeem={selectedRedeem}
            onClose={() => setSelectedRedeem(null)}
          />
        ) : null}
      </div>
    </AdminLayout>
  );
}

function SummaryCard({ icon, title, value, color }) {
  const styleMap = {
    blue: {
      icon: "bg-[#E4F5FF] text-[#0EA5F5]",
      badge: "bg-[#E4F5FF] text-[#0EA5F5]",
    },
    green: {
      icon: "bg-[#EAFBF1] text-[#16A34A]",
      badge: "bg-[#EAFBF1] text-[#16A34A]",
    },
    orange: {
      icon: "bg-[#FFF0E5] text-[#FF6B00]",
      badge: "bg-[#FFF0E5] text-[#FF6B00]",
    },
    red: {
      icon: "bg-[#FEECEC] text-[#EF4444]",
      badge: "bg-[#FEECEC] text-[#EF4444]",
    },
  };

  return (
    <article className="rounded-[18px] border border-[#E5EAF1] bg-white p-4 shadow-sm sm:rounded-[20px] sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3 sm:mb-6">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-xl text-[22px] sm:h-11 sm:w-11 ${
            styleMap[color].icon
          }`}
        >
          {icon}
        </span>

        <span
          className={`rounded-full px-3 py-2 text-[11px] font-black leading-none sm:px-4 sm:text-[13px] ${
            styleMap[color].badge
          }`}
        >
          {title}
        </span>
      </div>

      <p className="text-[26px] font-black leading-none text-[#171C26] sm:text-[30px]">
        {value}
      </p>
    </article>
  );
}

function RedeemRow({ redeem, onDetail }) {
  return (
    <tr className="border-b border-[#EEF2F6] align-middle text-[14px] font-semibold text-[#64748B] last:border-b-0 sm:text-[15px]">
      <td className="whitespace-nowrap px-5 py-5 font-mono text-[13px] font-black text-[#94A3B8] sm:px-8">
        {redeem.id}
      </td>

      <td className="whitespace-nowrap px-5 py-5">
        <div className="flex items-center gap-4">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[13px] font-black text-white sm:h-11 sm:w-11 sm:text-[14px]"
            style={{ backgroundColor: redeem.avatarColor }}
          >
            {redeem.memberInitial}
          </div>

          <div>
            <p className="text-[15px] font-black leading-none text-[#171C26] sm:text-[16px]">
              {redeem.memberName}
            </p>

            <p className="mt-2 text-[12px] font-semibold leading-none text-[#94A3B8] sm:text-[13px]">
              {redeem.memberEmail}
            </p>
          </div>
        </div>
      </td>

      <td className="whitespace-nowrap px-5 py-5 text-[16px] font-semibold text-[#334155]">
        {redeem.rewardName}
      </td>

      <td className="whitespace-nowrap px-5 py-5 text-center">
        <span className="inline-flex items-center justify-center gap-2 font-black text-[#EF4444]">
          <Star size={17} fill="#FFC328" className="text-[#FFC328]" />
          -{formatNumber(redeem.starsUsed)}
        </span>
      </td>

      <td className="whitespace-nowrap px-5 py-5">{redeem.date}</td>

      <td className="whitespace-nowrap px-5 py-5">
        <StatusBadge status={redeem.status} />
      </td>

      <td className="whitespace-nowrap px-5 py-5 text-center">
        <button
          type="button"
          onClick={onDetail}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#94A3B8] transition hover:bg-[#F8FAFC]"
          title="Lihat Detail"
        >
          <Eye size={18} />
        </button>
      </td>
    </tr>
  );
}

function StatusBadge({ status }) {
  const styleMap = {
    Berhasil: "bg-[#EAFBF1] text-[#16A34A]",
    Diproses: "bg-[#FFF0E5] text-[#FF6B00]",
    Dibatalkan: "bg-[#FEECEC] text-[#EF4444]",
  };

  return (
    <span
      className={`rounded-full px-4 py-2 text-[13px] font-black sm:text-[14px] ${
        styleMap[status] || "bg-[#F8FAFC] text-[#64748B]"
      }`}
    >
      {status}
    </span>
  );
}

function RedeemDetailModal({ redeem, onClose }) {
  return (
    <div className="fixed inset-0 z-[1500] flex items-center justify-center bg-black/50 px-4 py-5">
      <div className="w-full max-w-[520px] rounded-[24px] bg-white p-6 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[13px] font-black uppercase tracking-[0.08em] text-[#0EA5F5]">
              Detail Redeem
            </p>

            <h3 className="mt-2 text-[22px] font-black text-[#171C26]">
              {redeem.id}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5EAF1] text-[#64748B]"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <DetailLine label="Member" value={redeem.memberName} />
          <DetailLine label="Email" value={redeem.memberEmail} />
          <DetailLine label="Reward" value={redeem.rewardName} />
          <DetailLine
            label="Bintang Digunakan"
            value={`-${formatNumber(redeem.starsUsed)} bintang`}
          />
          <DetailLine label="Tanggal" value={redeem.date} />
          <DetailLine label="Status" value={<StatusBadge status={redeem.status} />} />
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-7 h-12 w-full rounded-full bg-[#0EA5F5] text-[15px] font-black text-white"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}

function DetailLine({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-5 rounded-[18px] bg-[#F8FAFC] px-4 py-3">
      <p className="text-[14px] font-bold text-[#64748B]">{label}</p>

      <div className="text-right text-[14px] font-black text-[#171C26]">
        {value}
      </div>
    </div>
  );
}