"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const sectionKeys = ["fdm", "sls", "sla"];
const sectionImages = [
  "/assets/Material_Technik/Wie_funktioniert_3D-Druck/Portfolio_3DDruck.jpg",
  "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_6-3D-Druck.webp",
  "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_4-Scanning.webp",
];

export default function Wie3dDruckPage() {
  const t = useTranslations("wie3dDruck");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <main className="bg-navy-900 min-h-screen">
      {/* Hero */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.h1
            className="text-4xl md:text-5xl font-black text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {t("heading")}
          </motion.h1>
          <motion.p
            className="text-white/60 text-lg mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {t("subheading")}
          </motion.p>
          <motion.p
            className="text-white/50 leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t("intro")}
          </motion.p>
        </div>
      </section>

      {/* Method cards */}
      <section ref={ref} className="max-w-5xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sectionKeys.map((key, index) => {
            const sec = t.raw("sections." + key) as { title: string; description: string };
            return (
              <motion.div
                key={key}
                className="bg-navy-700 rounded-2xl p-8"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
              >
                <div className="relative w-20 h-20 mb-6">
                  <Image
                    src={sectionImages[index]}
                    alt={sec.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <h2 className="text-xl font-bold text-white mb-3">{sec.title}</h2>
                <p className="text-white/60 text-sm leading-relaxed">{sec.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Additional info */}
        <motion.div
          className="mt-12 bg-navy-700/50 rounded-2xl p-8 border border-white/10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h2 className="text-2xl font-black text-white mb-4">Die Grundprinzipien des 3D-Drucks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white/70 text-sm leading-relaxed">
            <div>
              <h3 className="text-orange-400 font-semibold mb-2">Schichtweiser Aufbau</h3>
              <p>Beim 3D-Druck wird das Objekt Schicht f\u00fcr Schicht aufgebaut. Je nach Verfahren werden unterschiedliche Materialien und Energiequellen verwendet.</p>
            </div>
            <div>
              <h3 className="text-orange-400 font-semibold mb-2">Digitales Design</h3>
              <p>Ausgangspunkt ist immer ein digitales 3D-Modell (STL, OBJ, STEP). Dieses wird in Schichten zerlegt und an den Drucker \u00fcbertragen.</p>
            </div>
            <div>
              <h3 className="text-orange-400 font-semibold mb-2">Materialvielfalt</h3>
              <p>Von Kunststoffen \u00fcber Metalle bis hin zu Keramik – die Materialauswahl w\u00e4chst st\u00e4ndig und erm\u00f6glicht neue Anwendungen.</p>
            </div>
            <div>
              <h3 className="text-orange-400 font-semibold mb-2">Nachbearbeitung</h3>
              <p>Je nach Verfahren und Anforderung kann eine Nachbearbeitung (Schleifen, Lackieren, H\u00e4rten) notwendig sein.</p>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
