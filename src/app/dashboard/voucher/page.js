"use client";

import { useEffect, useMemo, useState } from "react";
import { useProfile } from "@/app/hook/useProfile";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardTopbar from "@/components/layout/DashboardTopbar";
import {
  voucherCategories,
  voucherStatusTabs,
} from "@/data/dashboard/vouchers";
import {
  loadVouchers,
  saveSelectedCheckoutVoucher,
} from "@/lib/commerce/voucherStorage";

const ORANGE = "#FF7900";
const BLUE = "#10A7F7";
const SOFT_TEXT = "#9AA4B5";
const ICON_BASE = "/dashboard/voucher-icons";
const ICON_BACKUP_BASE = "/images/voucher-icons";

const summaryIconMap = {
  active: "icon-sparkle.png",
  used: "icon-check.png",
  expired: "icon-alarm.png",
};

const rupiah = (value) => `Rp ${Number(value || 0).toLocaleString("id-ID")}`;

function getProfileUser(profileResult) {
  return (
    profileResult?.profile ||
    profileResult?.user ||
    profileResult?.data || {
      nama: "Bunda Sari",
      role: "Pahlawan Cilik",
      poin: 0,
      avatar_url: "/dashboard/profile/avatar.png",
    }
  );
}

function splitVoucherTitle(voucher) {
  const highlight = voucher.highlight || "Voucher";
  const title = voucher.title || "Voucher Baru";

  if (!title.includes(highlight)) return { highlight, titleText: title };

  return {
    highlight,
    titleText: title.replace(highlight, "").trim(),
  };
}

function PngIcon({
  name = "icon-coupon.png",
  alt = "Icon",
  className = "h-6 w-6",
  wrapperClassName = "",
}) {
  const [src, setSrc] = useState(`${ICON_BASE}/${name}`);
  const [isHidden, setIsHidden] = useState(false);

  if (isHidden) {
    return (
      <span
        aria-hidden="true"
        className={`inline-block ${className} ${wrapperClassName}`}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`${className} ${wrapperClassName}`}
      draggable={false}
      loading="lazy"
      onError={() => {
        const backup = `${ICON_BACKUP_BASE}/${name}`;

        if (src !== backup) {
          setSrc(backup);
        } else {
          setIsHidden(true);
        }
      }}
    />
  );
}

function copyVoucherCode(code, setCopiedCode) {
  if (!code) return;

  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(code);
  }

  setCopiedCode(code);
  window.setTimeout(() => setCopiedCode(""), 1200);
}

