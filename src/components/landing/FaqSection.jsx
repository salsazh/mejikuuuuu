"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/layout/Container";
import { faqs } from "@/data/faqs";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#FFFDF8] py-14 md:py-20"
    >
      <Container>
        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-8 text-left md:mb-12"
        >
          <h2 className="font-heading text-[32px] font-bold leading-tight text-[#173B75] sm:text-[40px] md:text-[46px]">
            <span className="text-[#00AEEF]">Pertanyaan</span> Apa yang
            <br className="sm:hidden" /> Sering Diajukan?
          </h2>
        </motion.div>

        {/* DESKTOP */}
        <div className="hidden grid-cols-5 gap-4 md:grid">
          {faqs.map((item, i) => (
            <motion.article
              key={item.question}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`rounded-[18px] px-5 py-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 ${
                i % 2 === 0
                  ? "border border-[#8ED3FF] bg-[#F4FBFF]"
                  : "border border-[#FFC49A] bg-[#FFF4EC]"
              }`}
            >
              <h3
                className={`mb-4 text-[17px] font-extrabold leading-snug ${
                  i % 2 === 0 ? "text-[#0098EF]" : "text-[#FF6B00]"
                }`}
              >
                {item.question}
              </h3>

              <p className="text-[14px] font-medium leading-[1.75] text-[#333333]">
                {item.answer}
              </p>
            </motion.article>
          ))}
        </div>

        {/* MOBILE */}
        <div className="space-y-4 md:hidden">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            const isBlue = i % 2 === 0;

            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
                className={`overflow-hidden rounded-[20px] shadow-sm transition-all duration-300 ${
                  isBlue
                    ? "border border-[#8ED3FF] bg-[#F4FBFF]"
                    : "border border-[#FFC49A] bg-[#FFF4EC]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                >
                  <span
                    className={`text-[17px] font-extrabold leading-snug ${
                      isBlue ? "text-[#0098EF]" : "text-[#FF6B00]"
                    }`}
                  >
                    {item.question}
                  </span>

                  <motion.span
                    animate={{
                      scale: isOpen ? 1.08 : 1,
                      rotate: isOpen ? 12 : 0,
                    }}
                    transition={{ duration: 0.25 }}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[18px] font-black shadow-sm ${
                      isOpen
                        ? "bg-[#173B75] text-white"
                        : "bg-white text-[#FF7900]"
                    }`}
                  >
                    {isOpen ? "✓" : "?"}
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, y: -8 }}
                      animate={{ height: "auto", opacity: 1, y: 0 }}
                      exit={{ height: 0, opacity: 0, y: -8 }}
                      transition={{ duration: 0.32, ease: "easeInOut" }}
                      className="px-5"
                    >
                      <div
                        className={`mb-5 rounded-[16px] border bg-white/80 px-4 py-4 ${
                          isBlue
                            ? "border-[#BDEBFF]"
                            : "border-[#FFD7B8]"
                        }`}
                      >
                        <p className="text-[15px] font-medium leading-[1.75] text-[#333333]">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}