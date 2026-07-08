"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import { howItWorks } from "@/data/howItWorks";

export default function HowItWorksSection() {
  return (
    <section
      id="cara-kerja"
      className="relative overflow-hidden bg-[#FFFDF8] py-14 md:py-20"
    >
      <Container>
        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-9 text-center md:mb-12"
        >
          <h2 className="font-heading text-[34px] font-bold leading-tight text-[#173B75] sm:text-[40px] md:text-[46px]">
            Bagaimana{" "}
            <span className="text-[#FF7900]">Cara Kerjanya?</span>
          </h2>
        </motion.div>

        {/* HOW IT WORKS ONLY */}
        <div className="grid gap-y-7 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 md:grid-cols-4 md:gap-x-6 lg:gap-x-8">
          {howItWorks.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex w-full flex-col items-center text-center"
            >
              <div className="mb-4 flex h-[82px] w-[82px] items-center justify-center rounded-full bg-[#FF7900] sm:mb-5 sm:h-[100px] sm:w-[100px] md:h-[112px] md:w-[112px] lg:h-[124px] lg:w-[124px]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-[135px] w-[135px] object-contain sm:h-[160px] sm:w-[160px] md:h-[178px] md:w-[178px] lg:h-[195px] lg:w-[195px]"
                />
              </div>

              <h3 className="mb-2 w-full max-w-[300px] px-2 text-[16px] font-extrabold leading-snug text-[#173B75] sm:mb-3 sm:text-[18px] md:max-w-[230px] md:text-[18px] lg:max-w-[270px] lg:text-[20px]">
                {item.title}
              </h3>

              <p className="max-w-[290px] px-2 text-[14px] font-medium leading-[1.65] text-[#333333] sm:text-[15px] md:max-w-[250px] md:text-[15px] lg:max-w-[290px] lg:text-[16px]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}