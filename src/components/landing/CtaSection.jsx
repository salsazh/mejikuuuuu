"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import Wave from "../ui/Wave";

export default function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#F66606] pt-24 pb-10 md:pt-32 md:pb-14">
      <Wave position="top" fill="#FFFDF8" variant="defaultTop" />

      <Container className="relative z-10">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_0.9fr] md:gap-10">
          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center md:text-left"
          >
            <h2 className="mx-auto max-w-[430px] font-heading text-[28px] font-semibold leading-[1.15] text-white sm:text-[32px] md:mx-0 md:text-[36px]">
              Siap Membuat Belajar Anak Terasa Lebih Ajaib?
            </h2>

            <p className="mx-auto mt-5 max-w-[560px] font-body text-[15px] font-semibold leading-7 text-white sm:text-[16px] md:mx-0">
              Temukan produk, kelas, dan program MEJIKU yang membantu anak
              belajar melalui cerita, permainan, kreativitas, dan imajinasi.
            </p>

            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
              <a
                href="/register"
                className="flex h-11 w-full max-w-[230px] items-center justify-center rounded-full border border-white bg-transparent px-6 font-heading text-[13px] font-semibold text-white transition hover:bg-white hover:text-[#F66606]"
              >
                Jelajahi Produk MEJIKU
              </a>

              <a
                href="https://wa.me/6285866430270"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-full max-w-[230px] items-center justify-center rounded-full bg-white px-6 font-heading text-[13px] font-semibold text-[#F66606] transition hover:scale-[1.03]"
              >
                Hubungi Kami untuk Kolaborasi
              </a>
            </div>
          </motion.div>

          {/* IMAGE DESKTOP ONLY */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="hidden justify-center md:flex md:justify-end"
          >
            <img
              src="/images/cta/cta-mascot.png"
              alt="MEJIKU"
              className="w-full max-w-[430px] object-contain lg:max-w-[500px]"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}