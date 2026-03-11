"use client";

import { useTranslation } from "@/context/LanguageContext";
import SectionReveal from "@/components/ui/SectionReveal";
import EventCard from "@/components/ui/EventCard";
import { events } from "@/data/events";

export default function Events() {
  const { t } = useTranslation();
  const [featured, ...rest] = events;

  return (
    <section id="events" className="bg-cream-dark py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionReveal>
          <div className="text-center">
            <h2 className="font-serif text-3xl font-light tracking-elegant text-charcoal sm:text-4xl md:text-5xl">
              {t("events.title")}
            </h2>
            <div className="mt-4 mx-auto h-px w-12 bg-gold" />
            <p className="mt-4 text-sm tracking-elegant text-charcoal/50 uppercase">
              {t("events.subtitle")}
            </p>
          </div>
        </SectionReveal>

        {/* Featured event */}
        {featured && (
          <SectionReveal className="mt-16">
            <EventCard event={featured} featured />
          </SectionReveal>
        )}

        {/* Rest in grid */}
        {rest.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {rest.map((event, i) => (
              <SectionReveal key={event.id} delay={i * 0.1}>
                <EventCard event={event} />
              </SectionReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
