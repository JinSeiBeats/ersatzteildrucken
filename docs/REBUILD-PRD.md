# ErsatzTeilDrucken.de - Complete Website Rebuild PRD

## Mission
Rebuild the ErsatzTeilDrucken.de website as a pixel-perfect, mobile-friendly Next.js application with i18n in German (default), English, and Dutch. Professional animations. Based on 101 screenshots of the original Wix site.

## Project Location
- **Output**: `/home/josh/Developer/ErsatzTeil/ersatzteildrucken-website/` (EXISTING - rebuild in place)
- **Screenshots**: `/home/josh/Developer/ErsatzTeil/ersatz web-20260305T174211Z-3-001/ersatz web/Look/`
- **Text content**: `/home/josh/Developer/ErsatzTeil/ersatz web-20260305T174211Z-3-001/ersatz web/Copy/`
- **Assets/Library**: `/home/josh/Developer/ErsatzTeil/ersatz web-20260305T174211Z-3-001/ersatz web/Library/`
- **Reference stack**: `/home/josh/Developer/ErsatzTeil/ersatz web-20260305T174211Z-3-001/ersatz web/finder-finder/`

## Tech Stack (already scaffolded)
- Next.js 16 with App Router
- React 19, TypeScript
- Tailwind CSS 4
- next-intl for i18n
- lucide-react for icons
- framer-motion for animations (ADD THIS)

## Brand Colors (EXACT - match screenshots pixel-perfect)
- **Dark navy background**: `#0d2137` (header, footer, hero sections)
- **Dark navy gradient**: `#0d2137` to `#1a3a5f`
- **Orange accent**: `#e8611a` (CTAs, highlights, active nav items)
- **Orange hover**: `#f47920`
- **Light blue cards**: `#c8ddf0` (process step cards with blue bg)
- **Cream sections**: `#fdf6ef` / `#fff8f0` (alternating light sections)
- **White text**: on dark backgrounds
- **Dark text**: `#0d2137` on light backgrounds

## Typography
- Headings: Bold, large. "So funktioniert's" style = very bold italic
- Body: Clean sans-serif
- Orange text for highlights/links

## ALL PAGES TO BUILD (from screenshot URL analysis)

### 1. Homepage `/` (ersatzteildrucken.de)
Screenshots: 13.22.33 through 13.26.43
Sections in order:
1. **Hero**: Dark navy bg, "Ersatzteil nicht mehr verfugbar?" subtitle, "Wir rekonstruieren individuelle Ersatzteile mit CT-Scan & 3D Druck" heading (orange highlight), gear illustration on right, orange "Jetzt Anfragen" CTA button
2. **"So funktioniert's"**: Dark navy bg, bold italic white heading, orange arrow icon, 5 numbered step cards alternating white/light-blue:
   - 01: Anfrage & Paketauswahl (cream bg)
   - 02: Kaputtes Teil einsenden (light blue bg)
   - 03: 3D Scan & Reparatur (orange bg)
   - 04: 3D Druck (cream bg)
   - 05: Qualitätskontrolle & Versand (light blue bg)
3. **Testimonials carousel**: Star ratings, customer reviews on cream bg
4. **Gallery slider**: Case studies (Kitchen, Boot, Fahrradträger, Wohnmobil, Garten) with images
5. **Request form section**: Orange bg, "Ersatzteilformular" heading, 3 option cards (heile/kaputt/verloren) with icons
6. **Servicepakete & Treuepunkte**: Cream bg, left side = Treuepunkte tree illustration + card, right side = S/M/L/EXTRA tab selector with dark navy package cards showing details
7. **Footer**: Dark navy, logo, social icons (WhatsApp, Instagram, TikTok, Facebook, YouTube), legal links, newsletter

### 2. Process B2C `/prozess`
Screenshots: 13.24.07 through 13.25.40
- Dark navy bg throughout
- 8 numbered steps with illustrations on alternating sides
- Each step: number, title, description text, illustration
- Steps: 1. Deine Anfrage, 2. Angebot & Beratung, 3. Versand Deines Bauteils, 4. 3D Scanning, 5. Bauteil reparieren/digitale Reparatur, 6. CAD-Konstruktion, 7. 3D Druck, 8. Lieferung und Abschluss
- "Warum solltest Du Dich für Ersatzteildrucken.de entscheiden?" section with bullet points

