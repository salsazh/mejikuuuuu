"use client";

import Link from "next/link";
import { useState } from "react";
import { formatRupiah } from "@/lib/commerce/commerceApi";

const statusStyle = {
  selesai: {
    label: "Selesai",
    icon: "/dashboard/icons/selesai.png",
    fallbackIcon: "/icons/selesai.png",
    className: "bg-[#DCFCE7] text-[#16A34A]",
  },
  dikirim: {
    label: "Diproses",
    icon: "/dashboard/icons/diproses.png",
    fallbackIcon: "/icons/diproses.png",
    className: "bg-[#FEF3C7] text-[#F97316]",
  },
  diproses: {
    label: "Diproses",
    icon: "/dashboard/icons/diproses.png",
    fallbackIcon: "/icons/diproses.png",
    className: "bg-[#FEF3C7] text-[#F97316]",
  },
  dibatalkan: {
    label: "Dibatalkan",
    icon: "/dashboard/icons/dibatalkan.png",
    fallbackIcon: "/icons/dibatalkan.png",
    className: "bg-[#FEE2E2] text-[#DC2626]",
  },
};

export default function TransactionCard({ transaction }) {
  const [open, setOpen] = useState(false);
  const status = statusStyle[transaction.status] || statusStyle.diproses;

  const handleIconError = (event, fallbackIcon) => {
    if (event.currentTarget.src.includes(fallbackIcon)) {
      event.currentTarget.style.display = "none";
      return;
    }

    event.currentTarget.src = fallbackIcon;
  };

  return (
    <article className="overflow-hidden rounded-[18px] border border-[#E5E7EB] bg-white shadow-sm sm:rounded-[22px]">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex w-full flex-col gap-4 p-4 text-left sm:flex-row sm:items-center sm:justify-between sm:p-5 sm:pr-8 lg:pr-10"
      >
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[12px] border border-[#EEF2F6] bg-white p-2">
            <img
              src={transaction.productImage || "/dashboard/products/product-2.png"}
              alt={transaction.productName || "Produk"}
              onError={(event) => {
                event.currentTarget.src = "/dashboard/products/product-2.png";
              }}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-center">
            <h2 className="line-clamp-1 text-[14px] font-black leading-tight text-[#111827] sm:text-[16px]">
              {transaction.productName}
            </h2>

            <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px] font-bold leading-none text-[#9CA3AF] sm:text-[13px]">
              <span className="leading-none">{transaction.id}</span>
              <span className="leading-none">·</span>
              <span className="leading-none">{transaction.orderDate}</span>
              <span className="leading-none">·</span>

              <span className="inline-flex items-center gap-1 leading-none text-[#FF7900]">
                <img
                  src="/dashboard/icons/bintang.png"
                  alt="Bintang"
                  onError={(event) => {
                    handleIconError(event, "/icons/bintang.png");
                  }}
                  className="h-4 w-4 shrink-0 object-contain"
                />
                <span className="leading-none">
                  +{transaction.rewardStars}
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:shrink-0 sm:justify-end sm:gap-6 lg:gap-8">
          <div className="w-[110px] shrink-0 text-left sm:w-[135px] sm:text-right">
            <p className="whitespace-nowrap text-[16px] font-black leading-tight text-[#111827] sm:text-[18px]">
              {formatRupiah(transaction.total)}
            </p>

            <p className="mt-2 whitespace-nowrap text-[12px] font-bold leading-none text-[#9CA3AF] sm:text-[13px]">
              {transaction.paymentMethod}
            </p>
          </div>

          <span
            className={`inline-flex min-w-[116px] shrink-0 items-center justify-center gap-2 rounded-full px-3 py-2 text-[12px] font-black leading-none sm:min-w-[128px] sm:px-4 sm:text-[13px] ${status.className}`}
          >
            <img
              src={status.icon}
              alt={status.label}
              onError={(event) => {
                handleIconError(event, status.fallbackIcon);
              }}
              className="h-4 w-4 shrink-0 object-contain"
            />

            <span className="leading-none">{status.label}</span>
          </span>

          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
            <img
              src={
                open
                  ? "/dashboard/icons/chevron-up.png"
                  : "/dashboard/icons/chevron-down.png"
              }
              alt={open ? "Tutup detail" : "Buka detail"}
              onError={(event) => {
                handleIconError(
                  event,
                  open ? "/icons/chevron-up.png" : "/icons/chevron-down.png"
                );
              }}
              className="h-4 w-4 object-contain"
            />
          </span>
        </div>
      </button>

      {open ? (
        <div className="border-t border-dashed border-[#E5E7EB] px-4 pb-5 pt-5 sm:px-5">
          <p className="mb-5 text-[14px] font-black uppercase tracking-wide text-[#9CA3AF]">
            Detail Produk
          </p>

          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[12px] border border-[#EEF2F6] bg-white p-2">
                <img
                  src={
                    transaction.productImage ||
                    "/dashboard/products/product-2.png"
                  }
                  alt={transaction.productName || "Produk"}
                  onError={(event) => {
                    event.currentTarget.src = "/dashboard/products/product-2.png";
                  }}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex min-w-0 flex-col justify-center">
                <h3 className="text-[15px] font-black leading-tight text-[#111827] sm:text-[16px]">
                  {transaction.productName}
                </h3>

                <p className="mt-1 text-[13px] font-bold leading-none text-[#9CA3AF]">
                  Qty: {transaction.qty}
                </p>
              </div>
            </div>

            <p className="text-[18px] font-black text-[#111827]">
              {formatRupiah(transaction.subtotal)}
            </p>
          </div>

          <div className="space-y-3 border-y border-dashed border-[#E5E7EB] py-4 text-[13px] font-semibold text-[#4B5563] sm:text-[14px]">
            <div className="flex items-center justify-between gap-4">
              <span>Subtotal</span>
              <span>{formatRupiah(transaction.subtotal)}</span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span>Diskon</span>
              <span className="text-[#009EFF]">
                - {formatRupiah(transaction.discount || 0)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span>Biaya Keamanan</span>
              <span>{formatRupiah(transaction.securityFee || 0)}</span>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2 text-[15px] font-black text-[#111827]">
              <span>Total Bayar</span>
              <span>{formatRupiah(transaction.total)}</span>
            </div>

            {transaction.status !== "dibatalkan" ? (
              <div className="flex items-center justify-between gap-4 text-[#FF7900]">
                <span>Bintang Diperoleh</span>

                <span className="inline-flex items-center gap-1 leading-none">
                  <span className="leading-none">
                    +{transaction.rewardStars}
                  </span>
                  <img
                    src="/dashboard/icons/bintang.png"
                    alt="Bintang"
                    onError={(event) => {
                      handleIconError(event, "/icons/bintang.png");
                    }}
                    className="h-5 w-5 shrink-0 object-contain"
                  />
                </span>
              </div>
            ) : null}
          </div>

          <div className="mt-5 flex items-center gap-3 text-[13px] font-semibold leading-none text-[#6B7280] sm:text-[14px]">
            <img
              src="/icons/box.png"
              alt="Alamat"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
              className="h-5 w-5 shrink-0 object-contain"
            />

            <span className="leading-none">{transaction.address || "-"}</span>
          </div>

          {transaction.status === "selesai" ? (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Link
                href={`/dashboard/katalog/${transaction.productSlug}/pembayaran`}
                className="rounded-full bg-[#FF7900] px-6 py-3 text-center text-[14px] font-black text-white transition hover:bg-[#E66D00]"
              >
                Beli Lagi
              </Link>

              <Link
                href={`/dashboard/ulasan/${transaction.id}`}
                className="rounded-full border border-[#E5E7EB] px-6 py-3 text-center text-[14px] font-black text-[#374151] transition hover:bg-[#F9FAFB]"
              >
                Tulis Ulasan
              </Link>
            </div>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}