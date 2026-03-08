"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill={star <= rating ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={1.5}
          className={`w-5 h-5 ${star <= rating ? "text-orange-400" : "text-gray-400"}`}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsCarousel() {
  const t = useTranslations("testimonials");
  const [current, setCurrent] = useState(0);

  const items = t.raw("items") as Array<{ name: string; rating: number; text: string }>;
  const total = items.length;

  function prev() {
    setCurrent((c) => (c - 1 + total) % total);
  }
  function next() {
    setCurrent((c) => (c + 1) % total);
  }

  // Show 2 testimonials at once on desktop
  const visible = [
    items[current % total],
    items[(current + 1) % total],
  ].filter(Boolean);

  return (
    <section className="bg-cream-100 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-black text-navy-900 mb-10 text-center">
          {t("heading")}
        </h2>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visible.map((item, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-sm space-y-4">
                <StarRating rating={item.rating} />
                <p className="text-navy-900 leading-relaxed italic">"{item.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-navy-700 flex items-center justify-center text-white font-bold text-sm">
                    {item.name.charAt(0)}
                  </div>
                  <span className="font-semibold text-navy-900">{item.name}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-navy-900 text-white flex items-center justify-center hover:bg-orange-500 transition-colors"
              aria-label="Previous"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </button>
            <div className="flex gap-2 items-center">
              {Array.from({ length: total }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${i === current % total ? "bg-orange-500" : "bg-navy-300"}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-navy-900 text-white flex items-center justify-center hover:bg-orange-500 transition-colors"
              aria-label="Next"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
