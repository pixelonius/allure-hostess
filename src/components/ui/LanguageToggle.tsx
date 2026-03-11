"use client";

import { motion } from "framer-motion";
import { useTranslation } from "@/context/LanguageContext";

export default function LanguageToggle() {
  const { lang, setLang } = useTranslation();

  return (
    <div className="relative flex items-center rounded-full bg-charcoal/10 p-0.5 text-sm font-medium">
      <button
        onClick={() => setLang("ro")}
        className={`relative z-10 rounded-full px-4 py-1.5 transition-colors ${
          lang === "ro" ? "text-cream" : "text-charcoal"
        }`}
      >
        RO
      </button>
      <button
        onClick={() => setLang("en")}
        className={`relative z-10 rounded-full px-4 py-1.5 transition-colors ${
          lang === "en" ? "text-cream" : "text-charcoal"
        }`}
      >
        EN
      </button>
      <motion.div
        layoutId="lang-pill"
        className="absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] rounded-full bg-charcoal"
        animate={{ left: lang === "ro" ? "2px" : "calc(50% + 2px)" }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      />
    </div>
  );
}
