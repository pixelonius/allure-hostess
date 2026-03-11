"use client";

import { useTranslation } from "@/context/LanguageContext";
import SectionReveal from "@/components/ui/SectionReveal";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="bg-charcoal py-24 text-cream">
      <div className="mx-auto max-w-7xl px-6">
        <SectionReveal>
          <div className="text-center">
            <h2 className="font-serif text-3xl font-light tracking-elegant sm:text-4xl md:text-5xl">
              {t("contact.title")}
            </h2>
            <div className="mt-4 mx-auto h-px w-12 bg-gold" />
            <p className="mt-4 text-sm tracking-elegant text-cream/50 uppercase">
              {t("contact.subtitle")}
            </p>
          </div>
        </SectionReveal>

        <div className="mt-16 flex flex-col gap-12 text-center md:flex-row md:justify-center">
          <SectionReveal delay={0}>
            <h3 className="text-xs font-semibold tracking-wide-elegant text-gold uppercase">
              {t("contact.phone")}
            </h3>
            <a
              href="tel:+40769646760"
              className="mt-3 block font-serif text-lg sm:text-2xl transition-colors hover:text-gold break-all sm:break-normal"
            >
              +40 769 646 760
            </a>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <h3 className="text-xs font-semibold tracking-wide-elegant text-gold uppercase">
              {t("contact.email")}
            </h3>
            <a
              href="mailto:mihaela@allurehostess.ro"
              className="mt-3 block font-serif text-lg sm:text-2xl transition-colors hover:text-gold break-all sm:break-normal"
            >
              mihaela@allurehostess.ro
            </a>
          </SectionReveal>

          {/* <SectionReveal delay={0.2}>
            <h3 className="text-xs font-semibold tracking-wide-elegant text-gold uppercase">
              {t("contact.social")}
            </h3>
            <div className="mt-4 flex justify-center gap-6">
              <a
                href="hhttps://www.instagram.com/allure.hostess/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/70 transition-colors hover:text-gold"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/allurehostess"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/70 transition-colors hover:text-gold"
                aria-label="Facebook"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </SectionReveal> */}
        </div>
      </div>
    </section>
  );
}