### 3. Process B2B `/prozess-unternehmen`
Screenshots: 13.31.41 through 13.32.11
- Dark navy header, cream/white content area
- "Wie läuft der Prozess für Unternehmen ab?" heading
- 8 steps with illustrations (similar structure to B2C but business-focused)
- Orange CTA buttons

### 4. Business Request Form `/anfrageformular-unternehmen`
Screenshot: 13.29.33
- Dark navy bg, orange card in center
- "Anfrageformular für Unternehmen" heading
- "Womit können wir Dir helfen?" subtitle
- 6 service option cards in 2x3 grid:
  - Ersatzteilservice, Express-Service, Partner werden
  - Serienproduktion, Produkt-Entwicklung, Individuelle Anfrage
- Each card has icon and label

### 5. Loyalty Program `/loyalty`
Screenshots: 13.27.17 through 13.27.46
- Dark navy bg, tree illustration with coins
- "Treuepunkte" heading, "Punkte sammeln und Prämien erhalten"
- "Mitglied werden" CTA button
- 3 step cards: 01 Registrieren, 02 Punkte sammeln, 03 Prämien erhalten
- "Programmstufen" section with tier cards

### 6. Gift Card `/geschenkkarte`
Screenshot: 13.28.12 through 13.28.58
- Dark navy bg
- Left: gift card image
- Right: "Geschenkkarte" title, "10 €" in orange
- Amount selector buttons: 10€, 30€, 60€, 125€, 255€, 650€, Anderer Betrag
- Quantity +/- selector
- "Für eine andere Person" / "Für mich selbst" toggle
- Email, name fields

### 7. Portfolio `/portfolio`
Screenshots: 13.30.52 through 13.31.18
- Dark navy bg
- "Additive Fertigung: Von Ersatzteilen bis zu 3D-gedruckten Werkzeugen"
- Sections: Nachfertigung, Rapid Prototyping, Flexible Kleinserienfertigung, Fertigung von Vorrichtungen
- Each with "Was wir für Dich tun" + "Praxisbeispiel" subsections

### 8. Material & Tech `/material`
Screenshots: 13.48.01 through 13.49.10
- Dark navy bg
- Material pile image on left
- "Kunststoffe für vielseitige Anwendungen" heading
- Material cards: Nylon PA12, PLA, PETG, ASA, TPU, Resin
- Each with Verfahren, Vorteile, Geeignet für sections

### 9. How 3D Printing Works `/wie-3d-druck-funktioniert`
Screenshots: 13.57.04 through 13.57.56
- Dark navy bg
- "Wie funktioniert 3D-Druck?" heading
- Explanatory sections with images
- "Die Grundprinzipien des 3D-Drucks" subsections

### 10. Medical Technology `/medizintechnik`
Screenshots: 13.45.30 through 13.47.21
- Dark navy bg
- Medical/healthcare focused content
- Puzzle piece illustration
- Sections: Kosteneffizienz, Nachhaltigkeit
- Orange "Jetzt Anfragen" CTA

### 11. Sustainability `/nachhaltigkeit`
Screenshots: 13.59.16 through 14.00.00
- Dark navy bg
- "Nachhaltigkeit trifft Innovation" italic orange heading
- Content about sustainable 3D printing
- "Reparieren statt Wegwerfen" section with cream bg

### 12. Forest/Tree Planting `/wald` (was /blank-1 on Wix)
Screenshots: 13.58.30 through 13.58.57
- Dark navy bg
- "Wir pflanzen einen Wald, bist Du dabei?" orange heading
- "Mission Nachhaltigkeit" section
- PLANT-MY-TREE partnership
- Forest aerial photo

### 13. FAQ `/faq`
Screenshots: 14.00.32 through 14.00.39
- Dark navy bg
- "Häufig gestellte Fragen" orange italic heading
- Search bar on right
- Category tabs: Allgemein, Reparatur & Produktion, Versand, Für Unternehmen
- Accordion-style Q&A items with chevron toggle

### 14. Legal Pages
- `/agb` - Terms & Conditions
- `/datenschutz` - Privacy Policy
- `/impressum` - Legal Notice
- Standard text content pages on dark navy bg

### 15. Request Forms (B2C)
Screenshots: 13.29.04 through 13.29.18
- Stepped form: select part condition (heile/kaputt/verloren)
- Upload photos
- Enter details
- Package selection

