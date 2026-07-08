"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import { strengths } from "@/data/strengths";

const borderColors = ["#F66606", "#13B5BE", "#F66606", "#13B5BE"];

const circleColors = [
  "bg-[#FFE2EC]", // pink
  "bg-[#DFF4FF]", // blue
  "bg-[#FFE2EC]", // pink
  "bg-[#DFF4FF]", // blue
];

export default function StrengthSection() {
  return (
    <section
      id="kelebihan"
      className="relative overflow-hidden bg-[#FAB800] pt-0 pb-16 md:-mt-6 md:pt-2 md:pb-20 lg:-mt-10 lg:pb-24"
    >
      <Container>
        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-14 md:mb-16 lg:mb-18"
        >
          <h2 className="font-heading text-[30px] font-bold leading-[1.08] text-[#173B75] sm:text-[38px] md:text-[44px] lg:text-[48px]">
            Apakah Anda Pernah
            <br />
            Mengalami Ini?
          </h2>
        </motion.div>

        {/* CARDS */}
        <div className="grid gap-y-14 gap-x-6 sm:grid-cols-2 md:grid-cols-4 md:gap-4 lg:gap-5">
          {strengths.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
              }}
              className="relative flex min-h-[150px] items-start justify-center rounded-[16px] bg-white px-5 pb-5 pt-[74px] text-center shadow-sm md:min-h-[155px] md:pt-[76px]"
              style={{
                border: `2px solid ${borderColors[i]}`,
              }}
            >
              {/* IMAGE */}
              <div className="absolute -top-9 left-1/2 -translate-x-1/2">
                <div
                  className={`flex h-[86px] w-[86px] items-center justify-center rounded-full ${circleColors[i]}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-[100px] w-[100px] object-contain"
                  />
                </div>
              </div>

              {/* TEXT */}
              <h3 className="max-w-[220px] text-[16px] font-extrabold leading-[21px] text-black md:text-[14px] md:leading-[19px] lg:text-[16px] lg:leading-[21px]">
                {item.title}
              </h3>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}