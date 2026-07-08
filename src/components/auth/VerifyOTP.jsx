"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { verifyOTP } from "@/lib/actions/auth";

export default function VerifyOTP() {
  const router = useRouter();
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const inputs = useRef([]);

  useEffect(() => {
    const storedEmail = sessionStorage.getItem("reset_email");
    if (!storedEmail) router.push("/forgot-password");
    setEmail(storedEmail);
  }, []);

  const handleChange = (e, index) => {
    const val = e.target.value.replace(/\D/g, "");
    if (!val) return;
    const newOtp = [...otp];
    newOtp[index] = val[val.length - 1];
    setOtp(newOtp);
    if (index < 5) inputs.current[index + 1].focus();
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const newOtp = [...otp];
      if (otp[index]) {
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        inputs.current[index - 1].focus();
        newOtp[index - 1] = "";
        setOtp(newOtp);
      }
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const newOtp = [...otp];
    pasted.split("").forEach((char, i) => { newOtp[i] = char; });
    setOtp(newOtp);
    inputs.current[Math.min(pasted.length, 5)].focus();
  };

  async function handleSubmit() {
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("email", email);
    formData.append("token", otp.join(""));

    const result = await verifyOTP(formData);

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    } else if (result?.success) {
      router.push("/reset-password");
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
          Verifikasi OTP
        </h1>
        <p className="mt-2 font-body text-xs leading-5 text-gray-600 md:text-sm">
          Silakan masukkan kode yang telah kami kirimkan di email anda.
        </p>
      </div>

      <div className="mt-8 space-y-6">
        <div className="flex justify-center gap-3">
          {otp.map((val, index) => (
            <input
              key={index}
              ref={(el) => (inputs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={val}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={handlePaste}
              className="h-12 w-12 rounded-xl border border-gray-300 bg-white text-center text-xl font-semibold text-[#173B75] outline-none transition focus:border-[#009EFF] focus:ring-2 focus:ring-[#009EFF]/30"
            />
          ))}
        </div>

        {error && (
          <p className="text-center font-body text-xs text-red-500">{error}</p>
        )}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading || otp.some((v) => v === "")}
          className="h-10 w-full rounded-lg bg-[#16B8C2] font-heading text-sm font-medium text-white transition hover:bg-[#009EFF] disabled:opacity-60"
        >
          {loading ? "Memverifikasi..." : "Verifikasi"}
        </button>
      </div>
    </div>
  );
}