"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function MedizintechnikPage() {
  const t = useTranslations("medizintechnik");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const ref2 = useRef(null);
  const isInView2 = useInView(ref2, { once: true });

  const sections = [
    { key: "kosteneffizienz" },
    { key: "nachhaltigkeit" },
  ];

  return (
    <main className="bg-navy-900 min-h-screen">
      {/* Hero */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-black text-white mb-4">{t("heading")}</h1>
              <p className="text-orange-400 text-xl font-semibold mb-4">{t("subheading")}</p>
              <p className="text-white/70 leading-relaxed">{t("intro")}</p>
            </motion.div>
            <motion.div
              className="relative h-80"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Image
                src="/assets/assets/F\u00fcr-Unternehmen_B2B/Medizintechnik/TEAM_Illu-02.webp"
                alt="Medizintechnik"
                fill
                className="object-contain"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section ref={ref} className="bg-cream-100 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sections.map(({ key }, index) => {
              const sec = t.raw("sections." + key) as { title: string; description: string };
              return (
                <motion.div
                  key={key}
                  className="bg-white rounded-2xl p-8 shadow-sm"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <h2 className="text-2xl font-black text-navy-900 mb-4">{sec.title}</h2>
                  <p className="text-navy-700/70 leading-relaxed text-sm">{sec.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional content */}
      <section ref={ref2} className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView2 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h2 className="text-3xl font-black text-white mb-4">
                Individuelle L\u00f6sungen f\u00fcr Medizintechnik
              </h2>
              <p className="text-white/70 mb-4 leading-relaxed">
                Jedes medizinische Ger\u00e4t ist anders – und genau darauf reagieren wir mit unserem individuellen Ersatzteilservice. Die Kombination aus digitaler Reparatur und CAD Neukonstruktion erm\u00f6glicht es uns, Bauteile exakt nach Deinen Anforderungen zu modifizieren.
              </p>
              <p className="text-white/70 mb-6 leading-relaxed">
                Egal ob ein Befestigungsclip verl\u00e4ngert, eine Halterung verst\u00e4rkt oder eine Funktion erg\u00e4nzt werden soll – wir optimieren das Modell gezielt und funktionsgerecht.
              </p>
              <Link href="/anfrageformular-unternehmen" className="btn-orange px-8 py-4 rounded-full inline-block">
                {t("cta")}
              </Link>
            </div>
            <div className="relative h-72">
              <Image
                src="/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_5-Digitale-Reparatur.webp"
                alt="3D Druck Medizintechnik"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
