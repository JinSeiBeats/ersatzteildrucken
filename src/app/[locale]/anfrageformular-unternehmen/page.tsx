"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Wrench, Zap, Handshake, Package, Cpu, HelpCircle } from "lucide-react";

const serviceIcons = [
  { key: "ersatzteilservice", icon: Wrench },
  { key: "expressService", icon: Zap },
  { key: "partnerWerden", icon: Handshake },
  { key: "serienproduktion", icon: Package },
  { key: "produktEntwicklung", icon: Cpu },
  { key: "individuelleAnfrage", icon: HelpCircle },
];

export default function AnfrageformularUnternehmenPage() {
  const t = useTranslations("anfrageUnternehmen");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <main className="bg-navy-900 min-h-screen flex items-center justify-center py-16 px-4">
      <div className="max-w-4xl w-full">
        <motion.div
          ref={ref}
          className="bg-orange-500 rounded-3xl p-8 md:p-12"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl md:text-4xl font-black text-navy-900 text-center mb-3">
            {t("heading")}
          </h1>
          <p className="text-navy-900/70 text-center text-lg mb-10">{t("subheading")}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {serviceIcons.map(({ key, icon: Icon }, index) => (
              <motion.button
                key={key}
                className="bg-white rounded-2xl p-8 flex flex-col items-center gap-4 text-center shadow-md hover:scale-105 transition-transform cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <Icon className="w-10 h-10 text-navy-700 stroke-1" />
                <span className="font-semibold text-navy-900 text-sm">{t("services." + key)}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}
