"use client";

import { useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";

const optionIcons = {
  intact: "/assets/Anfrageformulare_Icons/Icons_Formular_Export-02.webp",
  broken: "/assets/Anfrageformulare_Icons/Icons_Formular_Export-03.webp",
  lost: "/assets/Anfrageformulare_Icons/Icons_Formular_Export-05.webp",
};

type OptionKey = "intact" | "broken" | "lost";

const options: { key: OptionKey; title: string; subtitle: string }[] = [
  { key: "intact", title: "Mein Teil ist heile", subtitle: "1:1 Kopie" },
  { key: "broken", title: "Mein Teil ist kaputt", subtitle: "Reparaturservice" },
  { key: "lost", title: "Mein Teil ist verloren gegangen", subtitle: "Rekonstruktion" },
];

const packages = [
  {
    key: "s",
    label: "S",
    title: "S Paket",
    size: "0 – 5 cm",
    price: "Ab 89 €",
    image: "/assets/Startseite_B2C/Pakete/small-data/box_14156352-01.webp",
    features: ["Persönliche Beratung", "3D Scan", "1:1 Kopie (SLS/FDM)", "Versicherter Versand"],
  },
  {
    key: "m",
    label: "M",
    title: "M Paket",
    size: "5 – 15 cm",
    price: "Ab 149 €",
    image: "/assets/Startseite_B2C/Pakete/small-data/box_14156352-02.webp",
    features: ["Persönliche Beratung", "3D Scan", "1:1 Kopie (SLS/FDM)", "Versicherter Versand"],
  },
  {
    key: "l",
    label: "L",
    title: "L Paket",
    size: "15 – 30 cm",
    price: "Ab 229 €",
    image: "/assets/Startseite_B2C/Pakete/small-data/box_14156352-03.webp",
    features: ["Persönliche Beratung", "3D Scan", "1:1 Kopie (SLS/FDM)", "Versicherter Versand"],
  },
  {
    key: "extra",
    label: "EXTRA",
    title: "EXTRA Paket",
    size: "30+ cm",
    price: "Auf Anfrage",
    image: "/assets/Startseite_B2C/Pakete/small-data/box_14156352-04.webp",
    features: ["Persönliche Beratung", "CT-Scan", "1:1 Kopie", "Versicherter Versand"],
  },
];

type Step = 1 | 2 | 3;

export default function AnfragePage() {
  const [step, setStep] = useState<Step>(1);
  const [selectedOption, setSelectedOption] = useState<OptionKey | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", description: "" });

  return (
    <div className="min-h-screen bg-navy-900 py-16">
      <div className="max-w-4xl mx-auto px-4">
        {/* Steps indicator */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {([1, 2, 3] as Step[]).map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm transition-colors ${
                step >= s ? "bg-orange-500 text-white" : "bg-navy-700 text-white/50"
              }`}>
                {s}
              </div>
              {s < 3 && <div className={`w-16 h-0.5 ${step > s ? "bg-orange-500" : "bg-navy-700"}`} />}
            </div>
          ))}
        </div>

        {/* Step 1: Choose condition */}
        {step === 1 && (
          <div>
            <div className="text-center mb-10">
              <h1 className="text-4xl font-black text-white mb-3">Ersatzteilformular</h1>
              <p className="text-white/70 text-lg">Was trifft auf Dein Teil zu?</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {options.map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setSelectedOption(opt.key)}
                  className={`rounded-2xl p-6 flex flex-col items-center text-center transition-all border-2 ${
                    selectedOption === opt.key
                      ? "bg-white border-orange-500 shadow-xl"
                      : "bg-navy-800 border-navy-700 hover:border-orange-500/50"
                  }`}
                >
                  <div className="relative w-20 h-20 mb-4">
                    <Image src={optionIcons[opt.key]} alt={opt.title} fill className="object-contain" />
                  </div>
                  <h3 className={`font-black text-base mb-1 ${selectedOption === opt.key ? "text-navy-900" : "text-white"}`}>
                    {opt.title}
                  </h3>
                  <p className={`text-sm ${selectedOption === opt.key ? "text-navy-600" : "text-white/60"}`}>
                    {opt.subtitle}
                  </p>
                </button>
              ))}
            </div>
            <div className="text-center">
              <button
                disabled={!selectedOption}
                onClick={() => setStep(2)}
                className="bg-orange-500 hover:bg-orange-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-4 px-12 rounded-full text-lg transition-colors"
              >
                Weiter →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Choose package */}
        {step === 2 && (
          <div>
            <div className="text-center mb-10">
              <h2 className="text-3xl font-black text-white mb-3">Paket wählen</h2>
              <p className="text-white/70">Wie groß ist Dein Teil?</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {packages.map((pkg) => (
                <button
                  key={pkg.key}
                  onClick={() => setSelectedPackage(pkg.key)}
                  className={`rounded-2xl p-6 text-left transition-all border-2 ${
                    selectedPackage === pkg.key
                      ? "bg-navy-700 border-orange-500 shadow-xl"
                      : "bg-navy-800 border-navy-700 hover:border-orange-500/50"
                  }`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative w-16 h-16 flex-shrink-0">
                      <Image src={pkg.image} alt={pkg.title} fill className="object-contain" />
                    </div>
                    <div>
                      <h3 className="text-white font-black text-xl">{pkg.title}</h3>
                      <p className="text-white/60 text-sm">{pkg.size}</p>
                      <p className="text-orange-400 font-bold">{pkg.price}</p>
                    </div>
                  </div>
                  <ul className="space-y-1">
                    {pkg.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-white/70 text-sm">
                        <span className="text-orange-400">•</span> {f}
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>
            <div className="flex gap-4 justify-center">
              <button onClick={() => setStep(1)} className="border-2 border-white/30 text-white font-bold py-3 px-8 rounded-full hover:border-white transition-colors">
                ← Zurück
              </button>
              <button
                disabled={!selectedPackage}
                onClick={() => setStep(3)}
                className="bg-orange-500 hover:bg-orange-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-4 px-12 rounded-full transition-colors"
              >
                Weiter →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Contact details */}
        {step === 3 && (
          <div>
            <div className="text-center mb-10">
              <h2 className="text-3xl font-black text-white mb-3">Deine Kontaktdaten</h2>
              <p className="text-white/70">Wir melden uns schnellstmöglich bei Dir</p>
            </div>
            <div className="bg-navy-800 rounded-3xl p-8 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-white/70 text-sm mb-1 block">Dein Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-navy-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder-white/30"
                    placeholder="Max Mustermann"
                  />
                </div>
                <div>
                  <label className="text-white/70 text-sm mb-1 block">E-Mail *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-navy-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder-white/30"
                    placeholder="max@example.de"
                  />
                </div>
              </div>
              <div>
                <label className="text-white/70 text-sm mb-1 block">Telefon (optional)</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-navy-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder-white/30"
                  placeholder="+49 ..."
                />
              </div>
              <div>
                <label className="text-white/70 text-sm mb-1 block">Beschreibe Dein Teil *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="w-full bg-navy-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder-white/30 resize-none"
                  placeholder="Beschreibe kurz das Teil: Wo war es verbaut? Was ist kaputt? Welches Material vermutlich?"
                />
              </div>

              {/* Summary */}
              <div className="bg-navy-700/50 rounded-xl p-4 text-sm text-white/70">
                <p><span className="text-white font-semibold">Zustand:</span> {options.find(o => o.key === selectedOption)?.title}</p>
                <p><span className="text-white font-semibold">Paket:</span> {packages.find(p => p.key === selectedPackage)?.title}</p>
              </div>

              <div className="flex gap-4 justify-center pt-2">
                <button onClick={() => setStep(2)} className="border-2 border-white/30 text-white font-bold py-3 px-8 rounded-full hover:border-white transition-colors">
                  ← Zurück
                </button>
                <button
                  onClick={() => alert("Anfrage gesendet! Wir melden uns bald bei Dir.")}
                  className="bg-orange-500 hover:bg-orange-400 text-white font-black py-4 px-12 rounded-full transition-colors"
                >
                  Anfrage absenden ✓
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Trust badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-white/50 text-xs">
          <span>✓ Versicherter Versand</span>
          <span>✓ Persönliche Beratung</span>
          <span>✓ Made in Germany</span>
          <span>✓ 1-2 Wochen Lieferzeit</span>
        </div>
      </div>
    </div>
  );
}
