"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function WaldPage() {
  const t = useTranslations("wald");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <main className="bg-navy-900 min-h-screen">
      {/* Hero */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.h1
            className="text-4xl md:text-5xl font-black text-orange-500 mb-6 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {t("heading")}
          </motion.h1>
          <motion.p
            className="text-white/70 text-lg text-center mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t("description")}
          </motion.p>

          {/* Forest photo */}
          <motion.div
            className="relative w-full h-64 md:h-96 rounded-3xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Image
              src="/assets/Wir-pflanzen-einen-Wald/Bilder__fetch_2025_4_1__neuer_wald_drohne.webp"
              alt="Wald - PLANT-MY-TREE"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Mission section */}
      <section ref={ref} className="py-16 px-4 bg-navy-800">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="text-orange-500 font-bold text-sm uppercase tracking-wide mb-3">{t("subheading")}</div>
              <h2 className="text-3xl font-black text-white mb-4">{t("partnership")}</h2>
              <p className="text-white/70 leading-relaxed mb-6">{t("partnershipDesc")}</p>
              <button className="btn-orange px-8 py-4 rounded-full">{t("cta")}</button>
            </motion.div>
            <motion.div
              className="relative h-72 rounded-2xl overflow-hidden"
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Image
                src="/assets/Wir-pflanzen-einen-Wald/Bilder__fetch_2025_4_1__s\u00f6ren_andriko.webp"
                alt="Baum pflanzen"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* PLANT-MY-TREE partnership */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-navy-700 rounded-3xl p-10 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="text-5xl mb-4">🌳</div>
            <h3 className="text-2xl font-black text-white mb-3">PLANT-MY-TREE Partnership</h3>
            <p className="text-white/60 mb-6">
              Gemeinsam mit PLANT-MY-TREE pflanzen wir echte B\u00e4ume in deutschen W\u00e4ldern. 
              Jeder Baum wird GPS-genau dokumentiert und du erh\u00e4ltst ein pers\u00f6nliches Zertifikat.
            </p>
            <div className="relative h-48 rounded-2xl overflow-hidden">
              <Image
                src="/assets/Wir-pflanzen-einen-Wald/Bilder__fetch_2023_PLANT-MY-TREE-005.webp"
                alt="PLANT-MY-TREE"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
