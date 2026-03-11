"use client";

import { useTranslation } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 md:gap-12 md:grid-cols-3">
          {/* Logo + tagline */}
          <div>
            <h3 className="font-serif text-2xl font-semibold tracking-elegant">
              Allure Hostess
            </h3>
            <p className="mt-3 text-sm text-cream/60">{t("footer.tagline")}</p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-semibold tracking-wide-elegant text-gold uppercase">
              {t("footer.links")}
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-cream/70">
              <li><a href="#about" className="transition-colors hover:text-gold">{t("nav.about")}</a></li>
              <li><a href="#models" className="transition-colors hover:text-gold">{t("nav.models")}</a></li>
              <li><a href="#events" className="transition-colors hover:text-gold">{t("nav.events")}</a></li>
              <li><a href="#contact" className="transition-colors hover:text-gold">{t("nav.contact")}</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs font-semibold tracking-wide-elegant text-gold uppercase">
              {t("footer.social")}
            </h4>
            <div className="mt-4 flex gap-4">
              <a
                href="https://www.instagram.com/allure.hostess/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/70 transition-colors hover:text-gold"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              {/* <a
                href="https://www.facebook.com/allurehostess"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/70 transition-colors hover:text-gold"
                aria-label="Facebook"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a> */}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-cream/10 pt-6 text-center text-xs text-cream/40">
          {t("footer.copyright")}
        </div>
      </div>
    </footer>
  );
}
