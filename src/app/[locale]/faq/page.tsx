"use client";

import { useTranslations } from "next-intl";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Search, Lightbulb } from "lucide-react";

type FAQ = { question: string; answer: string };

function AccordionItem({ faq, index }: { faq: FAQ; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="border-b border-white/10 last:border-0"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
      >
        <div className="flex items-center gap-3">
          <Lightbulb className="w-4 h-4 text-orange-400 flex-shrink-0" />
          <span className="text-white font-medium text-sm md:text-base">{faq.question}</span>
        </div>
        <ChevronDown className={["w-5 h-5 text-white/50 flex-shrink-0 transition-transform duration-300", open ? "rotate-180" : ""].join(" ")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-5 pl-7 pr-6">
              <p className="text-white/60 text-sm leading-relaxed whitespace-pre-line">{faq.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

type TabKey = "allgemein" | "reparatur" | "versand" | "unternehmen";

export default function FaqPage() {
  const t = useTranslations("faq");
  const [activeTab, setActiveTab] = useState<TabKey>("allgemein");
  const [search, setSearch] = useState("");

  const tabKeys: TabKey[] = ["allgemein", "reparatur", "versand", "unternehmen"];

  const allFaqs = useMemo(() => {
    const faqs = t.raw(activeTab) as FAQ[];
    if (!search) return faqs;
    const s = search.toLowerCase();
    return faqs.filter((f) => f.question.toLowerCase().includes(s) || f.answer.toLowerCase().includes(s));
  }, [activeTab, search, t]);

  return (
    <main className="bg-navy-900 min-h-screen">
      {/* Hero */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-10">
            <motion.h1
              className="text-4xl md:text-5xl font-black text-orange-500 italic"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {t("heading")}
            </motion.h1>
            {/* Search */}
            <motion.div
              className="relative w-full md:w-72"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="w-full bg-navy-700 border border-white/20 rounded-full pl-11 pr-4 py-3 text-white text-sm placeholder-white/40 focus:outline-none focus:border-orange-500 transition-colors"
              />
            </motion.div>
          </div>

          {/* Tabs */}
          <motion.div
            className="flex flex-wrap gap-2 mb-8 border-b border-white/10 pb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {tabKeys.map((tab) => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setSearch(""); }}
                className={["px-5 py-2 rounded-none font-semibold text-sm transition-all border-b-2 -mb-[17px]", activeTab === tab ? "text-orange-400 border-orange-400" : "text-white/60 border-transparent hover:text-white"].join(" ")}
              >
                {t("categories." + tab)}
              </button>
            ))}
          </motion.div>

          {/* FAQ List */}
          <div className="space-y-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab + search}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {allFaqs.length === 0 ? (
                  <p className="text-white/40 py-8 text-center">Keine Ergebnisse gefunden.</p>
                ) : (
                  allFaqs.map((faq, index) => (
                    <AccordionItem key={faq.question} faq={faq} index={index} />
                  ))
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </main>
  );
}
