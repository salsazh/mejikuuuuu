"use client";

import { useRouter } from "next/navigation";

export default function ResetDone() {
  const router = useRouter();

  return (
    <div className="mx-auto w-full max-w-[320px] md:max-w-[360px]">
      <div className="text-center">
        <img
          src="/favicon.png"
          alt="Mejiku"
          className="mx-auto h-16 w-auto object-contain md:h-20"
        />
        <h1 className="mt-6 font-heading text-lg font-medium leading-tight text-[#173B75] md:text-xl">
          Password Berhasil Diperbarui!
        </h1>
        <p className="mt-2 font-body text-xs leading-5 text-gray-600 md:text-sm">
          Password Anda telah berhasil diperbarui. Silakan masuk kembali menggunakan password baru Anda.
        </p>
      </div>

      <div className="mt-8">
        <button
          type="button"
          onClick={() => router.push("/login")}
          className="h-10 w-full rounded-lg bg-[#16B8C2] font-heading text-sm font-medium text-white transition hover:bg-[#009EFF] disabled:opacity-60"
        >
          Masuk
        </button>
      </div>
    </div>
  );
}