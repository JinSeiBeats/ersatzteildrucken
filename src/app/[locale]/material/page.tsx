"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";

const materialKeys = ["nylonPA12", "pla", "petg", "asa", "tpu", "resin"];
const materialImages = [
  "/assets/Material_Technik/Material/Material_Illus-02.webp",
  "/assets/Material_Technik/Material/Material_Illus-03.webp",
  "/assets/Material_Technik/Material/Material_Illus-04.webp",
  "/assets/Material_Technik/Material/Material_Illus-05.webp",
  "/assets/Material_Technik/Material/Material_Illus-06.webp",
  "/assets/Material_Technik/Material/Material_Illus-07.webp",
];

export default function MaterialPage() {
  const t = useTranslations("material");
  const heroRef = useRef(null);
  const isInView = useInView(heroRef, { once: true });

  return (
    <main className="bg-cream-100 min-h-screen">
      {/* Hero */}
      <section className="bg-navy-900 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative w-full h-64">
                <Image
                  src="/assets/Material_Technik/Material/Material_Illus-02.webp"
                  alt="Materials"
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-4xl md:text-5xl font-black text-orange-500 mb-4 leading-tight">
                {t("heading")}
              </h1>
              <p className="text-white/60 text-lg">{t("subheading")}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Materials list */}
      <section ref={heroRef} className="max-w-4xl mx-auto px-4 py-16 space-y-12">
        {materialKeys.map((key, index) => {
          const mat = t.raw("materials." + key) as { title: string; verfahren: string; vorteile: string; geeignetFuer: string[] };
          return (
            <motion.div
              key={key}
              className="border-b border-navy-200 pb-12 last:border-0"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <h2 className="text-2xl font-black text-navy-900 mb-3">{mat.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-navy-700/60 text-sm font-semibold uppercase tracking-wide mb-1">{t("verfahren")}</p>
                  <p className="text-navy-800 mb-4 font-medium">{mat.verfahren}</p>
                  <p className="text-navy-700/60 text-sm font-semibold uppercase tracking-wide mb-1">{t("vorteile")}</p>
                  <p className="text-navy-700 text-sm leading-relaxed">{mat.vorteile}</p>
                </div>
                <div>
                  <p className="text-navy-700/60 text-sm font-semibold uppercase tracking-wide mb-3">{t("geeignetFuer")}</p>
                  <ul className="space-y-2">
                    {mat.geeignetFuer.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-navy-700 text-sm">
                        <Check className="w-4 h-4 text-orange-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        })}
      </section>
    </main>
  );
}
