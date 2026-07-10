"use client";

import { useEffect, useMemo, useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import {
  dashboardProducts,
  PRODUCTS_STORAGE_KEY,
} from "@/data/dashboard/dashboardProducts";
import {
  Download,
  TrendingUp,
  TrendingDown,
  Users,
  ShoppingCart,
  DollarSign,
  BarChart3,
} from "lucide-react";

const REPORT_API_URL = process.env.NEXT_PUBLIC_ADMIN_API_URL;
const PRODUCTS_KEY = PRODUCTS_STORAGE_KEY || "mejiku-products-v1";
const MEMBERS_KEY = "mejiku-admin-members-v1";
const ORDERS_KEY = "mejiku-admin-orders-v1";

const dummyReport = {
  summary: {
    revenue: 111800000,
    revenueGrowth: 24,
    orders: 887,
    orderGrowth: 18,
    newMembers: 1415,
    memberGrowth: 12,
    churnRate: 2.3,
    churnGrowth: -0.8,
  },
  monthlyRevenue: [
    { month: "Jan", value: 12000000 },
    { month: "Feb", value: 15500000 },
    { month: "Mar", value: 18000000 },
    { month: "Apr", value: 16500000 },
    { month: "Mei", value: 22500000 },
    { month: "Jun", value: 28000000 },
  ],
  memberGrowth: [
    { month: "Jan", newMember: 180, churn: 8 },
    { month: "Feb", newMember: 210, churn: 12 },
    { month: "Mar", newMember: 195, churn: 16 },
    { month: "Apr", newMember: 240, churn: 9 },
    { month: "Mei", newMember: 285, churn: 11 },
    { month: "Jun", newMember: 320, churn: 14 },
  ],
  categorySales: [
    { name: "Board Game", value: 52, color: "#2196F3" },
    { name: "Worksheet", value: 28, color: "#FF7900" },
    { name: "Flashcard", value: 12, color: "#FAB800" },
    { name: "Puzzle", value: 8, color: "#22C55E" },
  ],
  topProducts: [
    {
      name: "Geometry Treasure",
      revenue: 43900000,
      sold: 340,
      color: "#2196F3",
    },
    {
      name: "Mystery Number",
      revenue: 65700000,
      sold: 275,
      color: "#FF7900",
    },
    {
      name: "Animal Adventure",
      revenue: 9700000,
      sold: 198,
      color: "#FAB800",
    },
    {
      name: "Word Builder",
      revenue: 13700000,
      sold: 154,
      color: "#22C55E",
    },
  ],
};

function formatNumber(value) {
  return Number(value || 0).toLocaleString("id-ID");
}

function formatShortRupiah(value) {
  const number = Number(value || 0);

  if (number >= 1000000000) {
    return `Rp${(number / 1000000000).toFixed(1)} M`;
  }

  if (number >= 1000000) {
    return `Rp${(number / 1000000).toFixed(1)} Jt`;
  }

  if (number >= 1000) {
    return `Rp${(number / 1000).toFixed(1)} Rb`;
  }

  return `Rp${formatNumber(number)}`;
}

function readLocalStorage(key, fallback = []) {
  if (typeof window === "undefined") return fallback;

  try {
    const saved = localStorage.getItem(key);
    if (!saved) return fallback;

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function getLocalReport() {
  const products = readLocalStorage(PRODUCTS_KEY, dashboardProducts);
  const members = readLocalStorage(MEMBERS_KEY, []);
  const orders = readLocalStorage(ORDERS_KEY, []);

  const safeProducts = products.length ? products : dashboardProducts;

  const totalSold = safeProducts.reduce((sum, item) => {
    return sum + Number(item.sold || item.totalSold || 0);
  }, 0);

  const productRevenue = safeProducts.reduce((sum, item) => {
    const price = Number(item.unitPrice || 0);
    const sold = Number(item.sold || item.totalSold || 0);
    return sum + price * sold;
  }, 0);

  const orderRevenue = orders.reduce((sum, item) => {
    return sum + Number(item.total || item.amount || item.price || 0);
  }, 0);

  const activeRevenue =
    orderRevenue > 0
      ? orderRevenue
      : productRevenue > 0
      ? productRevenue
      : dummyReport.summary.revenue;

  const totalOrders = orders.length > 0 ? orders.length : dummyReport.summary.orders;

  const totalMembers =
    members.length > 0 ? members.length : dummyReport.summary.newMembers;

  const topProducts = safeProducts
    .map((item, index) => {
      const sold = Number(item.sold || item.totalSold || 0);
      const unitPrice = Number(item.unitPrice || 0);
      const revenue = sold > 0 && unitPrice > 0 ? sold * unitPrice : dummyReport.topProducts[index % dummyReport.topProducts.length]?.revenue || 0;

      return {
        name: item.detailName || item.title || `Produk ${index + 1}`,
        revenue,
        sold: sold || dummyReport.topProducts[index % dummyReport.topProducts.length]?.sold || 0,
        color:
          ["#2196F3", "#FF7900", "#FAB800", "#22C55E", "#8B5CF6"][index % 5],
      };
    })
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 4);

  return {
    ...dummyReport,
    summary: {
      ...dummyReport.summary,
      revenue: activeRevenue,
      orders: totalOrders,
      newMembers: totalMembers,
    },
    topProducts: topProducts.length ? topProducts : dummyReport.topProducts,
  };
}

async function getReportData() {
  if (!REPORT_API_URL) {
    return getLocalReport();
  }

  try {
    const response = await fetch(`${REPORT_API_URL}/reports/dashboard`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Gagal mengambil data laporan");
    }

    const result = await response.json();
    return result?.data || result;
  } catch {
    return getLocalReport();
  }
}

function GrowthBadge({ value }) {
  const positive = Number(value) >= 0;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[12px] font-black sm:text-[13px] ${
        positive
          ? "bg-[#E8FFF2] text-[#16A34A]"
          : "bg-[#FFECEC] text-[#EF4444]"
      }`}
    >
      {positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
      {positive ? "+" : ""}
      {value}%
    </span>
  );
}

function SummaryCard({ icon, value, label, growth }) {
  return (
    <article className="rounded-[20px] border border-[#E5E7EB] bg-white p-4 shadow-[0_2px_8px_rgba(15,23,42,0.08)] sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#F8FAFC] text-[#64748B]">
          {icon}
        </div>

        <GrowthBadge value={growth} />
      </div>

      <h3 className="mt-5 text-[24px] font-black leading-none text-[#171C26] sm:text-[28px]">
        {value}
      </h3>

      <p className="mt-2 text-[13px] font-semibold text-[#94A3B8] sm:text-[14px]">
        {label}
      </p>
    </article>
  );
}

function ExportButton({ label = "Export" }) {
  function handleExport() {
    const rows = [
      ["Laporan Admin Mejiku"],
      ["Tanggal Export", new Date().toLocaleString("id-ID")],
    ];

    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "laporan-admin-mejiku.csv";
    anchor.click();

    URL.revokeObjectURL(url);
  }

  return (
    <button
      type="button"
      onClick={handleExport}
      className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-[13px] font-black text-[#009EFF] transition hover:bg-[#EAF8FF]"
    >
      <Download size={16} />
      {label}
    </button>
  );
}

function LineChart({ data }) {
  const width = 640;
  const height = 260;
  const padding = 42;
  const max = Math.max(...data.map((item) => item.value), 1);
  const min = 0;

  const points = data.map((item, index) => {
    const x =
      padding + (index * (width - padding * 2)) / Math.max(data.length - 1, 1);
    const y =
      height -
      padding -
      ((item.value - min) / (max - min || 1)) * (height - padding * 2);

    return { ...item, x, y };
  });

  const path = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  const areaPath = `${path} L ${points[points.length - 1]?.x || padding} ${
    height - padding
  } L ${points[0]?.x || padding} ${height - padding} Z`;

  const yLabels = [0, 7, 14, 21, 28];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-[250px] min-w-[520px] w-full"
        role="img"
      >
        {yLabels.map((item) => {
          const y = height - padding - (item / 28) * (height - padding * 2);

          return (
            <g key={item}>
              <line
                x1={padding}
                x2={width - padding}
                y1={y}
                y2={y}
                stroke="#EAF0F6"
                strokeDasharray="5 6"
              />
              <text
                x={padding - 14}
                y={y + 4}
                textAnchor="end"
                fontSize="12"
                fill="#94A3B8"
                fontWeight="700"
              >
                {item}Jt
              </text>
            </g>
          );
        })}

        {points.map((point) => (
          <line
            key={`grid-${point.month}`}
            x1={point.x}
            x2={point.x}
            y1={padding}
            y2={height - padding}
            stroke="#EAF0F6"
            strokeDasharray="5 6"
          />
        ))}

        <path d={areaPath} fill="#22C55E" opacity="0.12" />
        <path d={path} fill="none" stroke="#22C55E" strokeWidth="4" />

        {points.map((point) => (
          <g key={point.month}>
            <circle cx={point.x} cy={point.y} r="4" fill="#22C55E" />
            <text
              x={point.x}
              y={height - 15}
              textAnchor="middle"
              fontSize="13"
              fill="#94A3B8"
              fontWeight="700"
            >
              {point.month}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function BarChart({ data }) {
  const width = 640;
  const height = 260;
  const padding = 42;
  const max = Math.max(...data.map((item) => item.newMember), 1);
  const yLabels = [0, 80, 160, 240, 320];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-[250px] min-w-[520px] w-full"
        role="img"
      >
        {yLabels.map((item) => {
          const y = height - padding - (item / 320) * (height - padding * 2);

          return (
            <g key={item}>
              <line
                x1={padding}
                x2={width - padding}
                y1={y}
                y2={y}
                stroke="#EAF0F6"
                strokeDasharray="5 6"
              />
              <text
                x={padding - 14}
                y={y + 4}
                textAnchor="end"
                fontSize="12"
                fill="#94A3B8"
                fontWeight="700"
              >
                {item}
              </text>
            </g>
          );
        })}

        {data.map((item, index) => {
          const groupWidth = (width - padding * 2) / data.length;
          const x = padding + index * groupWidth + groupWidth * 0.24;
          const blueHeight =
            (item.newMember / max) * (height - padding * 2);
          const redHeight = (item.churn / max) * (height - padding * 2);

          return (
            <g key={item.month}>
              <rect
                x={x}
                y={height - padding - blueHeight}
                width={22}
                height={blueHeight}
                rx={6}
                fill="#2196F3"
              />
              <rect
                x={x + 32}
                y={height - padding - redHeight}
                width={22}
                height={redHeight}
                rx={6}
                fill="#FFA4A4"
              />
              <text
                x={x + 24}
                y={height - 15}
                textAnchor="middle"
                fontSize="13"
                fill="#94A3B8"
                fontWeight="700"
              >
                {item.month}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-[13px] font-bold text-[#64748B]">
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-[3px] bg-[#2196F3]" />
          Member Baru
        </span>

        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-[3px] bg-[#FFA4A4]" />
          Churn
        </span>
      </div>
    </div>
  );
}

function PieChart({ data }) {
  let start = 0;

  const gradient = data
    .map((item) => {
      const end = start + item.value;
      const part = `${item.color} ${start}% ${end}%`;
      start = end;
      return part;
    })
    .join(", ");

  return (
    <div className="flex flex-col items-center">
      <div
        className="h-[210px] w-[210px] rounded-full sm:h-[250px] sm:w-[250px]"
        style={{
          background: `conic-gradient(${gradient})`,
        }}
      />

      <div className="mt-6 grid w-full grid-cols-2 gap-x-4 gap-y-3 text-[13px] font-bold text-[#64748B] sm:text-[14px]">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <span
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span>
              {item.name}{" "}
              <b className="text-[#171C26]">{item.value}%</b>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TopProducts({ data }) {
  const maxRevenue = Math.max(...data.map((item) => item.revenue), 1);

  return (
    <div className="space-y-6">
      {data.map((item, index) => {
        const percent = Math.max((item.revenue / maxRevenue) * 100, 8);

        return (
          <div
            key={item.name}
            className="grid grid-cols-[42px_1fr_auto] items-center gap-3"
          >
            <div
              className="flex h-9 w-9 items-center justify-center rounded-full text-[15px] font-black text-white"
              style={{ backgroundColor: item.color }}
            >
              {index + 1}
            </div>

            <div className="min-w-0">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h4 className="truncate text-[15px] font-black text-[#171C26] sm:text-[16px]">
                  {item.name}
                </h4>
              </div>

              <div className="mt-2 h-3 overflow-hidden rounded-full bg-[#EEF2F6]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${percent}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>

              <p className="mt-1 text-[12px] font-semibold text-[#94A3B8]">
                {formatNumber(item.sold)} terjual
              </p>
            </div>

            <p className="whitespace-nowrap text-[14px] font-black text-[#171C26] sm:text-[16px]">
              {formatShortRupiah(item.revenue)}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function ReportCard({ title, subtitle, children, action }) {
  return (
    <section className="rounded-[22px] border border-[#E5E7EB] bg-white p-4 shadow-[0_2px_8px_rgba(15,23,42,0.08)] sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[16px] font-black text-[#171C26] sm:text-[18px]">
            {title}
          </h3>

          {subtitle && (
            <p className="mt-1 text-[13px] font-semibold text-[#94A3B8]">
              {subtitle}
            </p>
          )}
        </div>

        {action}
      </div>

      {children}
    </section>
  );
}

export default function AdminReportPage() {
  const [report, setReport] = useState(dummyReport);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadReport() {
      setLoading(true);

      const data = await getReportData();

      if (mounted) {
        setReport({
          ...dummyReport,
          ...data,
          summary: {
            ...dummyReport.summary,
            ...(data?.summary || {}),
          },
        });
        setLoading(false);
      }
    }

    loadReport();

    function handleUpdate() {
      loadReport();
    }

    window.addEventListener("mejiku-products-updated", handleUpdate);
    window.addEventListener("mejiku-members-updated", handleUpdate);
    window.addEventListener("mejiku-orders-updated", handleUpdate);

    return () => {
      mounted = false;
      window.removeEventListener("mejiku-products-updated", handleUpdate);
      window.removeEventListener("mejiku-members-updated", handleUpdate);
      window.removeEventListener("mejiku-orders-updated", handleUpdate);
    };
  }, []);

  const summary = report.summary || dummyReport.summary;

  return (
    <AdminLayout>
      <div className="mx-auto w-full max-w-[1280px] px-3 pb-10 sm:px-5 lg:px-7">
        {loading && (
          <div className="mb-4 rounded-[16px] border border-[#E5E7EB] bg-white px-4 py-3 text-[13px] font-bold text-[#64748B]">
            Memuat data laporan...
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <SummaryCard
            icon={<DollarSign size={24} />}
            value={formatShortRupiah(summary.revenue)}
            label="Total Pendapatan"
            growth={summary.revenueGrowth}
          />

          <SummaryCard
            icon={<ShoppingCart size={24} />}
            value={formatNumber(summary.orders)}
            label="Total Order"
            growth={summary.orderGrowth}
          />

          <SummaryCard
            icon={<Users size={24} />}
            value={formatNumber(summary.newMembers)}
            label="Member Baru"
            growth={summary.memberGrowth}
          />

          <SummaryCard
            icon={<BarChart3 size={24} />}
            value={`${summary.churnRate}%`}
            label="Churn Rate"
            growth={summary.churnGrowth}
          />
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-2">
          <ReportCard
            title="Pendapatan Bulanan"
            subtitle="Jan - Jun 2026"
            action={<ExportButton />}
          >
            <LineChart data={report.monthlyRevenue || dummyReport.monthlyRevenue} />
          </ReportCard>

          <ReportCard
            title="Pertumbuhan Member"
            subtitle="Member baru vs churn"
            action={<ExportButton />}
          >
            <BarChart data={report.memberGrowth || dummyReport.memberGrowth} />
          </ReportCard>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <ReportCard title="Distribusi Penjualan per Kategori">
            <PieChart data={report.categorySales || dummyReport.categorySales} />
          </ReportCard>

          <ReportCard
            title="Produk dengan Pendapatan Tertinggi"
            action={
              <button
                type="button"
                className="text-[13px] font-black text-[#009EFF] hover:underline"
              >
                Lihat Semua
              </button>
            }
          >
            <TopProducts data={report.topProducts || dummyReport.topProducts} />
          </ReportCard>
        </div>
      </div>
    </AdminLayout>
  );
}