"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import { motion } from "framer-motion";

const stepIcons = [
  "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_1-Anfrage.webp",
  "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_3-Hinschicken.webp",
  "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_4-Scanning.webp",
  "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_6-3D-Druck.webp",
  "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_7-Rückversand.webp",
];

// Step 1=cream/white, 2=blue, 3=orange, 4=white, 5=blue
const stepColors = ["white", "blue", "orange", "white", "blue"] as const;

export default function ProcessSteps() {
  const t = useTranslations("process");

  const steps = [1, 2, 3, 4, 5] as const;

  return (
    <section className="bg-navy-900 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Heading sticky */}
          <div className="lg:sticky lg:top-28">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-none mb-4">
                {t("heading")}
              </h2>
              <div className="w-20 h-1.5 bg-orange-500 mb-6 rounded-full" />
              <p className="text-white/70 text-lg">{t("subheading")}</p>
              {/* Orange arrow pointing right */}
              <div className="mt-6 hidden lg:block">
                <svg width="140" height="60" viewBox="0 0 140 60" fill="none">
                  <path d="M10 30 Q70 10 120 40" stroke="#e8611a" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
                  <path d="M108 34 L120 40 L112 30" stroke="#e8611a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                </svg>
              </div>
            </motion.div>
          </div>

          {/* Right: Steps */}
          <div className="space-y-5">
            {steps.map((num, idx) => {
              const color = stepColors[idx];
              const isOrange = color === "orange";
              const isBlue = color === "blue";

              let cardClass = "";
              let numberClass = "";
              let textClass = "";
              if (isOrange) {
                cardClass = "bg-orange-500 text-white";
                numberClass = "border-white text-white";
                textClass = "text-white/90";
              } else if (isBlue) {
                cardClass = "bg-blue-light-200 text-navy-900";
                numberClass = "border-navy-800 text-navy-800";
                textClass = "text-navy-700";
              } else {
                cardClass = "bg-white text-navy-900";
                numberClass = "border-orange-500 text-orange-500";
                textClass = "text-navy-700";
              }

              return (
                <motion.div
                  key={num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`rounded-2xl p-6 flex items-center gap-6 ${cardClass}`}
                >
                  {/* Step number circle */}
                  <div
                    className={`flex-shrink-0 w-14 h-14 rounded-full border-2 flex items-center justify-center font-black text-lg ${numberClass}`}
                  >
                    {t(`steps.${num}.number`)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-black text-xl mb-1">
                      {t(`steps.${num}.title`)}
                    </h3>
                    <p className={`text-sm leading-relaxed ${textClass}`}>
                      {t(`steps.${num}.description`)}
                    </p>
                  </div>

                  {/* Icon */}
                  <div className="flex-shrink-0 w-20 h-20 relative hidden sm:block">
                    <Image
                      src={stepIcons[idx] ?? stepIcons[0]!}
                      alt={t(`steps.${num}.title`)}
                      fill
                      className="object-contain"
                    />
                  </div>
                </motion.div>
              );
            })}

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.55 }}
            >
              <Link
                href="/prozess"
                className="mt-4 w-full block text-center py-4 px-8 rounded-full border-2 border-orange-500 text-white font-bold text-base hover:bg-orange-500 transition-colors"
              >
                {t("vollstaendigerProzess")}
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
