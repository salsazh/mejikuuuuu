// app/api/bonus-register/route.js
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function POST(req) {
  try {
    const cookieStore = await cookies();

    const supabaseAuth = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          },
        },
      }
    );

    const { data: { user }, error: authError } = await supabaseAuth.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { bonus } = await req.json();
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    const { data: profile, error: fetchError } = await supabaseAdmin
      .from("profiles")
      .select("poin")
      .eq("id", user.id)
      .single();

    if (fetchError || !profile) {
      return NextResponse.json({ error: "User tidak ditemukan" }, { status: 404 });
    }

    const poinBaru = (profile.poin ?? 0) + bonus;

    const { error: updateError } = await supabaseAdmin
      .from("profiles")
      .update({ poin: poinBaru })
      .eq("id", user.id);

    if (updateError) {
      return NextResponse.json({ error: "Gagal update poin" }, { status: 500 });
    }

    return NextResponse.json({ success: true, poinBaru });
  } catch (err) {
    console.error("Bonus register error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}