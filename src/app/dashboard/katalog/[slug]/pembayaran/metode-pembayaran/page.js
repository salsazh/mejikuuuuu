"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useProfile } from "@/app/hook/useProfile";

import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardTopbar from "@/components/layout/DashboardTopbar";
import {
  getSelectedPaymentMethod,
  paymentGroups,
  saveSelectedPaymentMethod,
} from "@/lib/commerce/commerceApi";

export default function MetodePembayaranPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [draftMethod, setDraftMethod] = useState(null);

  const params = useParams();
  const router = useRouter();

  const profileResult = useProfile();

  const user =
    profileResult?.profile ||
    profileResult?.user ||
    profileResult?.data ||
    {};

  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;

  useEffect(() => {
    setDraftMethod(getSelectedPaymentMethod());
  }, []);

  const handleConfirm = () => {
    if (!draftMethod) return;

    saveSelectedPaymentMethod(draftMethod);
    router.push(`/dashboard/katalog/${slug}/pembayaran`);
  };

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

      <main className="min-h-screen pt-[64px] lg:pl-[270px] lg:pt-[68px]">
        <div className="mx-auto w-full max-w-[920px] px-4 pb-10 pt-3 sm:px-6 lg:px-8">
          <div className="mb-3">
            <button
              type="button"
              onClick={() =>
                router.push(`/dashboard/katalog/${slug}/pembayaran`)
              }
              className="
                flex h-10 w-10 items-center justify-center
                rounded-full bg-white
                shadow-sm transition active:scale-[0.98]
              "
              aria-label="Kembali"
            >
              <img
                src="/dashboard/icons/back.png"
                alt="Kembali"
                className="h-5 w-5 object-contain"
              />
            </button>
          </div>

          <section className="overflow-hidden rounded-[22px] border border-[#E5E7EB] bg-white shadow-sm">
            <div className="border-b border-[#EEF2F6] px-4 py-4 sm:px-6">
              <h1 className="text-[18px] font-black leading-tight text-[#46544D] sm:text-[22px]">
                Pilih Metode Pembayaran
              </h1>

              <p className="mt-1 text-[12px] font-semibold text-[#9CA3AF] sm:text-[13px]">
                Pilih satu metode, lalu klik konfirmasi.
              </p>
            </div>

            <div className="max-h-none overflow-y-visible px-4 py-3 sm:px-6 lg:max-h-[68vh] lg:overflow-y-auto">
              {paymentGroups.map((group) => (
                <section
                  key={group.title}
                  className="border-b border-[#E5E7EB] py-4 first:pt-1 last:border-b-0 last:pb-2"
                >
                  <h2 className="mb-3 text-[12px] font-black uppercase tracking-wide text-[#9CA3AF]">
                    {group.title}
                  </h2>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                    {group.methods.map((method) => {
                      const active = draftMethod?.id === method.id;

                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setDraftMethod(method)}
                          className={`
                            flex h-14 w-full items-center justify-center
                            rounded-[13px] border bg-white px-3
                            transition active:scale-[0.98]
                            sm:h-16
                            ${
                              active
                                ? "border-[#009EFF] bg-[#EAF8FF] ring-2 ring-[#BDEAFF]"
                                : "border-[#E5E7EB] hover:border-[#009EFF]"
                            }
                          `}
                        >
                          <PaymentLogo method={method} />
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>

            <div className="border-t border-[#EEF2F6] bg-white px-4 pb-5 pt-3 sm:px-6">
              <button
                type="button"
                onClick={handleConfirm}
                disabled={!draftMethod}
                className="
                  h-12 w-full rounded-full
                  bg-[#009EFF]
                  text-[13px] font-black text-white
                  transition active:scale-[0.99]
                  disabled:cursor-not-allowed disabled:bg-[#B7DDF5]
                  sm:text-[14px]
                "
              >
                Konfirmasi Metode Pembayaran
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function PaymentLogo({ method }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <span className="line-clamp-1 text-center text-[12px] font-black text-[#173B75] sm:text-[13px]">
        {method.name}
      </span>
    );
  }

  return (
    <img
      src={method.image}
      alt={method.name}
      draggable={false}
      onError={() => setError(true)}
      className="block h-7 w-full max-w-[120px] select-none object-contain sm:h-8 sm:max-w-[135px]"
    />
  );
}