function CategoryFilter({ activeCategory, setActiveCategory }) {
  return (
    <div className="mb-4 w-full overflow-x-auto overflow-y-hidden pb-2 pr-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex w-max flex-nowrap items-center gap-2.5">
        {voucherCategories.map((category) => {
          const isActive = activeCategory === category.value;

          return (
            <button
              key={category.value}
              type="button"
              onClick={() => setActiveCategory(category.value)}
              className="flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-5 text-[12px] font-black transition active:scale-[0.98] sm:h-11 sm:px-6 sm:text-[13px]"
              style={{
                background: isActive ? BLUE : "#FFFFFF",
                border: `1.5px solid ${isActive ? BLUE : "#E1E8F2"}`,
                color: isActive ? "#FFFFFF" : "#66758F",
                boxShadow: isActive
                  ? "0 10px 22px rgba(16, 167, 247, 0.16)"
                  : "0 4px 10px rgba(15, 23, 42, 0.03)",
              }}
            >
              {category.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SummaryCard({ iconName, amount, label, color }) {
  return (
    <div
      className="flex min-h-[92px] flex-col items-center justify-center rounded-[16px] bg-white px-2 text-center sm:min-h-[112px]"
      style={{
        border: "1.5px solid #D8DEE8",
        boxShadow: "0 10px 22px rgba(15, 23, 42, 0.025)",
      }}
    >
      <PngIcon
        name={iconName}
        alt={label}
        className="relative top-[4px] h-6 w-6 object-contain sm:top-[6px] sm:h-8 sm:w-8"
      />

      <p
        className="mt-2 text-[23px] font-black leading-none sm:text-[30px]"
        style={{ color }}
      >
        {amount}
      </p>

      <p
        className="mt-1 text-[11px] font-bold leading-tight sm:text-[13px]"
        style={{ color: SOFT_TEXT }}
      >
        {label}
      </p>
    </div>
  );
}

function SummaryCards({ counts }) {
  return (
    <section className="mb-4 grid grid-cols-3 gap-2.5 sm:gap-4">
      <SummaryCard
        iconName={summaryIconMap.active}
        amount={counts.active}
        label="Aktif"
        color={ORANGE}
      />

      <SummaryCard
        iconName={summaryIconMap.used}
        amount={counts.used}
        label="Digunakan"
        color="#22C55E"
      />

      <SummaryCard
        iconName={summaryIconMap.expired}
        amount={counts.expired}
        label="Kadaluarsa"
        color="#8F99A9"
      />
    </section>
  );
}

function StatusTabs({ activeStatus, setActiveStatus, counts }) {
  return (
    <div className="grid grid-cols-3 border-b border-[#EDF1F5]">
      {voucherStatusTabs.map((tab) => {
        const isActive = activeStatus === tab.value;

        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => setActiveStatus(tab.value)}
            className="relative flex h-[50px] items-center justify-center gap-1 text-[12px] font-black sm:h-[58px] sm:text-[14px]"
            style={{ color: isActive ? ORANGE : "#6B7280" }}
          >
            <span>{tab.label}</span>
            <span style={{ color: isActive ? ORANGE : "#A8B0BE" }}>
              {counts[tab.value]}
            </span>

            {isActive && (
              <span
                className="absolute bottom-[-1px] left-0 h-[3px] w-full"
                style={{ background: ORANGE }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

function ActiveVoucherCard({
  voucher,
  copiedCode,
  setCopiedCode,
  onUseVoucher,
}) {
  const { highlight, titleText } = splitVoucherTitle(voucher);

  return (
    <article
      className="relative flex flex-col gap-3 rounded-[18px] bg-white px-4 py-4 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
      style={{
        border: voucher.endingSoon ? "1.5px solid #FF858C" : "1px solid #EEF2F6",
        boxShadow: voucher.endingSoon
          ? "0 10px 24px rgba(255, 133, 140, 0.12)"
          : "0 10px 24px rgba(15, 23, 42, 0.035)",
      }}
    >
      <span
        className="absolute bottom-5 left-0 top-5 w-[5px] rounded-r-full"
        style={{ backgroundColor: voucher.accentColor || ORANGE }}
      />

      <div className="flex min-w-0 flex-1 items-center gap-3 pl-2 sm:pl-3">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full sm:h-14 sm:w-14"
          style={{ backgroundColor: voucher.accentColor || ORANGE }}
        >
          <PngIcon
            name={voucher.iconName}
            alt={voucher.title}
            className="h-7 w-7 object-contain sm:h-8 sm:w-8"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3
            className="line-clamp-2 text-[14px] font-black leading-snug sm:text-[16px]"
            style={{ color: "#3E4B5F" }}
          >
            <span
              className="font-black"
              style={{ color: voucher.accentColor || ORANGE }}
            >
              {highlight}
            </span>{" "}
            {titleText}
          </h3>

          <p className="mt-1 text-[11px] font-semibold text-[#7C8798] sm:text-[12px]">
            {voucher.description}
          </p>

          <p
            className="mt-1 text-[11px] font-black sm:text-[12px]"
            style={{ color: voucher.endingSoon ? "#F04444" : "#8A94A6" }}
          >
            Berlaku hingga {voucher.validUntil}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-2 pl-14 sm:w-[190px] sm:flex-col sm:items-end sm:justify-center sm:pl-0">
        <button
          type="button"
          onClick={() => copyVoucherCode(voucher.code, setCopiedCode)}
          className="flex h-9 items-center justify-center gap-1.5 rounded-[9px] bg-white px-3 text-[10px] font-black transition active:scale-[0.97] sm:text-[11px]"
          style={{ border: "1px solid #D7DDE8", color: "#111827" }}
        >
          <span>{copiedCode === voucher.code ? "TERSALIN" : voucher.code}</span>
          <PngIcon
            name="icon-copy.png"
            alt="Salin kode"
            className="h-3.5 w-3.5 object-contain"
          />
        </button>

        <button
          type="button"
          onClick={() => onUseVoucher(voucher)}
          className="h-9 rounded-full bg-[#009EFF] px-4 text-[11px] font-black text-white transition active:scale-[0.97]"
        >
          Pakai
        </button>
      </div>
    </article>
  );
}

function UsedVoucherCard({ voucher }) {
  return (
    <article className="flex items-center gap-3 rounded-[18px] border border-[#EEF2F6] bg-white px-4 py-4 shadow-sm sm:gap-4 sm:px-5">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F2F4F7] sm:h-14 sm:w-14">
        <PngIcon
          name={voucher.iconName}
          alt={voucher.title}
          className="h-7 w-7 object-contain sm:h-8 sm:w-8"
        />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 text-[14px] font-black text-[#111827] sm:text-[16px]">
          {voucher.title}
        </h3>
        <p className="mt-1 text-[12px] font-semibold text-[#9CA3AF]">
          Digunakan pada {voucher.usedDate || "-"}
        </p>
      </div>

      <div className="shrink-0 text-right">
        <p className="text-[11px] font-semibold text-[#9CA3AF]">Hemat</p>
        <p className="text-[13px] font-black text-[#35CB89] sm:text-[15px]">
          {rupiah(voucher.savings)}
        </p>
      </div>
    </article>
  );
}

function ExpiredVoucherCard({ voucher }) {
  return (
    <article className="flex items-center gap-3 rounded-[18px] border border-[#EEF2F6] bg-white px-4 py-4 opacity-60 shadow-sm sm:gap-4 sm:px-5">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F2F4F7] sm:h-14 sm:w-14">
        <PngIcon
          name={voucher.iconName}
          alt={voucher.title}
          className="h-7 w-7 object-contain sm:h-8 sm:w-8"
        />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 text-[14px] font-black text-[#667085] sm:text-[16px]">
          {voucher.title}
        </h3>
        <p className="mt-1 text-[12px] font-semibold text-[#AAB2C0]">
          Kadaluarsa: {voucher.expiredDate || voucher.validUntil}
        </p>
      </div>

      <span className="hidden shrink-0 rounded-full bg-[#F2F4F7] px-4 py-2 text-[12px] font-black text-[#98A2B3] sm:inline-flex">
        Kadaluarsa
      </span>
    </article>
  );
}

function EmptyState({ status }) {
  const message = {
    active: "Belum ada voucher aktif untuk kategori ini.",
    used: "Belum ada voucher yang digunakan untuk kategori ini.",
    expired: "Belum ada voucher kadaluarsa untuk kategori ini.",
  };

  return (
    <div className="flex min-h-[190px] flex-col items-center justify-center rounded-[20px] border border-dashed border-[#E5E7EB] bg-white px-5 text-center">
      <PngIcon
        name="icon-title-voucher.png"
        alt="Voucher kosong"
        className="mb-3 h-11 w-11 object-contain opacity-75"
      />

      <p className="text-[15px] font-black text-[#111827]">Voucher kosong</p>
      <p className="mt-1 text-[13px] font-semibold text-[#9AA4B5]">
        {message[status] || message.active}
      </p>
    </div>
  );
}

function VoucherList({
  vouchers,
  status,
  copiedCode,
  setCopiedCode,
  onUseVoucher,
}) {
  if (!vouchers.length) return <EmptyState status={status} />;

  return (
    <div className="space-y-3 sm:space-y-4">
      {vouchers.map((voucher) => {
        if (status === "used") {
          return <UsedVoucherCard key={voucher.id} voucher={voucher} />;
        }

        if (status === "expired") {
          return <ExpiredVoucherCard key={voucher.id} voucher={voucher} />;
        }

        return (
          <ActiveVoucherCard
            key={voucher.id}
            voucher={voucher}
            copiedCode={copiedCode}
            setCopiedCode={setCopiedCode}
            onUseVoucher={onUseVoucher}
          />
        );
      })}
    </div>
  );
}

function VoucherPanel({
  activeStatus,
  setActiveStatus,
  counts,
  vouchers,
  copiedCode,
  setCopiedCode,
  onUseVoucher,
}) {
  return (
    <section className="overflow-hidden rounded-[20px] border border-[#D9DEE8] bg-white shadow-[0_15px_34px_rgba(15,23,42,0.03)]">
      <StatusTabs
        activeStatus={activeStatus}
        setActiveStatus={setActiveStatus}
        counts={counts}
      />

      <div className="p-3 sm:p-5">
        <VoucherList
          vouchers={vouchers}
          status={activeStatus}
          copiedCode={copiedCode}
          setCopiedCode={setCopiedCode}
          onUseVoucher={onUseVoucher}
        />
      </div>
    </section>
  );
}

export default function VoucherPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("semua");
  const [activeStatus, setActiveStatus] = useState("active");
  const [vouchers, setVouchers] = useState([]);
  const [copiedCode, setCopiedCode] = useState("");
  const [toast, setToast] = useState("");

  const profileResult = useProfile();
  const user = getProfileUser(profileResult);

  useEffect(() => {
    let mounted = true;

    loadVouchers().then((items) => {
      if (mounted) setVouchers(items);
    });

    return () => {
      mounted = false;
    };
  }, []);

  const categoryVouchers = useMemo(() => {
    if (activeCategory === "semua") return vouchers;
    return vouchers.filter((voucher) => voucher.category === activeCategory);
  }, [activeCategory, vouchers]);

  const counts = useMemo(
    () => ({
      active: categoryVouchers.filter((voucher) => voucher.status === "active")
        .length,
      used: categoryVouchers.filter((voucher) => voucher.status === "used")
        .length,
      expired: categoryVouchers.filter((voucher) => voucher.status === "expired")
        .length,
    }),
    [categoryVouchers]
  );

  const visibleVouchers = useMemo(
    () => categoryVouchers.filter((voucher) => voucher.status === activeStatus),
    [activeStatus, categoryVouchers]
  );

  const handleUseVoucher = (voucher) => {
    saveSelectedCheckoutVoucher(voucher);
    setToast("Voucher dipilih. Voucher ini akan muncul di halaman pembayaran.");

    window.setTimeout(() => setToast(""), 1800);
  };

  return (
    <div className="min-h-screen bg-[#FFFCF7]">
      <DashboardSidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        user={user}
      />

      <DashboardTopbar open={sidebarOpen} setOpen={setSidebarOpen} user={user} />

      <main className="min-h-screen pt-[62px] lg:pl-[270px] lg:pt-[66px]">
        <div className="mx-auto w-full max-w-[1120px] px-4 pb-10 pt-3 sm:px-6 lg:px-8">
          <section className="mb-4">
            <div className="flex items-center gap-2.5">
              <PngIcon
                name="icon-title-voucher.png"
                alt="Voucher Saya"
                className="h-7 w-7 shrink-0 object-contain sm:h-9 sm:w-9"
              />

              <h1 className="text-[25px] font-black leading-tight text-[#111827] sm:text-[32px]">
                Voucher Bintangku
              </h1>
            </div>

            <p className="mt-1.5 text-[13px] font-semibold text-[#9AA4B5] sm:text-[15px]">
              Kelola dan gunakan voucher diskonmu saat berbelanja.
            </p>
          </section>

          {toast ? (
            <div className="mb-4 rounded-[16px] border border-[#BDEAFF] bg-[#EAF8FF] px-4 py-3 text-[12px] font-black text-[#0077C8]">
              {toast}
            </div>
          ) : null}

          <CategoryFilter
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />

          <SummaryCards counts={counts} />

          <VoucherPanel
            activeStatus={activeStatus}
            setActiveStatus={setActiveStatus}
            counts={counts}
            vouchers={visibleVouchers}
            copiedCode={copiedCode}
            setCopiedCode={setCopiedCode}
            onUseVoucher={handleUseVoucher}
          />
        </div>
      </main>
    </div>
  );
}