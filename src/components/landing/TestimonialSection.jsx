"use client";

import { useEffect, useRef } from "react";
import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";

const cards = [
  "/images/testimonial/testi-1.png",
  "/images/testimonial/testi-2.png",
  "/images/testimonial/testi-3.png",
];

export default function TestimonialSection() {
  const sliderRef = useRef(null);

  const isMouseDragging = useRef(false);
  const isPaused = useRef(false);
  const direction = useRef(1);

  const startX = useRef(0);
  const startScrollLeft = useRef(0);

  const animationRef = useRef(null);
  const resumeTimer = useRef(null);
  const lastAutoScrollTime = useRef(0);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const speed = 0.35;
    let lastTime = 0;

    const animate = (time) => {
      if (!lastTime) lastTime = time;

      const delta = Math.min(time - lastTime, 32);
      lastTime = time;

      const maxScrollLeft = slider.scrollWidth - slider.clientWidth;

      if (
        !isPaused.current &&
        !isMouseDragging.current &&
        maxScrollLeft > 0
      ) {
        if (slider.scrollLeft >= maxScrollLeft - 2) {
          direction.current = -1;
        }

        if (slider.scrollLeft <= 2) {
          direction.current = 1;
        }

        const nextScrollLeft =
          slider.scrollLeft + direction.current * speed * (delta / 16.67);

        lastAutoScrollTime.current = Date.now();

        slider.scrollLeft = Math.max(
          0,
          Math.min(nextScrollLeft, maxScrollLeft)
        );
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      if (resumeTimer.current) {
        clearTimeout(resumeTimer.current);
      }
    };
  }, []);

  const pauseAnimation = () => {
    isPaused.current = true;

    if (resumeTimer.current) {
      clearTimeout(resumeTimer.current);
    }
  };

  const resumeAnimation = (delay = 1200) => {
    if (resumeTimer.current) {
      clearTimeout(resumeTimer.current);
    }

    resumeTimer.current = setTimeout(() => {
      isPaused.current = false;
    }, delay);
  };

  const handleScroll = () => {
    const isAutoScrolling = Date.now() - lastAutoScrollTime.current < 120;

    if (isAutoScrolling) return;

    pauseAnimation();
    resumeAnimation(1400);
  };

  const handleTouchStart = () => {
    pauseAnimation();
  };

  const handleTouchEnd = () => {
    resumeAnimation(1600);
  };

  const handleMouseDown = (e) => {
    if (!sliderRef.current || e.button !== 0) return;

    pauseAnimation();

    isMouseDragging.current = true;
    startX.current = e.pageX;
    startScrollLeft.current = sliderRef.current.scrollLeft;

    sliderRef.current.classList.add("is-dragging");
  };

  const handleMouseMove = (e) => {
    if (!isMouseDragging.current || !sliderRef.current) return;

    e.preventDefault();

    const slider = sliderRef.current;
    const distance = e.pageX - startX.current;
    const maxScrollLeft = slider.scrollWidth - slider.clientWidth;

    const nextScrollLeft = startScrollLeft.current - distance * 1.5;

    slider.scrollLeft = Math.max(0, Math.min(nextScrollLeft, maxScrollLeft));
  };

  const handleMouseUp = () => {
    if (!sliderRef.current) return;

    isMouseDragging.current = false;
    sliderRef.current.classList.remove("is-dragging");

    resumeAnimation(1200);
  };

  const handleMouseLeave = () => {
    if (!isMouseDragging.current || !sliderRef.current) return;

    isMouseDragging.current = false;
    sliderRef.current.classList.remove("is-dragging");

    resumeAnimation(1200);
  };

  return (
    <section className="overflow-hidden bg-[#FFFDF8] pt-4 pb-4 md:pt-10 md:pb-14">
      <Container>
        <div className="max-w-[560px]">
          <SectionTitle title="Apa Kata Mereka?" align="left" />
        </div>
      </Container>

      <div
        ref={sliderRef}
        className="testimonial-slider mt-3 overflow-x-auto scrollbar-hide select-none md:mt-6"
        onScroll={handleScroll}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        <Container>
          <div className="testimonial-track flex w-max gap-4 pr-4 md:gap-5 md:pr-5">
            {cards.map((src, index) => (
              <img
                key={index}
                src={src}
                alt="testimonial"
                draggable={false}
                className="testimonial-img h-auto w-[130vw] max-w-none shrink-0 object-contain sm:w-[118vw] md:w-[68vw] md:max-w-[920px]"
              />
            ))}
          </div>
        </Container>
      </div>

      <style jsx>{`
        .testimonial-slider {
          cursor: grab;
          scroll-behavior: auto;
          overscroll-behavior-x: contain;
          -webkit-overflow-scrolling: touch;
          touch-action: pan-x;
        }

        .testimonial-slider.is-dragging {
          cursor: grabbing;
        }

        .testimonial-img {
          user-select: none;
          -webkit-user-drag: none;
          -webkit-touch-callout: none;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        @media (max-width: 768px) {
          .testimonial-track {
            gap: 10px;
          }
        }
      `}</style>
    </section>
  );
}