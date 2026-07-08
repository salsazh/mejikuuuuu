"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/components/layout/Container";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#FFFDF8] pt-2 pb-10 sm:pt-4 md:py-14 lg:py-16">
      <Container>
        <div className="grid grid-cols-1 items-center gap-4 sm:gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="-mt-1 flex justify-center sm:mt-0 md:justify-start"
          >
            <div className="relative flex w-full max-w-[280px] items-center justify-center sm:max-w-[360px] md:max-w-[430px] lg:max-w-[500px]">
              <Image
                src="/images/mascots/marica.png"
                alt="Maskot Mejiku"
                width={620}
                height={620}
                priority
                className="relative z-10 w-full object-contain"
              />
            </div>
          </motion.div>

          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: "easeOut" }}
            className="-mt-8 text-center md:-ml-10 md:-mt-10 md:text-left lg:-ml-16 lg:-mt-16"
          >
            {/* BADGE */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFD7B0] bg-[#FFF2DF] px-4 py-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FFB84D] text-[11px] text-white">
                ★
              </span>

              <span className="font-body text-[11px] font-bold text-[#F66606] sm:text-[12px]">
                Aktivitas belajar yang lebih seru
              </span>
            </div>

            {/* TITLE */}
            <h1 className="mt-6 whitespace-nowrap font-heading text-[32px] font-semibold leading-none tracking-[-0.04em] text-[#173B75] sm:text-[48px] md:text-[54px] lg:text-[64px]">
              Making <span className="text-[#F66606]">Learning</span>{" "}
              <span className="text-[#009EFF]">Magical</span>
            </h1>

            {/* DESCRIPTION */}
            <p className="mx-auto mt-5 max-w-[330px] font-body text-[14px] leading-7 text-[#4B5563] sm:max-w-[540px] sm:text-[17px] sm:leading-8 md:mx-0 md:max-w-[500px] lg:text-[18px]">
              MEJIKU menghadirkan media edukasi kreatif yang membantu anak
              belajar lebih menyenangkan, aktif, dan bermakna.
            </p>

            {/* BUTTON */}
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5 md:justify-start lg:gap-6">
              <a
                href="/register"
                className="inline-flex h-12 min-w-[185px] items-center justify-center rounded-full bg-[#F66606] px-8 font-body text-[14px] font-bold text-white shadow-[0_10px_24px_rgba(246,102,6,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E85D00]"
              >
                Jelajahi MEJIKU
              </a>

              <a
                href="/katalog"
                className="inline-flex h-12 min-w-[185px] items-center justify-center rounded-full border border-[#F66606] bg-white px-8 font-body text-sm font-extrabold text-[#F66606] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFF3EA]"
              >
                Katalog Gratis Mejiku
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}