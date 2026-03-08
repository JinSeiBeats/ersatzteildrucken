"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import Image from "next/image";

const galleryImages = [
  "/assets/Startseite_B2C/Galerie_B2C/Galerie-Produktbilder_Ersatzteile_1080x1080-03.webp",
  "/assets/Startseite_B2C/Galerie_B2C/Galerie-Produktbilder_Ersatzteile_1080x1080-05.webp",
  "/assets/Startseite_B2C/Galerie_B2C/Galerie-Produktbilder_Ersatzteile_1080x1080-06.webp",
  "/assets/Startseite_B2C/Galerie_B2C/Galerie-Produktbilder_Ersatzteile_1080x1080-09.webp",
  "/assets/Startseite_B2C/Galerie_B2C/Galerie-Produktbilder_Ersatzteile_1080x1080-10.webp",
];

const galleryKeys = ["kitchen", "boat", "bike", "rv", "garden"] as const;

export default function GallerySlider() {
  const t = useTranslations("gallery");
  const [current, setCurrent] = useState(0);

  function prev() {
    setCurrent((c) => (c - 1 + galleryKeys.length) % galleryKeys.length);
  }
  function next() {
    setCurrent((c) => (c + 1) % galleryKeys.length);
  }

  const key = galleryKeys[current]!;

  return (
    <section className="bg-navy-900 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-black text-white mb-2">{t("heading")}</h2>
        <p className="text-white/70 mb-10">{t("subheading")}</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Image */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-navy-800">
            <Image
              src={galleryImages[current] ?? galleryImages[0]!}
              alt={t(`items.${key}.title`)}
              fill
              className="object-cover"
            />
            {/* Tag */}
            <div className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              {t(`items.${key}.tag`)}
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-black text-white">
              {t(`items.${key}.title`)}
            </h3>
            <p className="text-white/80 leading-relaxed text-lg">
              {t(`items.${key}.description`)}
            </p>

            {/* Thumbnail strip */}
            <div className="flex gap-3">
              {galleryKeys.map((k, idx) => (
                <button
                  key={k}
                  onClick={() => setCurrent(idx)}
                  className={`relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 transition-all ${
                    idx === current ? "ring-2 ring-orange-500 ring-offset-2 ring-offset-navy-900" : "opacity-50 hover:opacity-80"
                  }`}
                >
                  <Image
                    src={galleryImages[idx] ?? galleryImages[0]!}
                    alt={t(`items.${k}.title`)}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex gap-3">
              <button
                onClick={prev}
                className="w-12 h-12 rounded-full bg-navy-700 hover:bg-orange-500 text-white flex items-center justify-center transition-colors"
                aria-label="Previous"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                </svg>
              </button>
              <button
                onClick={next}
                className="w-12 h-12 rounded-full bg-navy-700 hover:bg-orange-500 text-white flex items-center justify-center transition-colors"
                aria-label="Next"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
