"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);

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
      ref={ref}
      className="relative flex h-screen items-center justify-center overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-gradient-to-b from-cream via-cream-dark to-[#EDE6DA]"
      />

      {/* Decorative gold line */}
      <div className="absolute left-1/2 top-1/4 h-px w-24 -translate-x-1/2 bg-gold/40" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="font-serif text-5xl font-light tracking-elegant text-charcoal sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Allure
        </motion.div>
        <motion.div
          custom={0.5}
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="mt-1 font-serif text-3xl font-light tracking-wide-elegant text-charcoal/70 sm:text-4xl md:text-5xl"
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

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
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
    </section>
  );
}
