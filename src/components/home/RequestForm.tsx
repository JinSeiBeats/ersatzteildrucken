"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const optionIcons = {
  intact: "/assets/Anfrageformulare_Icons/Icons_Formular_Export-02.webp",
  broken: "/assets/Anfrageformulare_Icons/Icons_Formular_Export-03.webp",
  lost: "/assets/Anfrageformulare_Icons/Icons_Formular_Export-05.webp",
};

type OptionKey = keyof typeof optionIcons;
type CustomerType = "geschaeftskunde" | "privatkunde";

export default function RequestForm() {
  const t = useTranslations("requestForm");
  const [selected, setSelected] = useState<OptionKey | null>(null);
  const [customerType, setCustomerType] = useState<CustomerType>("privatkunde");

  const options: OptionKey[] = ["intact", "broken", "lost"];

  return (
    <section className="bg-navy-900 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-orange-500 rounded-3xl p-8 md:p-12"
        >
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-3">
              {t("heading")}
            </h2>
            <p className="text-white/90 text-lg font-medium">{t("subheading")}</p>
          </div>

          {/* Customer type toggle */}
          <div className="flex justify-center gap-3 mb-8">
            <button
              onClick={() => setCustomerType("geschaeftskunde")}
              className={`px-8 py-3 rounded-full font-bold text-sm transition-colors border-2 ${
                customerType === "geschaeftskunde"
                  ? "bg-white text-navy-900 border-white"
                  : "bg-transparent text-white border-white/60 hover:border-white"
              }`}
            >
              {t("customerType.business")}
            </button>
            <button
              onClick={() => setCustomerType("privatkunde")}
              className={`px-8 py-3 rounded-full font-bold text-sm transition-colors border-2 ${
                customerType === "privatkunde"
                  ? "bg-white text-navy-900 border-white"
                  : "bg-transparent text-white border-white/60 hover:border-white"
              }`}
            >
              {t("customerType.private")}
            </button>
          </div>

          {/* Option Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {options.map((opt, idx) => (
              <motion.button
                key={opt}
                onClick={() => setSelected(opt)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`rounded-2xl p-6 flex flex-col items-center text-center transition-all border-2 ${
                  selected === opt
                    ? "bg-white border-white text-navy-900 shadow-xl"
                    : "bg-white text-navy-900 border-white hover:shadow-lg"
                }`}
              >
                <div className="relative w-20 h-20 mb-4">
                  <Image
                    src={optionIcons[opt]}
                    alt={t(`options.${opt}.title`)}
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="font-black text-base mb-1">
                  {t(`options.${opt}.title`)}
                </h3>
                <p className="text-sm text-navy-600">
                  {t(`options.${opt}.subtitle`)}
                </p>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
