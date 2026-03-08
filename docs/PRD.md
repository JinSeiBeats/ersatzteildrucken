---
id: PRD-ERSATZ-001
version: 1.0.0
title: Ersatzteildrucken.de Website Rebuild
priority: high
category: website
---

# Ersatzteildrucken.de Website Rebuild

Rebuild the Wix-based website ersatzteildrucken.de as a Next.js application using the finder-finder project as tech stack base (Next.js 16, Tailwind CSS 4, next-intl, TypeScript, React 19). The site must be bilingual (German + English) with localized string files. Output directory: `/home/josh/Developer/ErsatzTeil/ersatzteildrucken-website/`.

## Source Materials

- Screenshots: `/home/josh/Developer/ErsatzTeil/ersatz web-20260305T174211Z-3-001/ersatz web/Look/`
- Text content: `/home/josh/Developer/ErsatzTeil/ersatz web-20260305T174211Z-3-001/ersatz web/Copy/` (homepage.md, faq.md, agb.md, datenschutz.md, impressum.md)
- Assets: `/home/josh/Developer/ErsatzTeil/ersatz web-20260305T174211Z-3-001/ersatz web/Library/`
- Tech stack reference: `/home/josh/Developer/ErsatzTeil/ersatz web-20260305T174211Z-3-001/ersatz web/finder-finder/`

## Brand Design

- Dark navy background: `#0d2137` to `#1a3a5f` (gradient)
- Orange accent: `#e8611a` / `#f47920` (CTAs, highlights)
- Light blue cards: `#c8ddf0` / `#e8f0fe`
- Cream sections: `#fdf6ef` / `#fff8f0`
- White text on dark backgrounds

## Acceptance Criteria

- AC-001: Project scaffold with `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, and `src/app/globals.css` using brand theme colors (#0d2137, #e8611a, #c8ddf0, #fdf6ef). Copy deps from finder-finder reference project.
- AC-002: i18n setup with `src/i18n/routing.ts`, `src/i18n/request.ts`, `src/i18n/config.ts`, `messages/de.json`, and `messages/en.json` using next-intl with de (default) and en locales.
- AC-003: Root layout at `src/app/[locale]/layout.tsx` wrapping pages with Header and Footer components and next-intl provider.
- AC-004: Header component at `src/components/layout/Header.tsx` with logo, nav bar (Privatkundenlösung, Für Unternehmen, Material & Technik, Hilfe & Info), and Anmelden button on dark navy #0d2137 background.
- AC-005: Footer component at `src/components/layout/Footer.tsx` with logo, social icons (WhatsApp, Instagram, TikTok, Facebook, YouTube), legal links, and newsletter signup on dark navy background.
- AC-006: Hero section at `src/components/home/HeroSection.tsx` with "Ersatzteil nicht mehr verfügbar?" heading, subtitle, gear illustration, and orange CTA button.
- AC-007: Process steps at `src/components/home/ProcessSteps.tsx` showing 5-step cards (01-05) alternating white/light-blue with illustrations.
- AC-008: Testimonials carousel at `src/components/home/TestimonialsCarousel.tsx` with customer reviews and star ratings.
- AC-009: Gallery slider at `src/components/home/GallerySlider.tsx` with 5 case studies (Kitchen, Boot, Fahrradträger, Wohnmobil, Garten) with images and descriptions.
- AC-010: Request form section at `src/components/home/RequestForm.tsx` with orange background and 3 option cards (heile/kaputt/verloren).
- AC-011: Packages section at `src/components/home/PackagesSection.tsx` with tab selector (S/M/L/EXTRA) and dark navy cards.
- AC-012: Homepage at `src/app/[locale]/page.tsx` composing HeroSection, ProcessSteps, TestimonialsCarousel, GallerySlider, RequestForm, and PackagesSection.
- AC-013: FAQ page at `src/app/[locale]/faq/page.tsx` with accordion-style sections from `faq.md` content.
- AC-014: AGB page at `src/app/[locale]/agb/page.tsx` with terms content from `agb.md`.
- AC-015: Datenschutz page at `src/app/[locale]/datenschutz/page.tsx` with privacy content from `datenschutz.md`.
- AC-016: Impressum page at `src/app/[locale]/impressum/page.tsx` with imprint content from `impressum.md`.
- AC-017: German strings in `messages/de.json` extracted from Copy/ markdown files for all pages and components.
- AC-018: English translations in `messages/en.json` for all German strings.
- AC-019: All assets from Library/ copied to `public/assets/` preserving folder structure (Logo/, Startseite_B2C/, So-funktionierts_Prozess-erklaert/, etc.)
- AC-020: Site builds successfully with `pnpm build` and runs on localhost:3000, with both /de and /en locales working.
