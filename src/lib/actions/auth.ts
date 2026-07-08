"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { supabaseAdmin } from "@/lib/supabase/admin";

function getSafeNextPath(value: FormDataEntryValue | string | null) {
  const next = typeof value === "string" ? value : "";

  if (!next) {
    return "/dashboard";
  }

  if (!next.startsWith("/")) {
    return "/dashboard";
  }

  if (next.startsWith("//")) {
    return "/dashboard";
  }

  return next;
}

export async function register(formData: FormData) {
  const supabase = await createClient();

  const nama = formData.get("nama") as string;
  const no_hp = formData.get("no_hp") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirm_password") as string;
  const nextPath = getSafeNextPath(formData.get("next"));

  if (!nama || !no_hp || !email || !password || !confirmPassword) {
    return { error: "Semua data harus di isi" };
  }

  if (password !== confirmPassword) {
    return { error: "Password dan konfirmasi password tidak cocok" };
  }

  if (password.length < 8) {
    return { error: "Password minimal 8 karakter" };
  }

  const { data, error: signUpError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (signUpError) {
    return { error: signUpError.message };
  }

  if (!data.user) {
    return { error: "Gagal membuat akun, coba lagi" };
  }

  const { error: profileError } = await supabaseAdmin.from("profiles").upsert({
    id: data.user.id,
    nama,
    no_hp,
    email,
    poin: 100,
    avatar_url: "/dashboard/profile/avatar.png",
  });

  if (profileError) {
    return { error: "Gagal menyimpan profil: " + profileError.message };
  }

  redirect(nextPath);
}

export async function login(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const nextPath = getSafeNextPath(formData.get("next"));

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: "Email atau password salah" };
  }

  redirect(nextPath);
}

export async function signInWithGoogle(next?: string) {
  const supabase = await createClient();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const nextPath = getSafeNextPath(next || "/dashboard");

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${siteUrl}/auth/callback?next=${encodeURIComponent(
        nextPath
      )}`,
    },
  });

  if (error) return { error: error.message };

  return { url: data.url };
}

export async function forgotPassword(formData: FormData) {
  const supabase = await createClient();
  const email = formData.get("email") as string;

  if (!email) return { error: "Email harus diisi" };

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      shouldCreateUser: false,
      emailRedirectTo: undefined,
    },
  });

  if (error) return { error: "Email tidak ditemukan" };

  return { success: "Kode OTP telah dikirim ke email Anda" };
}

export async function verifyOTP(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const token = formData.get("token") as string;

  if (!token) return { error: "Kode OTP harus diisi" };

  const { error } = await supabase.auth.verifyOtp({
    email,
    token,
    type: "magiclink",
  });

  if (error) return { error: "Kode OTP salah atau sudah kadaluarsa" };

  return {
    success: "Kode OTP berhasil diverifikasi, silakan buat password baru",
  };
}

export async function resetPassword(formData: FormData) {
  const supabase = await createClient();

  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirm_password") as string;

  if (!password || !confirmPassword) {
    return { error: "Semua data harus diisi" };
  }

  if (password !== confirmPassword) {
    return { error: "Password tidak cocok" };
  }

  if (password.length < 8) {
    return { error: "Password minimal 8 karakter" };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return {
      error: "Gagal mendapatkan informasi pengguna, silakan coba lagi",
    };
  }

  const { error: signInError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password,
  });

  if (!signInError) {
    return { error: "Password baru tidak boleh sama dengan password lama" };
  }

  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    return { error: "Gagal mengubah password, silakan coba lagi" };
  }

  await supabase.auth.signOut();

  return {
    success: "Password berhasil diubah, silakan login dengan password baru",
  };
}

export async function logout() {
  const supabase = await createClient();

  await supabase.auth.signOut();

  return { success: true };
}