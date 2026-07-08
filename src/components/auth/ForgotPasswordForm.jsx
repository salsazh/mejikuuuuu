"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { forgotPassword } from "@/lib/actions/auth";

export default function ForgotPass() {
  const formRef = useRef(null);
  const router = useRouter();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(formRef.current);
    const email = formData.get("email");
    const result = await forgotPassword(formData);

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    } else if (result?.success) {
      sessionStorage.setItem("reset_email", email);
      router.push("/verify-otp");
    }
  }

  return (
    <div className="mx-auto w-full max-w-[320px] md:max-w-[360px]">
      <div className="text-center">
        <img
          src="/favicon.png"
          alt="Mejiku"
          className="mx-auto h-16 w-auto object-contain md:h-20"
        />
        <h1 className="mt-6 font-heading text-lg font-medium leading-tight text-[#173B75] md:text-xl">
          Ups! Lupa Password? Tenang saja ya!
        </h1>
        <p className="mt-2 font-body text-xs leading-5 text-gray-600 md:text-sm">
          Silakan masukkan email yang terdaftar, nanti kami akan mengirimkan link untuk membuat password baru. Prosesnya cepat dan aman, kok!
        </p>
      </div>

      <form ref={formRef} className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <div>
          <label className="mb-1 block font-heading text-xs font-medium text-[#173B75] md:text-sm">
            Email/No. Telepon
          </label>
          <input
            name="email"
            type="email"
            placeholder="Masukkan email / telepon"
            required
            className="h-10 w-full rounded-lg border border-gray-300 bg-white/90 px-4 font-body text-sm outline-none transition placeholder:text-gray-400 focus:border-[#009EFF]"
          />
        </div>

        {error && (
          <p className="text-center font-body text-xs text-red-500">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="h-10 w-full rounded-lg bg-[#16B8C2] font-heading text-sm font-medium text-white transition hover:bg-[#009EFF] disabled:opacity-60"
        >
          {loading ? "Mengirim..." : "Konfirmasi"}
        </button>

        <p className="text-center font-body text-xs text-gray-500">
          Ingat kata sandi?{" "}
          <a href="/login" className="font-medium text-[#009EFF] hover:underline">
            Kembali ke halaman masuk
          </a>
        </p>
      </form>
    </div>
  );
}