"use client";

import { motion } from "framer-motion";
import { useTranslation } from "@/context/LanguageContext";
import type { Model } from "@/data/models";

export default function ModelCard({ model }: { model: Model }) {
  const { lang } = useTranslation();

  return (
    <motion.div
      className="group relative aspect-[3/4] overflow-hidden rounded-sm bg-cream-dark"
      whileHover="hover"
    >
      {/* Placeholder gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream-dark via-[#EDE6DA] to-cream-dark" />

      {/* Initials as placeholder */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-serif text-4xl text-gold/30">
          {model.name.split(" ").map(n => n[0]).join("")}
        </span>
      </div>

      {/* Hover overlay — always visible on mobile via group-hover + md breakpoint */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-end bg-charcoal/0 pb-6 transition-colors md:group-hover:bg-charcoal/40"
        variants={{
          hover: { backgroundColor: "rgba(26,26,26,0.4)" },
        }}
      >
        <div className="translate-y-0 text-center opacity-100 md:translate-y-4 md:opacity-0 md:transition-all md:duration-300 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <p className="font-serif text-lg font-semibold text-cream drop-shadow-md">
            {model.name}
          </p>
          <p className="mt-1 text-xs tracking-elegant text-cream/80 drop-shadow-md uppercase">
            {model.specialties[lang]}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
