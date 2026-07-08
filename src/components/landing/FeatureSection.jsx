"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { features } from "@/data/features";

const cardStyles = [
  { border: "border-[#FAB800]", bg: "bg-[#FFF9D9]" },
  { border: "border-[#FF8A4C]", bg: "bg-[#FFF0E8]" },
  { border: "border-[#56C7FF]", bg: "bg-[#EAF8FF]" },
  { border: "border-[#FAB800]", bg: "bg-[#FFF9D9]" },
];

export default function FeatureSection() {
  const sliderRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  const handlePointerDown = (e) => {
    if (!sliderRef.current) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    isDragging.current = true;
    startX.current = e.clientX;
    scrollStart.current = sliderRef.current.scrollLeft;

    sliderRef.current.classList.add("is-dragging");
    sliderRef.current.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current || !sliderRef.current) return;

    e.preventDefault();

    const x = e.clientX;
    const walk = x - startX.current;

    sliderRef.current.scrollLeft = scrollStart.current - walk;
  };

  const handlePointerUp = (e) => {
    if (!sliderRef.current) return;

    isDragging.current = false;
    sliderRef.current.classList.remove("is-dragging");

    if (sliderRef.current.hasPointerCapture?.(e.pointerId)) {
      sliderRef.current.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section id="fitur" className="feature-section relative overflow-hidden bg-[#FFFDF8] py-12 md:py-16">
      {/* TITLE */}
      <div className="feature-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-8 md:mb-10"
        >
          <h2 className="font-heading text-[28px] font-bold leading-tight text-[#173B75] sm:text-[34px] md:text-[40px]">
            Fitur Unggulan{" "}
            <span className="text-[#F66606]">ME</span>
            <span className="text-[#009EFF]">JIKU</span>
          </h2>
        </motion.div>
      </div>

      {/* SLIDER */}
      <div
        ref={sliderRef}
        className="feature-slider scrollbar-hide"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="flex w-max items-stretch gap-5 md:gap-6">
          {features.map((item, i) => {
            const style = cardStyles[i % cardStyles.length];

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.06,
                  ease: "easeOut",
                }}
                className={`feature-card min-h-[385px] w-[250px] shrink-0 rounded-[18px] border-2 ${style.border} ${style.bg} p-4 shadow-sm sm:w-[270px] md:min-h-[445px] md:w-[315px] md:p-5 lg:w-[335px]`}
              >
                {/* IMAGE */}
                <div className="mx-auto mb-5 h-[178px] w-full max-w-[210px] overflow-hidden rounded-[14px] bg-white sm:h-[192px] sm:max-w-[220px] md:h-[240px] md:max-w-[255px] lg:h-[250px] lg:max-w-[265px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    draggable={false}
                    onDragStart={(e) => e.preventDefault()}
                    className="h-full w-full select-none object-cover"
                  />
                </div>

                {/* TEXT */}
                <div className="mx-auto max-w-[220px] md:max-w-[255px] lg:max-w-[270px]">
                  <h3 className="font-body text-[15px] font-extrabold leading-[21px] text-black md:text-[16px] md:leading-[22px]">
                    {item.title}
                  </h3>

                  <p className="mt-3 font-body text-[12px] leading-5 text-[#2D2D2D] md:text-[13px] md:leading-6">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .feature-section {
          --container-max: 1200px;
          --side-padding: 20px;
        }

        .feature-container {
          width: 100%;
          max-width: var(--container-max);
          margin-left: auto;
          margin-right: auto;
          padding-left: var(--side-padding);
          padding-right: var(--side-padding);
        }

        .feature-slider {
          width: 100vw;
          margin-left: 50%;
          transform: translateX(-50%);

          overflow-x: auto;
          overflow-y: hidden;

          padding-top: 8px;
          padding-bottom: 16px;

          padding-left: max(
            var(--side-padding),
            calc((100vw - var(--container-max)) / 2 + var(--side-padding))
          );

          padding-right: 20px;

          cursor: grab;
          user-select: none;
          scroll-behavior: smooth;
          overscroll-behavior-x: contain;
          touch-action: pan-x;
        }

        .feature-slider.is-dragging {
          cursor: grabbing;
          scroll-behavior: auto;
        }

        .feature-card {
          transform: none !important;
        }

        .feature-card:hover {
          transform: none !important;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        @media (min-width: 640px) {
          .feature-section {
            --side-padding: 24px;
          }
        }

        @media (min-width: 768px) {
          .feature-section {
            --side-padding: 48px;
          }
        }

        @media (min-width: 1280px) {
          .feature-section {
            --side-padding: 0px;
          }

          .feature-container {
            padding-left: 0;
            padding-right: 0;
          }

          .feature-slider {
            padding-left: calc((100vw - var(--container-max)) / 2);
            padding-right: 20px;
          }
        }
      `}</style>
    </section>
  );
}