## Navigation Structure
**Header**: Logo center-left, "Anmelden" top-right
**Nav bar**: Rounded pill shape, light border, 4 main items with dropdown icon on left:
1. **Privatkundenlösung** (dropdown):
   - So funktioniert's → /prozess
   - Ersatzteilformular → /anfrage
   - Pakete → /#pakete
   - Ersatzteil S (0-5cm), M (5-10cm), L (10-16cm) → package detail pages
   - Treueprogramm → /loyalty
   - Freunde werben → /freunde-werben
   - Geschenkkarte → /geschenkkarte
2. **Für Unternehmen** (dropdown):
   - Prozess → /prozess-unternehmen
   - Anfrageformular → /anfrageformular-unternehmen
   - Portfolio → /portfolio
   - Medizintechnik → /medizintechnik
3. **Material & Technik** (dropdown):
   - Material → /material
   - Wie 3D-Druck funktioniert → /wie-3d-druck-funktioniert
4. **Hilfe & Info** (dropdown):
   - FAQ → /faq
   - Nachhaltigkeit → /nachhaltigkeit
   - Wald → /wald
   - Versandanleitung → /versandanleitung

## i18n Requirements
- **3 languages**: German (de - default), English (en), Dutch (nl)
- All UI strings in message files: `messages/de.json`, `messages/en.json`, `messages/nl.json`
- Language switcher in header (DE/EN/NL flags or abbreviations)
- URL structure: `/de/...`, `/en/...`, `/nl/...`
- German content from Copy/ markdown files
- English and Dutch = professionally translated equivalents

## Mobile Responsiveness
- Hamburger menu on mobile
- Stacked layouts for all grid sections
- Touch-friendly tap targets (min 44px)
- Responsive images with next/image
- Cards stack vertically on mobile
- Process steps go single column on mobile
- Footer stacks into columns on mobile

## Animations (framer-motion)
- **Scroll-triggered fade-in**: All sections fade in and slide up slightly on scroll
- **Staggered children**: Process step cards animate in sequence
- **Hero**: Text slides in from left, gear illustration slides in from right
- **Testimonials**: Smooth carousel slide transition
- **Gallery**: Smooth horizontal scroll/slide
- **Package tabs**: Crossfade between S/M/L/EXTRA content
- **FAQ accordions**: Smooth height animation on expand/collapse
- **Hover effects**: Cards lift with shadow on hover, buttons scale slightly
- **Page transitions**: Subtle fade between pages
- **Nav dropdowns**: Slide down with fade

## Assets
Copy ALL assets from Library/ to `public/assets/` preserving structure:
- Logo/
- Startseite_B2C/
- So-funktionierts_Prozess-erklaert/
- Anfrageformulare_Icons/
- Footer/
- Für-Unternehmen_B2B/
- Geschenkgutschein/
- Material_Technik/
- Treuepunkte/
- Versandanleitung/
- Wir-pflanzen-einen-Wald/
- Styleguide_Brandguide/

## Implementation Order
1. Install framer-motion, copy all assets
2. Update globals.css with exact brand colors and typography
3. Rebuild Header with nav dropdowns (pixel-perfect)
4. Rebuild Footer (pixel-perfect)
5. Rebuild Homepage sections (all 7 sections)
6. Build /prozess page
7. Build /prozess-unternehmen page
8. Build /anfrageformular-unternehmen page
9. Build /loyalty page
10. Build /geschenkkarte page
11. Build /portfolio page
12. Build /material page
13. Build /wie-3d-druck-funktioniert page
14. Build /medizintechnik page
15. Build /nachhaltigkeit page
16. Build /wald page
17. Rebuild /faq with tabbed categories
18. Update /agb, /datenschutz, /impressum
19. Add Dutch translations (nl.json)
20. Mobile responsive pass on ALL pages
21. Animation pass on ALL pages
22. Final QA - compare every screenshot

## CRITICAL INSTRUCTIONS
- Look at EVERY screenshot in the Look/ directory to understand the exact design
- Read ALL markdown files in Copy/ for the actual German text content
- Match colors EXACTLY: #0d2137 dark navy, #e8611a orange, #c8ddf0 light blue, #fdf6ef cream
- The nav bar has a rounded pill shape with a subtle border
- Process step cards alternate between cream, light blue, and orange backgrounds
- Use the actual .webp/.png assets from Library/ - don't use placeholder images
- The site MUST be fully responsive and work perfectly on mobile
- Add smooth, professional animations to every section
- All 3 language files must be complete
