"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const amounts = ["10 \u20ac", "30 \u20ac", "60 \u20ac", "125 \u20ac", "255 \u20ac", "650 \u20ac"];

export default function GeschenkartePage() {
  const t = useTranslations("giftCard");
  const [selectedAmount, setSelectedAmount] = useState(0);
  const [customAmount, setCustomAmount] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [forOther, setForOther] = useState(true);

  return (
    <main className="bg-navy-900 min-h-screen py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Left: Gift card image */}
          <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden">
            <Image
              src="/assets/Geschenkgutschein/Geschenkgutschein-01-optimized.webp"
              alt="Ersatzteil Geschenkkarte"
              fill
              className="object-cover"
            />
          </div>

          {/* Right: Form */}
          <div className="space-y-6">
            <h1 className="text-4xl font-black text-white">{t("heading")}</h1>
            <p className="text-orange-500 text-4xl font-black">{amounts[selectedAmount]}</p>
            <p className="text-white/70">{t("description")}</p>
            <p className="text-white/50 text-sm">{t("note")}</p>
            <p className="text-white/50 text-sm">{t("pdfNote")}</p>

            {/* Amount selector */}
            <div>
              <label className="text-white/70 text-sm font-medium mb-3 block">{t("amount")}</label>
              <div className="flex flex-wrap gap-2">
                {amounts.map((amt, i) => (
                  <button
                    key={i}
                    onClick={() => { setSelectedAmount(i); setCustomAmount(false); }}
                    className={["px-4 py-2 rounded-full border text-sm font-semibold transition-all", selectedAmount === i && !customAmount ? "bg-orange-500 border-orange-500 text-white" : "border-white/30 text-white hover:border-orange-500"].join(" ")}
                  >
                    {amt}
                  </button>
                ))}
                <button
                  onClick={() => setCustomAmount(true)}
                  className={["px-4 py-2 rounded-full border text-sm font-semibold transition-all", customAmount ? "bg-orange-500 border-orange-500 text-white" : "border-white/30 text-white hover:border-orange-500"].join(" ")}
                >
                  {t("otherAmount")}
                </button>
              </div>
              {customAmount && (
                <input
                  type="number"
                  placeholder="Betrag eingeben"
                  className="mt-3 w-full bg-navy-700 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-orange-500"
                />
              )}
            </div>

            {/* Quantity */}
            <div>
              <label className="text-white/70 text-sm font-medium mb-3 block">{t("quantity")}</label>
              <div className="flex items-center gap-4 bg-navy-700 rounded-full px-4 py-2 w-fit">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
                  <Minus className="w-4 h-4 text-white" />
                </button>
                <span className="text-white font-bold w-8 text-center">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
                  <Plus className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            {/* For whom */}
            <div>
              <label className="text-white/70 text-sm font-medium mb-3 block">{t("forWhom")}</label>
              <div className="flex gap-3">
                <button
                  onClick={() => setForOther(true)}
                  className={["flex-1 py-3 rounded-full border font-semibold text-sm transition-all", forOther ? "bg-orange-500 border-orange-500 text-white" : "border-white/30 text-white hover:border-orange-500"].join(" ")}
                >
                  {t("forOther")}
                </button>
                <button
                  onClick={() => setForOther(false)}
                  className={["flex-1 py-3 rounded-full border font-semibold text-sm transition-all", !forOther ? "bg-orange-500 border-orange-500 text-white" : "border-white/30 text-white hover:border-orange-500"].join(" ")}
                >
                  {t("forSelf")}
                </button>
              </div>
            </div>

            {/* Email field */}
            {forOther && (
              <div className="space-y-3">
                <div>
                  <label className="text-white/70 text-sm font-medium mb-1 block">{t("recipientEmail")}</label>
                  <input type="email" className="w-full bg-navy-700 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500" />
                </div>
                <div>
                  <label className="text-white/70 text-sm font-medium mb-1 block">{t("recipientName")}</label>
                  <input type="text" className="w-full bg-navy-700 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500" />
                </div>
              </div>
            )}

            <p className="text-white/40 text-xs">{t("validity")}</p>

            <button className="w-full btn-orange py-4 rounded-full text-lg font-bold">
              {t("cta")}
            </button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
