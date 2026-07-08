"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useProfile } from "@/app/hook/useProfile";

import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardTopbar from "@/components/layout/DashboardTopbar";
import { defaultBuyer, getBuyer, saveBuyer } from "@/lib/commerce/commerceApi";

export default function EditLokasiPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [buyer, setBuyer] = useState(defaultBuyer);
  const [saving, setSaving] = useState(false);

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
    setBuyer(getBuyer());
  }, []);

  const handleChange = (field, value) => {
    setBuyer((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = (event) => {
    event.preventDefault();

    setSaving(true);
    saveBuyer(buyer);

    window.setTimeout(() => {
      router.push(`/dashboard/katalog/${slug}/pembayaran`);
    }, 200);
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
        <div className="mx-auto w-full max-w-[760px] px-4 pb-10 pt-3 sm:px-6 lg:px-8">
          <div className="mb-4 border-b border-[#EEF2F6] pb-3">
            <button
              type="button"
              onClick={() =>
                router.push(`/dashboard/katalog/${slug}/pembayaran`)
              }
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition active:scale-[0.98]"
              aria-label="Kembali"
            >
              <img
                src="/dashboard/icons/back.png"
                alt="Kembali"
                className="h-5 w-5 object-contain"
              />
            </button>
          </div>

          <form
            onSubmit={handleSave}
            className="rounded-[20px] border border-[#E5E7EB] bg-white p-4 shadow-sm sm:p-6"
          >
            <h1 className="mb-5 text-[17px] font-black uppercase text-[#FF5C00] sm:text-[19px]">
              Informasi Penerima
            </h1>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <InputField
                label="Email"
                type="email"
                value={buyer.email}
                onChange={(value) => handleChange("email", value)}
                placeholder="sari.wahyuni@gmail.com"
              />

              <InputField
                label="Nama Lengkap"
                type="text"
                value={buyer.name}
                onChange={(value) => handleChange("name", value)}
                placeholder="Sari Wahyuni"
              />

              <InputField
                label="No. Telepon"
                type="tel"
                value={buyer.phone}
                onChange={(value) => handleChange("phone", value)}
                placeholder="081234567890"
              />

              <InputField
                label="Detail Alamat"
                type="text"
                value={buyer.detailAddress}
                onChange={(value) => handleChange("detailAddress", value)}
                placeholder="Perumahan Warna Warni"
              />

              <div className="sm:col-span-2">
                <label className="mb-1 block text-[13px] font-semibold text-[#4B5563]">
                  Alamat
                </label>

                <textarea
                  value={buyer.address || ""}
                  onChange={(e) => handleChange("address", e.target.value)}
                  placeholder="Alamat lengkap"
                  rows={4}
                  className="w-full resize-none rounded-[10px] border border-[#E5E7EB] px-3 py-2 text-[13px] outline-none placeholder:text-[#A3AAB8] focus:border-[#009EFF]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="mt-5 h-12 w-full rounded-[10px] bg-[#009EFF] text-[13px] font-black text-white transition active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-[#B7DDF5] sm:text-[14px]"
            >
              {saving ? "Menyimpan..." : "Simpan"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

function InputField({ label, type, value, onChange, placeholder }) {
  return (
    <div>
      <label className="mb-1 block text-[13px] font-semibold text-[#4B5563]">
        {label}
      </label>

      <input
        type={type}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-[10px] border border-[#E5E7EB] px-3 text-[13px] outline-none placeholder:text-[#A3AAB8] focus:border-[#009EFF]"
      />
    </div>
  );
}