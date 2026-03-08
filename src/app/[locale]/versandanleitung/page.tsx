"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle, Package, Truck } from "lucide-react";

const stepImages = [
  "/assets/Versandanleitung/Versandanleitung_Bilder.jpg",
  "/assets/Versandanleitung/Versandanleitung_Bilder2.jpg",
  "/assets/Versandanleitung/Versandanleitung_Bilder3.jpg",
  "/assets/Versandanleitung/Versandanleitung_Bilder.jpg",
];

const stepNums = ["1", "2", "3", "4"];

export default function VersandanleitungPage() {
  const t = useTranslations("versandanleitung");
  const tipsRef = useRef(null);
  const isInView = useInView(tipsRef, { once: true });
  const stepsRef = useRef(null);
  const stepsInView = useInView(stepsRef, { once: true });
  const tips = t.raw("tips") as string[];

  return (
    <main className="bg-navy-900 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-navy-900 to-navy-800 py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 rounded-full px-4 py-2 mb-6">
                <Truck className="w-4 h-4 text-orange-400" />
                <span className="text-orange-400 text-sm font-semibold">{t("subheading")}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
                {t("heading")}
              </h1>
              <p className="text-white/60 text-lg leading-relaxed">
                {t("intro")}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-72 rounded-2xl overflow-hidden"
            >
              <Image
                src="/assets/Versandanleitung/Versandanleitung_Bilder.jpg"
                alt="Versandanleitung"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section ref={stepsRef} className="max-w-5xl mx-auto px-4 py-16 space-y-0">
        {stepNums.map((num, index) => {
          const step = t.raw("steps." + num) as { number: string; title: string; description: string };
          const isLeft = index % 2 === 0;
          return (
            <motion.div
              key={num}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12 border-b border-white/10 last:border-0"
              initial={{ opacity: 0, y: 40 }}
              animate={stepsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              <div className={["flex justify-center", !isLeft ? "md:order-2" : ""].join(" ")}>
                <div className="relative w-full max-w-sm h-56 rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src={stepImages[index]}
                    alt={step.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-navy-900/30" />
                  <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center">
                    <span className="text-white font-black text-lg">{step.number}</span>
                  </div>
                </div>
              </div>
              <div className={!isLeft ? "md:order-1" : ""}>
                <div className="text-orange-500 font-black text-5xl mb-2 opacity-20">{step.number}</div>
                <h2 className="text-2xl font-black text-white mb-3">{step.title}</h2>
                <p className="text-white/60 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Tips section */}
      <section ref={tipsRef} className="bg-navy-800 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <Package className="w-10 h-10 text-orange-400 mx-auto mb-4" />
            <h2 className="text-3xl font-black text-white">{t("tipsHeading")}</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tips.map((tip: string, i: number) => (
              <motion.div
                key={i}
                className="flex items-start gap-3 bg-navy-700 rounded-xl p-5"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <CheckCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm leading-relaxed">{tip}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Second image showcase */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              className="relative h-64 rounded-2xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6 }}
            >
              <Image
                src="/assets/Versandanleitung/Versandanleitung_Bilder2.jpg"
                alt="Verpackung"
                fill
                className="object-cover"
              />
            </motion.div>
            <motion.div
              className="relative h-64 rounded-2xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <Image
                src="/assets/Versandanleitung/Versandanleitung_Bilder3.jpg"
                alt="Versand"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 py-16 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-black text-navy-900 mb-4">
            {t("heading")}
          </h2>
          <Link
            href="/anfrage"
            className="bg-navy-900 text-white font-bold px-12 py-4 rounded-full inline-block hover:bg-navy-800 transition-colors text-lg"
          >
            {t("cta")}
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
