"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import LocaleSwitcher from "./LocaleSwitcher";

type DropdownItem = {
  label: string;
  href: string;
};

type NavItem = {
  label: string;
  href?: string;
  dropdown?: DropdownItem[];
};

export default function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItems: NavItem[] = [
    {
      label: t("privatkundenloesung"),
      dropdown: [
        { label: t("dropdown.prozess"), href: "/prozess" },
        { label: t("dropdown.anfrage"), href: "/anfrage" },
        { label: t("dropdown.treueprogramm"), href: "/loyalty" },
        { label: t("dropdown.geschenkkarte"), href: "/geschenkkarte" },
      ],
    },
    {
      label: t("fuerUnternehmen"),
      dropdown: [
        { label: t("dropdown.prozessUnternehmen"), href: "/prozess-unternehmen" },
        { label: t("dropdown.anfrageformularUnternehmen"), href: "/anfrageformular-unternehmen" },
        { label: t("dropdown.portfolio"), href: "/portfolio" },
        { label: t("dropdown.medizintechnik"), href: "/medizintechnik" },
      ],
    },
    {
      label: t("materialTechnik"),
      dropdown: [
        { label: t("dropdown.material"), href: "/material" },
        { label: t("dropdown.wie3dDruckFunktioniert"), href: "/wie-3d-druck-funktioniert" },
      ],
    },
    {
      label: t("hilfeInfo"),
      dropdown: [
        { label: t("dropdown.faq"), href: "/faq" },
        { label: t("dropdown.nachhaltigkeit"), href: "/nachhaltigkeit" },
        { label: t("dropdown.wald"), href: "/wald" },
        { label: t("dropdown.versandanleitung"), href: "/versandanleitung" },
      ],
    },
  ];

  return (
    <header ref={headerRef} className="bg-navy-900 sticky top-0 z-50 shadow-lg">
      {/* Top bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="w-24" />
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/assets/Logo/Ersatzteildrucken.de_Logo-02.png"
            alt="Ersatzteildrucken.de"
            width={220}
            height={44}
            className="h-10 w-auto"
            priority
          />
        </Link>
        <div className="flex items-center gap-3">
          <LocaleSwitcher />
          <button className="hidden md:flex items-center gap-2 text-white hover:text-orange-400 transition-colors text-sm font-medium">
            <span className="w-7 h-7 rounded-full bg-orange-500 flex items-center justify-center text-xs">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clipRule="evenodd" />
              </svg>
            </span>
            {t("anmelden")}
          </button>
          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Desktop Nav pill bar */}
      <nav className="hidden md:block px-4 pb-3">
        <div className="max-w-7xl mx-auto">
          <div
            className="flex items-center rounded-full border border-white/20 bg-navy-800/50 backdrop-blur px-2 py-1"
            style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.08)" }}
          >
            {/* Logo icon in pill */}
            <Link href="/" className="flex-shrink-0 mr-3 p-1">
              <Image
                src="/assets/Logo/Ersatzteildrucken.de_Logo-02.png"
                alt="Logo"
                width={32}
                height={32}
                className="w-8 h-8 object-contain"
              />
            </Link>

            {navItems.map((item) => (
              <div key={item.label} className="relative">
                <button
                  onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                  className={`flex items-center gap-1 px-5 py-2.5 text-sm font-bold transition-colors rounded-full ${
                    openDropdown === item.label
                      ? "text-orange-400"
                      : "text-white hover:text-orange-400"
                  }`}
                >
                  {item.label}
                  {item.dropdown && (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"
                      className={`w-3.5 h-3.5 transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                    </svg>
                  )}
                </button>

                {/* Dropdown */}
                {item.dropdown && openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-2 w-60 bg-navy-800 rounded-xl border border-white/10 shadow-2xl py-2 z-50">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setOpenDropdown(null)}
                        className={`block px-4 py-2.5 text-sm transition-colors hover:bg-navy-700 hover:text-orange-400 ${
                          pathname === sub.href ? "text-orange-400" : "text-white/80"
                        }`}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-navy-800 border-t border-navy-700">
          {navItems.map((item) => (
            <div key={item.label}>
              <button
                onClick={() => setMobileOpen(mobileOpen === item.label ? null : item.label)}
                className="w-full flex items-center justify-between px-4 py-3 text-sm font-bold text-white hover:text-orange-400 transition-colors border-b border-navy-700"
              >
                {item.label}
                {item.dropdown && (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"
                    className={`w-4 h-4 transition-transform ${mobileOpen === item.label ? "rotate-180" : ""}`}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                  </svg>
                )}
              </button>
              {item.dropdown && mobileOpen === item.label && (
                <div className="bg-navy-900/50">
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => { setMenuOpen(false); setMobileOpen(null); }}
                      className="block px-8 py-2.5 text-sm text-white/70 hover:text-orange-400 transition-colors border-b border-navy-700/50"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="px-4 py-3">
            <button className="flex items-center gap-2 text-white hover:text-orange-400 transition-colors text-sm font-medium">
              <span className="w-7 h-7 rounded-full bg-orange-500 flex items-center justify-center text-xs">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clipRule="evenodd" />
                </svg>
              </span>
              {t("anmelden")}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
