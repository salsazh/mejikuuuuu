"use client";

import { useEffect, useMemo, useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import {
  createAdminOfflineClaim,
  getAdminOfflineClaims,
} from "@/lib/admin/adminOfflineClaimApi";
import {
  formatNumber,
  getOfflineClaimStats,
} from "@/lib/admin/adminOfflineClaimData";
import {
  CheckCircle2,
  Clock,
  Download,
  Search,
  Store,
  Ticket,
  X,
  XCircle,
} from "lucide-react";

const emptyForm = {
  storeName: "",
  code: "",
  stars: "",
  bonusPercent: "",
  validUntil: "",
};

export default function AdminOfflineClaimPage() {
  const [claims, setClaims] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [latestClaim, setLatestClaim] = useState(null);
  const [popup, setPopup] = useState(null);

  const loadClaims = async () => {
    setLoading(true);
    const result = await getAdminOfflineClaims();
    setClaims(result);
    setLoading(false);
  };

  useEffect(() => {
    loadClaims();

    const syncClaims = () => {
      loadClaims();
    };

    window.addEventListener("storage", syncClaims);
    window.addEventListener("mejiku-admin-offline-claims-updated", syncClaims);

    return () => {
      window.removeEventListener("storage", syncClaims);
      window.removeEventListener(
        "mejiku-admin-offline-claims-updated",
        syncClaims
      );
    };
  }, []);

  const stats = useMemo(() => getOfflineClaimStats(claims), [claims]);

  const filteredClaims = useMemo(() => {
    const cleanKeyword = keyword.trim().toLowerCase();

    return claims.filter((item) => {
      return (
        item.id.toLowerCase().includes(cleanKeyword) ||
        item.code.toLowerCase().includes(cleanKeyword) ||
        item.storeName.toLowerCase().includes(cleanKeyword) ||
        item.status.toLowerCase().includes(cleanKeyword)
      );
    });
  }, [claims, keyword]);

  const handleSaveClaim = async (payload) => {
    try {
      const result = await createAdminOfflineClaim(payload);
      await loadClaims();

      const savedClaim = Array.isArray(result) ? result[0] : payload;
      setLatestClaim(savedClaim);

      setPopup({
        type: "success",
        title: "Berhasil menyimpan Data!",
        message: "Kode klaim offline berhasil dibuat.",
      });
    } catch {
      setPopup({
        type: "error",
        title: "Gagal Menyimpan Data!",
        message: "Terjadi kesalahan saat menyimpan data.",
      });
    }
  };

  const handleDownloadCode = () => {
    if (!latestClaim?.code) return;

    const text = `Kode Klaim Mejiku\n\nKode: ${latestClaim.code}\nToko: ${latestClaim.storeName}\nBintang: ${latestClaim.stars}\nBonus: ${latestClaim.bonusStars}\nMasa Berlaku: ${latestClaim.validUntil}`;

    const blob = new Blob([text], {
      type: "text/plain;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `kode-klaim-${latestClaim.code}.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <AdminLayout>
      <div className="mx-auto w-full max-w-[1280px] space-y-5 sm:space-y-6">
        <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          <SummaryCard
            icon="🏪"
            title="Total Kode Generate"
            value={formatNumber(stats.totalGenerated)}
            color="orange"
          />

          <SummaryCard
            icon={<CheckCircle2 size={25} />}
            title="Sudah Diklaim"
            value={formatNumber(stats.claimed)}
            color="green"
          />

          <SummaryCard
            icon={<Clock size={25} />}
            title="Belum Diklaim"
            value={formatNumber(stats.unclaimed)}
            color="yellow"
          />

          <SummaryCard
            icon={<XCircle size={25} />}
            title="Kadaluarsa"
            value={formatNumber(stats.expired)}
            color="red"
          />
        </section>

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[390px_1fr]">
          <section className="rounded-[22px] border border-[#E5EAF1] bg-white p-5 shadow-sm sm:rounded-[24px] sm:p-7">
            <h2 className="text-[22px] font-black text-[#171C26]">
              Generate Kode Baru
            </h2>

            <OfflineClaimForm
              onSubmit={handleSaveClaim}
              onError={() =>
                setPopup({
                  type: "error",
                  title: "Gagal Menyimpan Data!",
                  message: "Lengkapi semua data wajib terlebih dahulu.",
                })
              }
            />

            <CodePreview
              claim={latestClaim}
              onDownload={handleDownloadCode}
            />
          </section>

          <section className="overflow-hidden rounded-[22px] border border-[#E5EAF1] bg-white shadow-sm sm:rounded-[24px]">
            <div className="flex flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
              <h2 className="text-[20px] font-black text-[#171C26] sm:text-[22px]">
                Daftar Kode Klaim
              </h2>

              <label className="flex h-[40px] w-full items-center gap-2 rounded-full border border-[#E5EAF1] bg-[#F8FAFC] px-4 sm:w-[280px]">
                <Search size={17} className="text-[#94A3B8]" />

                <input
                  value={keyword}
                  onChange={(event) => setKeyword(event.target.value)}
                  placeholder="Cari kode..."
                  className="w-full bg-transparent text-[14px] font-semibold text-[#64748B] outline-none placeholder:text-[#94A3B8]"
                />
              </label>
            </div>

            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[860px] border-collapse">
                <thead>
                  <tr className="bg-[#F6F9FC] text-left text-[12px] font-black uppercase tracking-[0.08em] text-[#94A3B8] sm:text-[13px]">
                    <th className="w-[180px] px-5 py-5 sm:px-8">Kode</th>
                    <th className="w-[230px] px-5 py-5">Toko</th>
                    <th className="w-[150px] px-5 py-5">Bintang</th>
                    <th className="w-[180px] px-5 py-5">Status</th>
                    <th className="w-[150px] px-5 py-5">Tanggal</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-8 py-10 text-center text-[14px] font-bold text-[#64748B]"
                      >
                        Memuat kode klaim...
                      </td>
                    </tr>
                  ) : null}

                  {!loading && filteredClaims.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-8 py-10 text-center text-[14px] font-bold text-[#64748B]"
                      >
                        Kode klaim tidak ditemukan.
                      </td>
                    </tr>
                  ) : null}

                  {!loading &&
                    filteredClaims.map((claim) => (
                      <ClaimRow key={claim.id} claim={claim} />
                    ))}
                </tbody>
              </table>
            </div>
          </section>
        </section>

        {popup ? (
          <SavePopup
            type={popup.type}
            title={popup.title}
            message={popup.message}
            onClose={() => setPopup(null)}
          />
        ) : null}
      </div>
    </AdminLayout>
  );
}

function SummaryCard({ icon, title, value, color }) {
  const styleMap = {
    orange: {
      icon: "bg-[#FFF0E5] text-[#FF6B00]",
      badge: "bg-[#FFF0E5] text-[#FF6B00]",
    },
    green: {
      icon: "bg-[#EAFBF1] text-[#16A34A]",
      badge: "bg-[#EAFBF1] text-[#16A34A]",
    },
    yellow: {
      icon: "bg-[#FFF5D6] text-[#F59E0B]",
      badge: "bg-[#FFF5D6] text-[#F59E0B]",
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
          className={`rounded-full px-3 py-2 text-center text-[11px] font-black leading-tight sm:px-4 sm:text-[13px] ${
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

function OfflineClaimForm({ onSubmit, onError }) {
  const [form, setForm] = useState(emptyForm);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.storeName.trim() ||
      !form.code.trim() ||
      !form.stars ||
      !form.bonusPercent ||
      !form.validUntil.trim()
    ) {
      onError();
      return;
    }

    const codeOnlyNumber = String(form.code).replace(/\D/g, "");

    if (!codeOnlyNumber) {
      onError();
      return;
    }

    onSubmit({
      storeName: form.storeName,
      code: codeOnlyNumber,
      stars: Number(form.stars || 0),
      bonusPercent: Number(form.bonusPercent || 0),
      validUntil: form.validUntil,
      status: "Belum Diklaim",
      date: "Hari ini",
    });

    setForm(emptyForm);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
      <FormInput
        label="Nama Toko"
        value={form.storeName}
        placeholder="contoh: Gramedia Depok"
        onChange={(value) => handleChange("storeName", value)}
      />

      <FormInput
        label="Kode Angka"
        value={form.code}
        placeholder="contoh: 123456"
        inputMode="numeric"
        onChange={(value) => handleChange("code", value.replace(/\D/g, ""))}
      />

      <FormInput
        label="Jumlah Bintang"
        value={form.stars}
        placeholder="contoh: 500"
        inputMode="numeric"
        onChange={(value) => handleChange("stars", value.replace(/\D/g, ""))}
      />

      <FormInput
        label="Bonus Bintang (%)"
        value={form.bonusPercent}
        placeholder="contoh: 20"
        inputMode="numeric"
        onChange={(value) =>
          handleChange("bonusPercent", value.replace(/\D/g, ""))
        }
      />

      <FormInput
        label="Masa Berlaku"
        value={form.validUntil}
        placeholder="contoh: 30 Jun 2026"
        onChange={(value) => handleChange("validUntil", value)}
      />

      <button
        type="submit"
        className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#FF6B00] text-[15px] font-black text-white shadow-sm transition active:scale-[0.98]"
      >
        <Ticket size={19} />
        Generate Kode
      </button>
    </form>
  );
}

function FormInput({
  label,
  value,
  placeholder,
  onChange,
  inputMode = "text",
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[14px] font-black text-[#334155]">
        {label}
      </span>

      <input
        value={value}
        placeholder={placeholder}
        inputMode={inputMode}
        onChange={(event) => onChange(event.target.value)}
        className="h-[48px] w-full rounded-full border border-[#E1E7EF] bg-[#F8FAFC] px-5 text-[15px] font-semibold text-[#171C26] outline-none placeholder:text-[#94A3B8] focus:border-[#FF6B00]"
      />
    </label>
  );
}

function CodePreview({ claim, onDownload }) {
  const previewCode = claim?.code || "123456";
  const previewStore = claim?.storeName || "Preview Kode";

  return (
    <div className="mt-7 rounded-[24px] border border-[#E5EAF1] bg-[#F8FAFC] p-5 text-center">
      <div className="mx-auto flex h-[96px] w-[96px] items-center justify-center rounded-[28px] bg-[#171C26] text-[28px] font-black tracking-[0.18em] text-white">
        {previewCode.slice(0, 3)}
        <br />
        {previewCode.slice(3, 6)}
      </div>

      <p className="mt-4 font-mono text-[15px] font-black tracking-[0.08em] text-[#171C26]">
        KODE-{previewCode}
      </p>

      <p className="mt-2 text-[13px] font-semibold text-[#94A3B8]">
        {previewStore}
      </p>

      <button
        type="button"
        onClick={onDownload}
        disabled={!claim}
        className="mt-4 inline-flex items-center justify-center gap-2 text-[14px] font-black text-[#0EA5F5] disabled:opacity-40"
      >
        <Download size={16} />
        Download Kode
      </button>
    </div>
  );
}

function ClaimRow({ claim }) {
  return (
    <tr className="border-b border-[#EEF2F6] align-middle text-[14px] font-semibold text-[#64748B] last:border-b-0 sm:text-[15px]">
      <td className="whitespace-nowrap px-5 py-6 sm:px-8">
        <p className="font-mono text-[14px] font-black leading-tight text-[#171C26]">
          KODE-{claim.code}
        </p>

        <p className="mt-1 font-mono text-[12px] font-bold text-[#94A3B8]">
          {claim.id}
        </p>
      </td>

      <td className="whitespace-nowrap px-5 py-6 text-[15px] font-semibold text-[#334155]">
        {claim.storeName}
      </td>

      <td className="whitespace-nowrap px-5 py-6">
        <p className="text-[16px] font-black text-[#16A34A]">
          +{formatNumber(claim.stars)}
        </p>

        <p className="mt-1 text-[12px] font-black text-[#F59E0B]">
          +{formatNumber(claim.bonusStars)} bonus
        </p>
      </td>

      <td className="whitespace-nowrap px-5 py-6">
        <StatusBadge status={claim.status} />
      </td>

      <td className="whitespace-nowrap px-5 py-6 text-[#64748B]">
        {claim.date}
      </td>
    </tr>
  );
}

function StatusBadge({ status }) {
  const styleMap = {
    Diklaim: {
      className: "bg-[#EAFBF1] text-[#16A34A]",
      icon: "⊙",
    },
    "Belum Diklaim": {
      className: "bg-[#FFF0E5] text-[#FF6B00]",
      icon: "○",
    },
    Kadaluarsa: {
      className: "bg-[#FEECEC] text-[#EF4444]",
      icon: "⊗",
    },
  };

  const style = styleMap[status] || {
    className: "bg-[#F8FAFC] text-[#64748B]",
    icon: "•",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-black sm:text-[14px] ${style.className}`}
    >
      {style.icon} {status}
    </span>
  );
}

function SavePopup({ type, title, message, onClose }) {
  const success = type === "success";

  return (
    <div className="fixed inset-0 z-[1600] flex items-center justify-center bg-black/50 px-4">
      <div className="relative w-full max-w-[430px] rounded-[24px] bg-white px-6 py-8 text-center shadow-2xl sm:max-w-[520px] sm:px-8 sm:py-10">
        <button
          type="button"
          onClick={onClose}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border-[4px] bg-white sm:h-11 sm:w-11 ${
            success
              ? "border-[#22C55E] text-[#22C55E]"
              : "border-[#FF2E3E] text-[#FF2E3E]"
          }`}
        >
          <X size={22} strokeWidth={4} />
        </button>

        <div
          className={`absolute left-0 right-0 top-0 h-3 rounded-t-[24px] ${
            success ? "bg-[#22C55E]" : "bg-[#FF2E3E]"
          }`}
        />

        <h2
          className={`mt-8 pr-10 text-[24px] font-black leading-tight sm:text-[30px] ${
            success ? "text-[#22C55E]" : "text-[#F50719]"
          }`}
        >
          {title}
        </h2>

        <p className="mt-7 text-[17px] font-medium leading-7 text-[#7B8494] sm:text-[21px]">
          {message}
        </p>

        <button
          type="button"
          onClick={onClose}
          className={`mt-8 h-[52px] w-full rounded-[18px] text-[18px] font-black text-white shadow-xl sm:h-[58px] sm:text-[20px] ${
            success
              ? "bg-[#22C55E] shadow-green-100"
              : "bg-[#FF2E3E] shadow-red-100"
          }`}
        >
          OK
        </button>
      </div>
    </div>
  );
}