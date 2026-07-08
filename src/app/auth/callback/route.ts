import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

function getSafeNextPath(next) {
  if (!next) {
    return "/dashboard";
  }

  // Hanya izinkan route internal
  if (!next.startsWith("/")) {
    return "/dashboard";
  }

  // Cegah redirect ke domain luar
  if (next.startsWith("//")) {
    return "/dashboard";
  }

  return next;
}

export async function GET(request) {
  const requestUrl = new URL(request.url);

  const code = requestUrl.searchParams.get("code");
  const next = requestUrl.searchParams.get("next");

  const safeNextPath = getSafeNextPath(next);

  if (code) {
    const supabase = await createClient();

    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(
        new URL(safeNextPath, requestUrl.origin)
      );
    }
  }

  const loginUrl = new URL("/login", requestUrl.origin);
  loginUrl.searchParams.set("error", "auth-failed");

  if (safeNextPath !== "/dashboard") {
    loginUrl.searchParams.set("next", safeNextPath);
  }

  return NextResponse.redirect(loginUrl);
}