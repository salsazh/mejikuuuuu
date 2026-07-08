"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "@/app/hook/useProfile";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardTopbar from "@/components/layout/DashboardTopbar";
import {
  voucherCategories,
  voucherStatusTabs,
} from "@/data/dashboard/vouchers";
import { loadVouchers } from "@/lib/commerce/voucherStorage";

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
  className = "h-8 w-8",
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
    <div className="mb-5 w-full overflow-x-auto overflow-y-hidden pb-1 sm:mb-7">
      <div className="flex w-max flex-nowrap items-center gap-3 sm:gap-4">
        {voucherCategories.map((category) => {
          const isActive = activeCategory === category.value;

          return (
            <button
              key={category.value}
              type="button"
              onClick={() => setActiveCategory(category.value)}
              className="flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-5 text-[12px] font-extrabold leading-none transition duration-200 active:scale-[0.98] sm:h-10 sm:px-7 sm:text-[14px] lg:h-11 lg:text-[15px]"
              style={{
                background: isActive ? BLUE : "#FFFFFF",
                border: `1.5px solid ${isActive ? BLUE : "#E1E8F2"}`,
                color: isActive ? "#FFFFFF" : "#66758F",
                boxShadow: isActive
                  ? "0 12px 25px rgba(16, 167, 247, 0.18)"
                  : "none",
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
      className="flex h-[118px] flex-col items-center justify-center rounded-[16px] bg-white px-2 text-center sm:h-[148px] sm:rounded-[20px] lg:h-[162px]"
      style={{
        border: "1.5px solid #D8DEE8",
        boxShadow: "0 12px 26px rgba(15, 23, 42, 0.025)",
      }}
    >
      <PngIcon
        name={iconName}
        alt={label}
        className="h-8 w-8 object-contain sm:h-11 sm:w-11 lg:h-12 lg:w-12"
      />

      <p
        className="mt-2 text-[28px] font-black leading-none sm:text-[34px] lg:text-[38px]"
        style={{ color }}
      >
        {amount}
      </p>

      <p
        className="mt-2 text-[12px] font-bold leading-tight sm:text-[14px] lg:text-[15px]"
        style={{ color: SOFT_TEXT }}
      >
        {label}
      </p>
    </div>
  );
}

function SummaryCards({ counts }) {
  return (
    <section className="mb-4 grid grid-cols-3 gap-2.5 sm:mb-5 sm:gap-5 lg:gap-6">
      <SummaryCard
        iconName={summaryIconMap.active}
        amount={counts.active}
        label="Voucher Aktif"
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
    <div
      className="grid grid-cols-3"
      style={{ borderBottom: "1px solid #EDF1F5" }}
    >
      {voucherStatusTabs.map((tab) => {
        const isActive = activeStatus === tab.value;

        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => setActiveStatus(tab.value)}
            className="relative flex h-[54px] items-center justify-center gap-1.5 text-[13px] font-black sm:h-[66px] sm:gap-2 sm:text-[17px] lg:h-[74px] lg:text-[20px]"
            style={{ color: isActive ? ORANGE : "#6B7280" }}
          >
            <span>{tab.label}</span>
            <span style={{ color: isActive ? ORANGE : "#A8B0BE" }}>
              {counts[tab.value]}
            </span>

            {isActive && (
              <span
                className="absolute bottom-[-1px] left-0 h-[3px] w-full sm:h-1"
                style={{ background: ORANGE }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

function ActiveVoucherCard({ voucher, copiedCode, setCopiedCode }) {
  const { highlight, titleText } = splitVoucherTitle(voucher);

  return (
    <article
      className="relative flex min-h-[112px] flex-col gap-3 rounded-[18px] bg-white px-4 py-4 sm:min-h-[116px] sm:flex-row sm:items-center sm:gap-5 sm:px-6 lg:px-7"
      style={{
        border: voucher.endingSoon ? "2px solid #FF858C" : "1px solid #EEF2F6",
        boxShadow: voucher.endingSoon
          ? "0 10px 28px rgba(255, 133, 140, 0.12)"
          : "0 10px 28px rgba(15, 23, 42, 0.035)",
      }}
    >
      <span
        className="absolute bottom-5 left-0 top-5 w-[6px] rounded-r-full"
        style={{ backgroundColor: voucher.accentColor || ORANGE }}
      />

      <div className="flex min-w-0 flex-1 items-center gap-4 pl-2 sm:gap-5 sm:pl-4">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full sm:h-[70px] sm:w-[70px] lg:h-[76px] lg:w-[76px]"
          style={{ backgroundColor: voucher.accentColor || ORANGE }}
        >
          <PngIcon
            name={voucher.iconName}
            alt={voucher.title}
            className="h-9 w-9 object-contain sm:h-11 sm:w-11"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3
            className="line-clamp-2 text-[14px] font-extrabold leading-snug sm:text-[16px] lg:text-[18px]"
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

          <p
            className="mt-1 text-[11px] font-bold sm:text-[12.5px] lg:text-[13.5px]"
            style={{ color: "#7C8798" }}
          >
            {voucher.description}
          </p>

          <div
            className="mt-1 flex flex-wrap items-center gap-1 text-[11px] font-black sm:text-[12px] lg:text-[12.5px]"
            style={{ color: voucher.endingSoon ? "#F04444" : "#8A94A6" }}
          >
            <span>◷</span>
            <span>
              {voucher.endingSoon
                ? `Berakhir ${voucher.validUntil}!`
                : `Berlaku hingga ${voucher.validUntil}`}
            </span>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-3 pl-16 sm:w-[162px] sm:flex-col sm:items-end sm:justify-center sm:pl-0 lg:w-[185px]">
        <button
          type="button"
          onClick={() => copyVoucherCode(voucher.code, setCopiedCode)}
          className="flex h-9 items-center justify-center gap-2 rounded-[9px] bg-white px-3 text-[10px] font-black transition hover:bg-[#FFF7EF] active:scale-[0.97] sm:h-10 sm:px-4 sm:text-[12px]"
          style={{ border: "1px solid #D7DDE8", color: "#111827" }}
        >
          <span>{copiedCode === voucher.code ? "TERSALIN" : voucher.code}</span>

          <PngIcon
            name="icon-copy.png"
            alt="Salin kode"
            className="h-4 w-4 object-contain"
          />
        </button>

        <span
          className="text-[10px] font-bold sm:text-[12px]"
          style={{ color: "#9CA3AF" }}
        >
          {voucher.source}
        </span>
      </div>
    </article>
  );
}

function UsedVoucherCard({ voucher }) {
  return (
    <article
      className="flex min-h-[132px] items-center rounded-[22px] bg-white px-5 py-5 sm:min-h-[155px] sm:px-7 lg:min-h-[164px] lg:px-8"
      style={{
        border: "1px solid #EEF2F6",
        boxShadow: "0 12px 30px rgba(15, 23, 42, 0.055)",
      }}
    >
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#F2F4F7] sm:h-[88px] sm:w-[88px] lg:h-[96px] lg:w-[96px]">
        <PngIcon
          name={voucher.iconName}
          alt={voucher.title}
          className="h-11 w-11 object-contain sm:h-14 sm:w-14 lg:h-16 lg:w-16"
        />
      </div>

      <div className="ml-4 min-w-0 flex-1 sm:ml-7 lg:ml-8">
        <h3
          className="line-clamp-2 text-[18px] font-black leading-tight sm:text-[27px] lg:text-[32px]"
          style={{ color: "#111827" }}
        >
          {voucher.title}
        </h3>

        <p
          className="mt-2 text-[13px] font-semibold sm:text-[20px] lg:text-[23px]"
          style={{ color: "#9CA3AF" }}
        >
          Digunakan pada {voucher.usedDate}
        </p>
      </div>

      <div className="ml-3 shrink-0 text-right sm:ml-5">
        <p
          className="text-[13px] font-semibold sm:text-[20px] lg:text-[22px]"
          style={{ color: "#9CA3AF" }}
        >
          Hemat
        </p>

        <p
          className="mt-1 text-[16px] font-black sm:text-[27px] lg:text-[32px]"
          style={{ color: "#35CB89" }}
        >
          {rupiah(voucher.savings)}
        </p>
      </div>
    </article>
  );
}

function ExpiredVoucherCard({ voucher }) {
  return (
    <article
      className="flex min-h-[132px] items-center rounded-[22px] bg-white px-5 py-5 opacity-55 sm:min-h-[155px] sm:px-7 lg:min-h-[164px] lg:px-8"
      style={{
        border: "1px solid #EEF2F6",
        boxShadow: "0 12px 30px rgba(15, 23, 42, 0.045)",
      }}
    >
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#F2F4F7] sm:h-[88px] sm:w-[88px] lg:h-[96px] lg:w-[96px]">
        <PngIcon
          name={voucher.iconName}
          alt={voucher.title}
          className="h-11 w-11 object-contain sm:h-14 sm:w-14 lg:h-16 lg:w-16"
        />
      </div>

      <div className="ml-4 min-w-0 flex-1 sm:ml-7 lg:ml-8">
        <h3
          className="line-clamp-2 text-[18px] font-black leading-tight sm:text-[27px] lg:text-[32px]"
          style={{ color: "#667085" }}
        >
          {voucher.title}
        </h3>

        <p
          className="mt-2 text-[13px] font-semibold sm:text-[20px] lg:text-[23px]"
          style={{ color: "#AAB2C0" }}
        >
          Kadaluarsa: {voucher.expiredDate || voucher.validUntil}
        </p>
      </div>

      <div className="ml-3 hidden shrink-0 sm:block">
        <span
          className="rounded-full px-7 py-3 text-[16px] font-black lg:px-9 lg:py-4 lg:text-[22px]"
          style={{ background: "#F2F4F7", color: "#98A2B3" }}
        >
          Kadaluarsa
        </span>
      </div>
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
    <div
      className="flex min-h-[210px] flex-col items-center justify-center rounded-[22px] bg-white px-5 text-center"
      style={{ border: "1.5px dashed #E5E7EB" }}
    >
      <PngIcon
        name="icon-title-voucher.png"
        alt="Voucher kosong"
        className="mb-3 h-14 w-14 object-contain opacity-75"
      />

      <p className="text-[15px] font-black" style={{ color: "#111827" }}>
        Voucher kosong
      </p>

      <p
        className="mt-1 text-[13px] font-semibold"
        style={{ color: SOFT_TEXT }}
      >
        {message[status] || message.active}
      </p>
    </div>
  );
}

function VoucherList({ vouchers, status, copiedCode, setCopiedCode }) {
  if (!vouchers.length) return <EmptyState status={status} />;

  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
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
}) {
  return (
    <section
      className="overflow-hidden rounded-[18px] bg-white sm:rounded-[22px] lg:rounded-[26px]"
      style={{
        border: "1.5px solid #D9DEE8",
        boxShadow: "0 15px 36px rgba(15, 23, 42, 0.035)",
      }}
    >
      <StatusTabs
        activeStatus={activeStatus}
        setActiveStatus={setActiveStatus}
        counts={counts}
      />

      <div className="p-3 sm:p-5 lg:p-7">
        <VoucherList
          vouchers={vouchers}
          status={activeStatus}
          copiedCode={copiedCode}
          setCopiedCode={setCopiedCode}
        />
      </div>
    </section>
  );
}

function VoucherRewardBanner() {
  const router = useRouter();

  return (
    <section
      className="mt-5 flex items-center gap-3 rounded-[18px] px-4 py-4 sm:mt-7 sm:gap-4 sm:rounded-[22px] sm:px-6 sm:py-5 lg:gap-5 lg:px-8"
      style={{
        background: "#FFF0DE",
        boxShadow: "0 12px 30px rgba(248, 112, 24, 0.08)",
      }}
    >
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full sm:h-12 sm:w-12 lg:h-14 lg:w-14"
        style={{ background: ORANGE }}
      >
        <PngIcon
          name="icon-tag.png"
          alt="Voucher"
          className="h-6 w-6 object-contain sm:h-7 sm:w-7 lg:h-8 lg:w-8"
        />
      </div>

      <div className="min-w-0 flex-1">
        <h2
          className="text-[14px] font-black leading-tight sm:text-[20px] lg:text-[23px]"
          style={{ color: "#111827" }}
        >
          Ingin lebih banyak voucher?
        </h2>

        <p
          className="mt-1 text-[11px] font-semibold leading-snug sm:text-[14px] lg:text-[16px]"
          style={{ color: "#A5AFBF" }}
        >
          Kumpulkan bintang dari pembelian & aktivitas, lalu tukar di halaman
          Reward.
        </p>
      </div>

      <button
        type="button"
        onClick={() => router.push("/dashboard/rewards")}
        className="flex h-9 shrink-0 items-center gap-1 rounded-full px-3 text-[10px] font-black text-white transition hover:brightness-105 active:scale-[0.98] sm:h-11 sm:gap-2 sm:px-5 sm:text-[13px] lg:h-12 lg:px-7 lg:text-[14px]"
        style={{
          background: ORANGE,
          boxShadow: "0 12px 24px rgba(255, 121, 0, 0.22)",
        }}
      >
        <span className="hidden sm:inline">Tukar Bintang</span>
        <span className="sm:hidden">Tukar</span>
        <span className="text-[16px] sm:text-[19px] lg:text-[20px]">›</span>
      </button>
    </section>
  );
}

export default function VoucherPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("semua");
  const [activeStatus, setActiveStatus] = useState("active");
  const [vouchers, setVouchers] = useState([]);
  const [copiedCode, setCopiedCode] = useState("");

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
      expired: categoryVouchers.filter(
        (voucher) => voucher.status === "expired"
      ).length,
    }),
    [categoryVouchers]
  );

  const visibleVouchers = useMemo(
    () => categoryVouchers.filter((voucher) => voucher.status === activeStatus),
    [activeStatus, categoryVouchers]
  );

  return (
    <div className="min-h-screen" style={{ background: "#FFFCF7" }}>
      <DashboardSidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        user={user}
      />
      <DashboardTopbar open={sidebarOpen} setOpen={setSidebarOpen} user={user} />

      <main className="min-h-screen pt-[108px] sm:pt-[112px] md:pt-[116px] lg:pl-[270px] lg:pt-[110px]">
        <div className="mx-auto w-full max-w-[1120px] px-4 pb-9 pt-3 sm:px-6 sm:pb-12 sm:pt-4 lg:px-8 lg:pt-5">
          <section className="mb-5 sm:mb-6">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <PngIcon
                name="icon-title-voucher.png"
                alt="Voucher Saya"
                className="h-8 w-8 shrink-0 object-contain sm:h-10 sm:w-10"
              />

              <h1
                className="text-[30px] font-black leading-tight sm:text-[38px] lg:text-[42px]"
                style={{ color: "#111827" }}
              >
                Voucher Saya
              </h1>
            </div>

            <p
              className="mt-2 text-[14px] font-semibold sm:text-[19px] lg:text-[20px]"
              style={{ color: SOFT_TEXT }}
            >
              Kelola dan gunakan voucher diskonmu saat berbelanja.
            </p>
          </section>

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
          />

          <VoucherRewardBanner />
        </div>
      </main>
    </div>
  );
}