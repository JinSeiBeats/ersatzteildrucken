"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function LoyaltyPage() {
  const t = useTranslations("loyalty");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const ref2 = useRef(null);
  const isInView2 = useInView(ref2, { once: true });

  const steps = ["1", "2", "3"];
  const stepColors = ["text-orange-400", "text-orange-400", "text-orange-400"];

  return (
    <main className="bg-navy-900 min-h-screen">
      {/* Hero with tree illustration */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="relative w-full h-64 mb-8 rounded-2xl overflow-hidden">
            <Image
              src="/assets/Treuepunkte/Treuepunkte_Baum_illu-01.webp"
              alt="Treuepunkte Baum"
              fill
              className="object-contain"
            />
          </div>
          <motion.h1
            className="text-4xl md:text-5xl font-black text-white mb-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {t("heading")}
          </motion.h1>
          <motion.p
            className="text-white/70 text-xl mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t("subheading")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link
              href="/anfrage"
              className="bg-white/10 border border-white/30 text-white font-semibold px-8 py-3 rounded-full inline-block hover:bg-white/20 transition-colors"
            >
              {t("cta")}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Step cards */}
      <section ref={ref} className="bg-navy-800 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((num, index) => {
              const step = t.raw("steps." + num) as { number: string; title: string; description: string };
              return (
                <motion.div
                  key={num}
                  className="bg-navy-700 rounded-2xl p-8 text-center"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="text-orange-500 text-4xl font-black mb-4">{step.number}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed whitespace-pre-line">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programmstufen */}
      <section ref={ref2} className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView2 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-black text-white mb-2">{t("programStufen")}</h2>
            <p className="text-white/60">{t("programStuferSub")}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { key: "starter", coin: "/assets/Treuepunkte/Treuebonus_Münze_Starter.svg", color: "bg-gray-600" },
              { key: "bronze", coin: "/assets/Treuepunkte/Treuebonus_Münze_bronze.svg", color: "bg-amber-700" },
              { key: "silber", coin: "/assets/Treuepunkte/Treuebonus_Münze_silber.svg", color: "bg-gray-400" },
              { key: "gold", coin: "/assets/Treuepunkte/Treuebonus_Münze_gold.svg", color: "bg-yellow-500" },
            ].map(({ key, coin, color }, index) => (
              <motion.div
                key={key}
                className="bg-navy-800 rounded-2xl p-6 text-center border border-white/10"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView2 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.04 }}
              >
                <div className="relative w-16 h-16 mx-auto mb-4">
                  <Image src={coin} alt={key} fill className="object-contain" />
                </div>
                <h3 className="text-lg font-bold text-white capitalize mb-1">{key.charAt(0).toUpperCase() + key.slice(1)}</h3>
                <Link
                  href="/anfrage"
                  className="mt-4 block btn-orange text-sm py-2 px-4 rounded-full"
                >
                  Jetzt starten
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
