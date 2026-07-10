"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { redeemMemberOfflineCode } from "@/lib/member/memberOfflineClaimApi";
import { formatStars } from "@/lib/member/memberStarData";

export default function ClaimCode({ user = {} }) {
  const [code, setCode] = useState("");
  const [openForm, setOpenForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const cleanCode = code.trim();

    if (!cleanCode) {
      setPopup({
        type: "error",
        title: "Gagal Klaim Kode!",
        message: "Masukkan kode klaim terlebih dahulu.",
      });
      return;
    }

    setLoading(true);

    try {
      const result = await redeemMemberOfflineCode({
        code: cleanCode,
        user,
      });

      setCode("");
      setOpenForm(false);

      setPopup({
        type: "success",
        title: "Berhasil Klaim Bintang!",
        message: `Bintang berhasil ditambahkan sebesar +${formatStars(
          result.totalStars || 0
        )}.`,
      });
    } catch (error) {
      setPopup({
        type: "error",
        title: "Gagal Klaim Kode!",
        message:
          error?.message ||
          "Kode tidak valid, sudah diklaim, atau sudah kadaluarsa.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="w-full">
        <button
          type="button"
          onClick={() => setOpenForm((prev) => !prev)}
          className="
            flex h-[40px] w-full items-center justify-center rounded-full
            bg-[#009EFF] px-4 text-center text-[12px] font-black text-white
            shadow-sm transition hover:bg-[#008DE4] active:scale-[0.98]
            sm:h-[44px] sm:text-[14px]
            lg:h-[46px] lg:text-[15px]
          "
        >
          Tukar Kode untuk Mendapatkan Bintang!
        </button>

        {openForm ? (
          <div
            className="
              mt-3 rounded-[16px] border border-[#E5EAF1] bg-white
              p-4 shadow-sm
              sm:mt-4 sm:rounded-[20px] sm:p-5
              lg:p-6
            "
          >
            <form onSubmit={handleSubmit}>
              <h2
                className="
                  text-[16px] font-black leading-tight text-[#171C26]
                  sm:text-[18px]
                  lg:text-[20px]
                "
              >
                Masukkan Kode
              </h2>

              <p
                className="
                  mt-1 text-[11px] font-semibold leading-relaxed text-[#94A3B8]
                  sm:text-[12px]
                  lg:text-[13px]
                "
              >
                Masukkan kode angka dari produk fisik Mejiku untuk mendapatkan
                bintang.
              </p>

              <div className="mt-3 h-px w-full bg-[#EEF2F6] sm:mt-4" />

              <input
                value={code}
                onChange={(event) => setCode(event.target.value.toUpperCase())}
                placeholder="MEJIKU-123456"
                className="
                  mt-4 h-[42px] w-full rounded-full border border-[#E1E7EF]
                  bg-[#F8FAFC] px-4 text-[13px] font-bold tracking-wide
                  text-[#334155] outline-none placeholder:text-[#94A3B8]
                  focus:border-[#009EFF]
                  sm:h-[46px] sm:px-5 sm:text-[15px]
                  lg:h-[48px] lg:text-[16px]
                "
              />

              <button
                type="submit"
                disabled={loading}
                className="
                  mt-4 flex h-[42px] w-full items-center justify-center
                  rounded-full bg-[#009EFF] text-[13px] font-black text-white
                  shadow-sm transition hover:bg-[#008DE4] active:scale-[0.98]
                  disabled:cursor-not-allowed disabled:opacity-60
                  sm:h-[46px] sm:text-[15px]
                  lg:h-[48px] lg:text-[16px]
                "
              >
                {loading ? "Memproses..." : "Klaim Kode"}
              </button>
            </form>
          </div>
        ) : null}
      </section>

      {popup ? (
        <ClaimPopup
          type={popup.type}
          title={popup.title}
          message={popup.message}
          onClose={() => setPopup(null)}
        />
      ) : null}
    </>
  );
}

function ClaimPopup({ type, title, message, onClose }) {
  const success = type === "success";

  return (
    <div className="fixed inset-0 z-[1600] flex items-center justify-center bg-black/50 px-4">
      <div
        className="
          relative w-full max-w-[340px] overflow-hidden rounded-[20px]
          bg-white px-5 py-7 text-center shadow-2xl
          sm:max-w-[420px] sm:rounded-[24px] sm:px-7 sm:py-8
        "
      >
        <button
          type="button"
          onClick={onClose}
          className={`
            absolute right-3 top-3 z-10 flex h-8 w-8 items-center
            justify-center rounded-full border-[3px] bg-white
            sm:h-10 sm:w-10
            ${
              success
                ? "border-[#22C55E] text-[#22C55E]"
                : "border-[#FF2E3E] text-[#FF2E3E]"
            }
          `}
          aria-label="Tutup popup"
        >
          <X size={18} strokeWidth={4} />
        </button>

        <div
          className={`absolute left-0 right-0 top-0 h-2 ${
            success ? "bg-[#22C55E]" : "bg-[#FF2E3E]"
          }`}
        />

        <h2
          className={`
            mt-5 pr-7 text-[20px] font-black leading-tight
            sm:text-[25px]
            ${success ? "text-[#22C55E]" : "text-[#F50719]"}
          `}
        >
          {title}
        </h2>

        <p
          className="
            mt-5 text-[14px] font-medium leading-6 text-[#7B8494]
            sm:text-[17px] sm:leading-7
          "
        >
          {message}
        </p>

        <button
          type="button"
          onClick={onClose}
          className={`
            mt-6 h-[44px] w-full rounded-[14px] text-[15px]
            font-black text-white shadow-lg
            sm:h-[50px] sm:text-[17px]
            ${
              success
                ? "bg-[#22C55E] shadow-green-100"
                : "bg-[#FF2E3E] shadow-red-100"
            }
          `}
        >
          OK
        </button>
      </div>
    </div>
  );
}