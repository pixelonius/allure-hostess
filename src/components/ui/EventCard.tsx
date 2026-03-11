"use client";

import { useTranslation } from "@/context/LanguageContext";
import type { EventItem } from "@/data/events";

function formatDate(dateStr: string, lang: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString(lang === "ro" ? "ro-RO" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function EventCard({ event, featured = false }: { event: EventItem; featured?: boolean }) {
  const { lang } = useTranslation();

  return (
    <div
      className={`group relative overflow-hidden rounded-sm bg-cream-dark ${
        featured ? "aspect-[16/9]" : "aspect-[4/3]"
      }`}
    >
      {/* Placeholder gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream-dark via-[#E8E0D4] to-cream-dark" />

      {/* Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-charcoal/60 via-charcoal/20 to-transparent p-4 sm:p-6 transition-all md:from-charcoal/0 md:via-transparent md:group-hover:from-charcoal/60 md:group-hover:via-charcoal/20">
        <div className="translate-y-0 opacity-100 md:translate-y-4 md:opacity-0 md:transition-all md:duration-300 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <p className="text-xs tracking-elegant text-gold-light uppercase">
            {formatDate(event.date, lang)}
          </p>
          <h3 className={`mt-1 font-serif font-semibold text-cream ${featured ? "text-lg sm:text-2xl" : "text-base sm:text-lg"}`}>
            {event.title[lang]}
          </h3>
          {featured && (
            <p className="mt-2 max-w-xl text-sm text-cream/80">
              {event.description[lang]}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
