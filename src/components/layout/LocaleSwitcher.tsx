"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { localeNames, locales } from "@/i18n/config";
import { useTransition } from "react";

export default function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function handleChange(nextLocale: string) {
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  return (
    <div className="flex items-center gap-1">
      {locales.map((loc) => (
        <button
          key={loc}
          onClick={() => handleChange(loc)}
          disabled={isPending}
          className={`text-xs font-semibold px-2 py-1 rounded transition-colors ${
            locale === loc
              ? "bg-orange-500 text-white"
              : "text-white/70 hover:text-white"
          }`}
        >
          {localeNames[loc].slice(0, 2).toUpperCase()}
        </button>
      ))}
    </div>
  );
}
