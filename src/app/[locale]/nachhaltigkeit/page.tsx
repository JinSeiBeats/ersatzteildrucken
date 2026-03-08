"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function NachhaltigkeitPage() {
  const t = useTranslations("nachhaltigkeit");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <main className="bg-navy-900 min-h-screen">
      {/* Hero */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.h1
            className="text-4xl md:text-5xl font-black text-orange-500 italic mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {t("heading")}
          </motion.h1>
          <motion.p
            className="text-white/70 text-lg leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t("intro")}
          </motion.p>
        </div>
      </section>

      {/* Reparieren section */}
      <section ref={ref} className="bg-cream-100 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="relative h-64">
              <Image
                src="/assets/Material_Technik/Nachhaltigkeit/Illu_Sammlung-01.webp"
                alt="Nachhaltigkeit"
                fill
                className="object-contain"
              />
            </div>
            <div>
              {(() => {
                const sec = t.raw("sections.reparieren") as { title: string; warum: string; description: string };
                return (
                  <>
                    <h2 className="text-3xl font-black text-navy-900 mb-4">{sec.title}</h2>
                    <p className="text-navy-700/60 font-semibold mb-3">{sec.warum}</p>
                    <p className="text-navy-700/70 leading-relaxed text-sm">{sec.description}</p>
                  </>
                );
              })()}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Kreislauf section */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div>
              {(() => {
                const sec = t.raw("sections.kreislauf") as { title: string; description: string };
                return (
                  <>
                    <h2 className="text-3xl font-black text-white mb-4">{sec.title}</h2>
                    <p className="text-white/70 leading-relaxed">{sec.description}</p>
                  </>
                );
              })()}
            </div>
            <div className="relative h-64">
              <Image
                src="/assets/Material_Technik/Nachhaltigkeit/Illu_Sammlung-02.webp"
                alt="Kreislaufwirtschaft"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-800 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { value: "80%", label: "weniger Materialabfall als subtraktive Fertigung" },
              { value: "100%", label: "recyceltes Versandmaterial" },
              { value: "1 Baum", label: "f\u00fcr jedes 2. gefertigte Ersatzteil" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="text-4xl font-black text-orange-500 mb-2">{stat.value}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
