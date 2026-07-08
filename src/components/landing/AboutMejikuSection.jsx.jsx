"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";

export default function AboutMejikuSection() {
  return (
    <section className="relative overflow-hidden bg-[#FFFDF8] py-14 md:py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto grid max-w-[1100px] items-center gap-6 md:grid-cols-[190px_1fr] md:gap-10"
        >
          {/* LOGO */}
          <div className="flex justify-center md:justify-start">
            <img
              src="/favicon.png"
              alt="Mejiku"
              className="w-[150px] object-contain sm:w-[170px] md:w-[190px]"
            />
          </div>

          {/* TEXT */}
          <div className="text-center md:text-left">
            <h2 className="font-heading text-[28px] font-semibold leading-[1.15] text-[#F66606] sm:text-[34px] md:whitespace-nowrap md:text-[36px] md:font-semibold lg:text-[40px]">
              Belajar jadi petualangan yang menyenangkan
            </h2>

            <p className="mt-4 max-w-[850px] font-body text-[14px] leading-7 text-[#2D2D2D] sm:text-[16px] md:text-[17px] md:leading-8">
              MEJIKU membantu anak belajar melalui media edukatif yang
              menggabungkan cerita, permainan, karakter, aktivitas fisik, dan
              imajinasi. Anak tidak hanya mengerjakan tugas, tetapi masuk ke
              dalam pengalaman belajar yang terasa seperti bermain.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}