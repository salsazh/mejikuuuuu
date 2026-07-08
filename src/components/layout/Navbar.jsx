"use client";

import Link from "next/link";
import Container from "./Container";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#D7EEFF] bg-white/95 backdrop-blur">
      <Container className="flex h-[70px] items-center justify-between">
        {/* LOGO */}
        <Link href="/">
          <img src="/favicon.png" alt="Mejiku" className="h-[50px] w-auto" />
        </Link>

        {/* DESKTOP BUTTON */}
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login" className="secondary-button h-10 px-6 py-0">
            Masuk
          </Link>

          <Link href="/register" className="primary-button h-10 px-6 py-0">
            Daftar
          </Link>
        </div>

        {/* MOBILE BUTTON (ONLY LOGIN) */}
        <div className="flex md:hidden">
          <Link
            href="/login"
            className="secondary-button h-10 px-5 py-0"
          >
            Masuk
          </Link>
        </div>
      </Container>
    </header>
  );
}