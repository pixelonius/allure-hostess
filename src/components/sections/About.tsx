"use client";

import Image from "next/image";
import { useTranslation } from "@/context/LanguageContext";
import SectionReveal from "@/components/ui/SectionReveal";

const serviceKeys = [
  "eventHostesses",
  "promoModels",
  "vipHospitality",
  "brandAmbassadors",
] as const;

export default function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="bg-cream-dark py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionReveal>
          <div className="grid items-center gap-12 md:grid-cols-2">
            {/* Image */}
            <div className="aspect-[3/2] overflow-hidden rounded-sm">
              <Image
                src="/images/models/model-9.jpeg"
                alt="Allure Hostess"
                width={800}
                height={1000}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Text */}
            <div>
              <h2 className="font-serif text-3xl font-light tracking-elegant text-charcoal sm:text-4xl md:text-5xl">
                {t("about.title")}
              </h2>
              <div className="mt-4 h-px w-12 bg-gold" />
              <p className="mt-6 leading-relaxed text-charcoal/70">
                {t("about.description")}
              </p>
            </div>
          </div>
        </SectionReveal>

        {/* Services */}
        <SectionReveal className="mt-20">
          <h3 className="text-center font-serif text-3xl font-light tracking-elegant text-charcoal">
            {t("about.servicesTitle")}
          </h3>
          <div className="mt-4 mx-auto h-px w-12 bg-gold" />
        </SectionReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {serviceKeys.map((key, i) => (
            <SectionReveal key={key} delay={i * 0.1}>
              <div className="border-t-2 border-gold/40 bg-cream p-8 rounded-sm">
                <h4 className="font-serif text-xl font-semibold tracking-elegant text-charcoal">
                  {t(`about.services.${key}.title`)}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/60">
                  {t(`about.services.${key}.description`)}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
