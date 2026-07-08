"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { resetPassword } from "@/lib/actions/auth";

export default function ResetPassword() {
  const router = useRouter();
  const formRef = useRef(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(formRef.current);
    const result = await resetPassword(formData);

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    } else if (result?.success) {
      router.push("/reset-done");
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
          Verifikasi berhasil, buat password baru!
        </h1>
        <p className="mt-2 font-body text-xs leading-5 text-gray-600 md:text-sm">
          Silakan masukkan password baru untuk akun Anda.
        </p>
      </div>

      <form ref={formRef} className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <div>
          <label className="mb-1 block font-heading text-xs font-medium text-[#173B75] md:text-sm">
            Password Baru
          </label>
          <div className="relative">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Masukkan password baru"
              required
              className="h-10 w-full rounded-lg border border-gray-300 bg-white/90 px-4 pr-10 font-body text-sm outline-none transition placeholder:text-gray-400 focus:border-[#009EFF]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#009EFF]"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div>
          <label className="mb-1 block font-heading text-xs font-medium text-[#173B75] md:text-sm">
            Konfirmasi Password
          </label>
          <div className="relative">
            <input
              name="confirm_password"
              type={showConfirm ? "text" : "password"}
              placeholder="Ulang password yang sama"
              required
              className="h-10 w-full rounded-lg border border-gray-300 bg-white/90 px-4 pr-10 font-body text-sm outline-none transition placeholder:text-gray-400 focus:border-[#009EFF]"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#009EFF]"
            >
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {error && (
          <p className="text-center font-body text-xs text-red-500">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="h-10 w-full rounded-lg bg-[#16B8C2] font-heading text-sm font-medium text-white transition hover:bg-[#009EFF] disabled:opacity-60"
        >
          {loading ? "Memproses..." : "Perbarui Password"}
        </button>
      </form>
    </div>
  );
}