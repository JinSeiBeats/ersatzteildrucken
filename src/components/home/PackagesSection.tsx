"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { motion, AnimatePresence } from "framer-motion";

type PackageKey = "s" | "m" | "l" | "extra";

const packageImages: Record<PackageKey, string> = {
  s: "/assets/Startseite_B2C/Pakete/small-data/box_14156352-01.webp",
  m: "/assets/Startseite_B2C/Pakete/small-data/box_14156352-02.webp",
  l: "/assets/Startseite_B2C/Pakete/small-data/box_14156352-03.webp",
  extra: "/assets/Startseite_B2C/Pakete/small-data/box_14156352-04.webp",
};

// Sizes come from translation keys: packages.{key}.size

export default function PackagesSection() {
  const t = useTranslations("packages");
  const tLoyalty = useTranslations("loyalty");
  const [activeTab, setActiveTab] = useState<PackageKey>("s");

  const tabs: PackageKey[] = ["s", "m", "l", "extra"];

  const included = t.raw(`${activeTab}.included`) as string[];
  const extras = t.raw(`${activeTab}.extras`) as string[];

  return (
    <section className="bg-cream-100 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-black text-navy-900 text-center mb-12"
        >
          {t("heading")} & {tLoyalty("heading")}
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left: Loyalty Tree Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl border-2 border-gray-200 overflow-hidden"
          >
            <div className="relative h-56 bg-cream-50">
              <Image
                src="/assets/Treuepunkte/Treuepunkte_Baum_illu-01.webp"
                alt="Treuepunkte Baum"
                fill
                className="object-contain p-4"
              />
            </div>
            <div className="p-8 space-y-5">
              <h3 className="text-3xl font-black text-navy-900 text-center">
                {tLoyalty("heading")}
              </h3>
              <div className="space-y-4 text-sm leading-relaxed">
                <p className="text-navy-700">
                  {tLoyalty("description")}
                </p>
                <p className="text-orange-500">
                  {tLoyalty("tree")}
                </p>
                <p className="text-orange-500">
                  <Link href="/loyalty" className="underline font-semibold">
                    {tLoyalty("programLink")}
                  </Link>
                </p>
              </div>
              <Link
                href="/loyalty"
                className="block w-full text-center py-4 rounded-full border-2 border-navy-900 text-navy-900 font-bold hover:bg-navy-900 hover:text-white transition-colors"
              >
                {tLoyalty("programBtn")}
              </Link>
            </div>
          </motion.div>

          {/* Right: Package Tabs + Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex mb-5 gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 rounded-full font-black text-sm transition-all ${
                    activeTab === tab
                      ? "bg-orange-500 text-white shadow-lg"
                      : "bg-navy-900 text-white/70 hover:text-white"
                  }`}
                >
                  {t(`tabs.${tab}`)}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="bg-navy-900 rounded-3xl overflow-hidden"
              >
                <div className="flex flex-col items-center pt-8 pb-4 px-8">
                  <div className="relative w-28 h-28 mb-4">
                    <Image
                      src={packageImages[activeTab]}
                      alt={t(`${activeTab}.title`)}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-3xl font-black text-white mb-1">
                    {t(`${activeTab}.title`)}
                  </h3>
                  <p className="text-white/60 text-sm">{t(`${activeTab}.subtitle`)}</p>
                  <p className="text-orange-400 text-3xl font-black mt-1">
                    {t(`${activeTab}.size`)}
                  </p>
                </div>

                <div className="px-8 pb-4">
                  <Link
                    href="/anfrage"
                    className="block w-full text-center py-4 rounded-full bg-white text-navy-900 font-bold hover:bg-orange-500 hover:text-white transition-colors"
                  >
                    {t("goTo")} {t(`tabs.${activeTab}`)}
                  </Link>
                </div>

                <div className="px-8 pb-8 space-y-5">
                  <div>
                    <h4 className="text-white font-bold text-sm mb-3">{t("included")}</h4>
                    <ul className="space-y-2">
                      {included.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-white/80 text-sm">
                          <span className="text-orange-400 mt-0.5 flex-shrink-0">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {extras.length > 0 && (
                    <div>
                      <h4 className="text-white font-bold text-sm mb-3">{t("extras")}</h4>
                      <ul className="space-y-2">
                        {extras.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-white/70 text-sm">
                            <span className="text-blue-light-200 mt-0.5 flex-shrink-0">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
