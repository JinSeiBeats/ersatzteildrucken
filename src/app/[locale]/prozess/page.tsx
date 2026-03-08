"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";

const stepData = [
  { num: "1", img: "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_1-Anfrage.webp" },
  { num: "2", img: "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_2-Pr\u00fcfung-Beratung.webp" },
  { num: "3", img: "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_3-Hinschicken.webp" },
  { num: "4", img: "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_4-Scanning.webp" },
  { num: "5", img: "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_5-Digitale-Reparatur.webp" },
  { num: "6", img: "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_8-Bildschirm.webp" },
  { num: "7", img: "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_6-3D-Druck.webp" },
  { num: "8", img: "/assets/So-funktionierts_Prozess-erklaert/Icons_Prozess_7-R\u00fcckversand.webp" },
];

function StepCard({
  num, title, description, benefits, img, index,
}: {
  num: string; title: string; description: string; benefits: string[]; img: string; index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12 border-b border-white/10 last:border-0"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      <div className={["flex justify-center", !isLeft ? "md:order-2" : ""].join(" ")}>
        <div className="relative w-48 h-48">
          <Image src={img} alt={title} fill className="object-contain" />
        </div>
      </div>
      <div className={!isLeft ? "md:order-1" : ""}>
        <h2 className="text-3xl font-black text-white mb-3">
          <span className="text-orange-500">{num}</span> {title}
        </h2>
        <p className="text-white/70 leading-relaxed mb-4">{description}</p>
        {benefits && benefits.length > 0 && (
          <div>
            <p className="text-white font-semibold text-sm mb-2">Dein Vorteil:</p>
            <ul className="space-y-1">
              {benefits.map((b: string, i: number) => (
                <li key={i} className="flex items-center gap-2 text-orange-400 text-sm">
                  <Check className="w-4 h-4 flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function ProzessPage() {
  const t = useTranslations("prozess");
  const benefits = t.raw("benefits") as string[];
  const whyRef = useRef(null);
  const isInView = useInView(whyRef, { once: true });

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

      <section className="max-w-5xl mx-auto px-4 py-8">
        {stepData.map((s, index) => {
          const step = t.raw("steps." + s.num) as { number: string; title: string; description: string; benefits: string[] };
          return (
            <StepCard
              key={s.num}
              num={step.number}
              title={step.title}
              description={step.description}
              benefits={step.benefits || []}
              img={s.img}
              index={index}
            />
          );
        })}
      </section>

      <section className="bg-navy-800 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2 ref={whyRef} className="text-3xl font-black text-white mb-8 text-center" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
            {t("whyUs")}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {benefits.map((b: string, i: number) => (
              <motion.div key={i} className="flex items-center gap-3 bg-navy-700 rounded-xl p-4" initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4, delay: i * 0.08 }}>
                <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-white/80 text-sm">{b}</span>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/anfrage" className="btn-orange text-lg px-12 py-4 rounded-full inline-block">Jetzt Anfragen</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
