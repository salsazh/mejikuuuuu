"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { register } from "@/lib/actions/auth";

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const searchParams = useSearchParams();

  const nextPath = useMemo(() => {
    return searchParams.get("next") || "/dashboard";
  }, [searchParams]);

  const loginHref =
    nextPath && nextPath !== "/dashboard"
      ? `/login?next=${encodeURIComponent(nextPath)}`
      : "/login";

  async function handleSubmit(formData) {
    setLoading(true);
    setError(null);

    formData.set("next", nextPath);

    const result = await register(formData);

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-[320px] md:max-w-[360px]">
      <img
        src="/favicon.png"
        alt="Mejiku"
        className="mx-auto h-16 w-auto object-contain md:h-20"
      />

      <form className="mt-6 space-y-4" action={handleSubmit}>
        <input type="hidden" name="next" value={nextPath} />

        <div>
          <label className="mb-1 block font-heading text-xs font-medium text-[#173B75] md:text-sm">
            Nama Lengkap
          </label>

          <input
            name="nama"
            type="text"
            placeholder="Masukkan nama lengkap anak"
            className="h-10 w-full rounded-lg border border-gray-300 bg-white/90 px-4 font-body text-sm outline-none transition placeholder:text-gray-400 focus:border-[#009EFF]"
            required
          />
        </div>

        <div>
          <label className="mb-1 block font-heading text-xs font-medium text-[#173B75] md:text-sm">
            No. Telepon
          </label>

          <input
            name="no_hp"
            type="tel"
            placeholder="Masukkan nomor telepon"
            className="h-10 w-full rounded-lg border border-gray-300 bg-white/90 px-4 font-body text-sm outline-none transition placeholder:text-gray-400 focus:border-[#009EFF]"
            required
          />
        </div>

        <div>
          <label className="mb-1 block font-heading text-xs font-medium text-[#173B75] md:text-sm">
            Email
          </label>

          <input
            name="email"
            type="email"
            placeholder="Masukkan email"
            className="h-10 w-full rounded-lg border border-gray-300 bg-white/90 px-4 font-body text-sm outline-none transition placeholder:text-gray-400 focus:border-[#009EFF]"
            required
          />
        </div>

        <div>
          <label className="mb-1 block font-heading text-xs font-medium text-[#173B75] md:text-sm">
            Password
          </label>

          <div className="relative">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Masukkan password"
              className="h-10 w-full rounded-lg border border-gray-300 bg-white/90 px-4 pr-10 font-body text-sm outline-none transition placeholder:text-gray-400 focus:border-[#009EFF]"
              required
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
              placeholder="Masukkan ulang password"
              className="h-10 w-full rounded-lg border border-gray-300 bg-white/90 px-4 pr-10 font-body text-sm outline-none transition placeholder:text-gray-400 focus:border-[#009EFF]"
              required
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
          {loading ? "Memproses..." : "Daftar"}
        </button>

        <p className="mt-6 text-center font-body text-xs text-gray-500 md:text-sm">
          Sudah punya akun?{" "}
          <Link href={loginHref} className="font-medium text-[#009EFF]">
            Masuk
          </Link>
        </p>
      </form>
    </div>
  );
}