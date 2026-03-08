"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stepIcons = [
  "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_9-Beratung-B2B.webp",
  "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_2-Pr\u00fcfung-Beratung_02.webp",
  "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_3-Hinschicken.webp",
  "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_4-Scanning.webp",
  "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_5-Digitale-Reparatur_02.webp",
  "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_8-Bildschirm.webp",
  "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_6-3D-Druck.webp",
  "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_7-R\u00fcckversand.webp",
];

export default function ProzessUnternehmenPage() {
  const t = useTranslations("prozessUnternehmen");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const steps = ["1","2","3","4","5","6","7","8"];

  return (
    <main className="bg-navy-900 min-h-screen">
      <section className="bg-gradient-to-b from-navy-900 to-navy-800 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 className="text-4xl md:text-5xl font-black text-white mb-4" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            {t("heading")}
          </motion.h1>
          <motion.p className="text-white/60 text-lg" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            {t("subheading")}
          </motion.p>
        </div>
      </section>

      <section ref={ref} className="max-w-5xl mx-auto px-4 py-12">
        <div className="space-y-0">
          {steps.map((num, index) => {
            const step = t.raw("steps." + num) as { number: string; title: string; description: string };
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={num}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12 border-b border-white/10 last:border-0"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.08 }}
              >
                <div className={["flex justify-center", !isLeft ? "md:order-2" : ""].join(" ")}>
                  <div className="relative w-44 h-44">
                    <Image src={stepIcons[index]} alt={step.title} fill className="object-contain" />
                  </div>
                </div>
                <div className={!isLeft ? "md:order-1" : ""}>
                  <div className="text-orange-500 text-5xl font-black mb-2 opacity-30">{num}</div>
                  <h2 className="text-2xl font-black text-white mb-3">{step.title}</h2>
                  <p className="text-white/70 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="bg-cream-100 py-16 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl font-black text-navy-900 mb-6">Bereit, loszulegen?</h2>
          <Link href="/anfrageformular-unternehmen" className="btn-orange text-lg px-12 py-4 rounded-full inline-block">
            {t("cta")}
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
