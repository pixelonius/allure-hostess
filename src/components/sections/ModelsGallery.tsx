"use client";

import { useTranslation } from "@/context/LanguageContext";
import SectionReveal from "@/components/ui/SectionReveal";
import PhotoCarousel from "@/components/ui/PhotoCarousel";

interface ModelsGalleryProps {
  photos: string[];
}

export default function ModelsGallery({ photos }: ModelsGalleryProps) {
  const { t } = useTranslation();

  return (
    <section id="models" className="overflow-hidden bg-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionReveal>
          <div className="text-center">
            <h2 className="font-serif text-3xl font-light tracking-elegant text-charcoal sm:text-4xl md:text-5xl">
              {t("models.title")}
            </h2>
            <div className="mt-4 mx-auto h-px w-12 bg-gold" />
            <p className="mt-4 text-sm tracking-elegant text-charcoal/50 uppercase">
              {t("models.subtitle")}
            </p>
          </div>
        </SectionReveal>
      </div>

      {/* Full-bleed carousel outside the max-w container */}
      <div className="mt-16">
        <PhotoCarousel photos={photos} />
      </div>
    </section>
  );
}
