"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const sectionKeys = ["nachfertigung", "rapidPrototyping", "kleinserie", "vorrichtungen"];

export default function PortfolioPage() {
  const t = useTranslations("portfolio");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <main className="bg-navy-900 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-navy-900 to-navy-800 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {t("heading")}
          </motion.h1>
          <motion.p
            className="text-white/60 text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t("subheading")}
          </motion.p>
        </div>
      </section>

      {/* Sections */}
      <section ref={ref} className="max-w-5xl mx-auto px-4 py-12 space-y-16">
        {sectionKeys.map((key, index) => {
          const sec = t.raw("sections." + key) as { title: string; description: string; example: string };
          const isLeft = index % 2 === 0;
          return (
            <motion.div
              key={key}
              className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={!isLeft ? "md:order-2" : ""}>
                <div className="w-12 h-1 bg-orange-500 mb-4" />
                <h2 className="text-3xl font-black text-white mb-4">{sec.title}</h2>
                <div className="mb-4">
                  <h3 className="text-orange-400 font-semibold text-sm mb-2">{t("wasFuerDich")}</h3>
                  <p className="text-white/70 leading-relaxed">{sec.description}</p>
                </div>
                <div>
                  <h3 className="text-orange-400 font-semibold text-sm mb-2">{t("praxisbeispiel")}</h3>
                  <p className="text-white/60 text-sm italic leading-relaxed">{sec.example}</p>
                </div>
              </div>
              <div className={["bg-navy-700 rounded-2xl h-64 flex items-center justify-center", !isLeft ? "md:order-1" : ""].join(" ")}>
                <div className="text-white/20 text-6xl font-black">{(index + 1).toString().padStart(2, "0")}</div>
              </div>
            </motion.div>
          );
        })}
      </section>

      <section className="bg-orange-500 py-16 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl font-black text-navy-900 mb-4">Bereit f\u00fcr Ihr n\u00e4chstes Projekt?</h2>
          <Link href="/anfrageformular-unternehmen" className="bg-navy-900 text-white font-bold px-12 py-4 rounded-full inline-block hover:bg-navy-800 transition-colors">
            Jetzt anfragen
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
