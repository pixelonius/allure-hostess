"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Text fades out as you scroll
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.3], [0, -60]);

  // Image fades in and subtly scales up, stays contained
  const imageScale = useTransform(scrollYProgress, [0.15, 0.55], [0.9, 1]);
  const imageOpacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.3 + i * 0.2, duration: 0.8, ease: "easeOut" as const },
    }),
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-[250vh]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Solid background */}
        <div className="absolute inset-0 bg-gradient-to-b from-cream via-cream-dark to-[#EDE6DA]" />

        {/* Decorative gold line */}
        <div className="absolute left-1/2 top-1/4 h-px w-24 -translate-x-1/2 bg-gold/40" />

        {/* Text content — fades out on scroll */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="relative z-10 flex h-full items-center justify-center px-6"
        >
          <div className="text-center">
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="font-serif text-4xl font-light tracking-elegant text-charcoal sm:text-5xl md:text-7xl lg:text-8xl"
            >
              Allure
            </motion.div>
            <motion.div
              custom={0.5}
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="mt-1 font-serif text-2xl font-light tracking-wide-elegant text-charcoal/70 sm:text-3xl md:text-5xl"
            >
              Hostess
            </motion.div>

            <motion.div
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="mx-auto mt-6 h-px w-16 bg-gold"
            />

            <motion.p
              custom={1.5}
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="mt-6 font-serif text-xl text-charcoal/60 italic md:text-2xl"
            >
              {t("hero.tagline")}
            </motion.p>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="mt-3 text-sm tracking-elegant text-charcoal/40 uppercase"
            >
              {t("hero.subtitle")}
            </motion.p>
          </div>
        </motion.div>

        {/* Banner image — fades in centered, not full width */}
        <motion.div
          style={{
            opacity: imageOpacity,
            scale: imageScale,
          }}
          className="absolute inset-0 z-20 flex items-center justify-center px-4 sm:px-8 md:px-16 lg:px-24"
        >
          <div className="relative aspect-[3/2] w-full max-w-6xl overflow-hidden rounded-lg">
            <Image
              src="/images/hero/banner.jpeg"
              alt="Allure Hostess team"
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 1200px) 90vw, 1152px"
            />
          </div>
        </motion.div>

        {/* Scroll indicator — only visible before image appears */}
        <motion.div
          style={{ opacity: textOpacity }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="flex flex-col items-center gap-2">
            <div className="h-8 w-px bg-charcoal/20" />
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              className="text-charcoal/30"
            >
              <path
                d="M1 4L6 9L11 4"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
              />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
