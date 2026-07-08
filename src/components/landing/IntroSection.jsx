"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import Wave from "../ui/Wave";

export default function IntroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F66606] pt-28 pb-36 md:pt-36 md:pb-44">
      <Wave position="top" fill="#FFFDF8" variant="introTop" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-[900px] text-center"
        >
          <h2 className="font-heading text-[30px] font-semibold leading-[1.15] text-white sm:text-[36px] md:text-[42px]">
            Mengapa Belajar
            <br />
            Sering Terasa Sulit?
          </h2>

          <p className="mx-auto mt-6 max-w-[815px] font-body text-[15px] font-semibold leading-7 text-white sm:text-[17px] md:text-[19px] md:leading-8">
            Banyak anak merasa belajar itu membosankan, terlalu kaku, atau
            hanya berisi latihan yang membuat mereka cepat lelah. Di sisi lain,
            orang tua dan guru membutuhkan media belajar yang bukan hanya
            menarik, tetapi juga aman, edukatif, mudah digunakan, dan sesuai
            dengan dunia anak.
          </p>
        </motion.div>
      </Container>

      <Wave position="bottom" fill="#FAB800" variant="introBottom" />
    </section>
  );
}