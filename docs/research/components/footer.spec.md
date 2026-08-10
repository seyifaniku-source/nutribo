# Footer Specification

## Overview
- **Target file:** `src/components/Footer.tsx`
- **Interaction model:** static, except the product list which has its own internal scroll

## DOM Structure
Dark full-width footer, 4 columns (desktop): Contact / (Journey and purpose, Products headers) /
(Regeneration, Natroceutics overview headers) / (Instagram, Facebook links). One of the columns
(Products) contains a long list of product names inside a fixed-height container with its own
`overflow-y: auto` and a "Scroll to view more" hint — this is an internal scroll, not a
page-level list.

## Computed Styles
- Background: `bg-footer-dark` (the `#132E22` custom token)
- Text: white / `text-white`, links `text-white/90 hover:text-white`
- Column headers: uppercase, small, semibold, letter-spacing
- Layout: `grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12`, generous section padding
- Product list container: fixed max-height (e.g. `max-h-64`), `overflow-y-auto`, list items
  small text, "Scroll to view more" hint text small/muted at the bottom of the visible area (or
  only shown if the list overflows — simplest is to always show it if using a placeholder list)

## Text Content (verbatim structure — abbreviated product list)
- Column 1 "CONTACT": (contact links — exact link labels not captured this pass, use "Get in
  touch" as a reasonable placeholder link label)
- Column 2 headers: "JOURNEY AND PURPOSE", "PRODUCTS"
- Column 3 headers: "REGENERATION", "NATROCEUTICS OVERVIEW"
- Column 4: "INSTAGRAM", "FACEBOOK" (social links)
- Product sitemap list (use these real product names, ~29 total, scrollable): Activated
  B-Complex Advanced, Alpha Lipoic Acid Bioactive, APIMILE, Ashwagandha Bioactive, Berberine
  Complex, Bergamot-HT, Co-Enzyme Q10 Advanced, CoQ10 + PQQ Advanced, Creatine Bioactive, Curcumin
  Complete, Curcumin Fortified, Glutathione SOD Advanced, Green Tea, Lion's Mane Bioactive,
  L-Theanine Bioactive, Magnesium Complex, Magnesium Trace Mineral Complex, Milk Thistle, NMN
  Advanced, NRF2 Complex, Omega 3 Fortified, Omega 3 Pure and Wild, OPTI-VITA Complex, Quercetin
  Bioactive, Rhodiola Bioactive, Saffron Bioactive, Salvestrol, Vitamin C Complete, Zinc Bioactive
  — with "Scroll to view more" hint text
- Bottom bar: "© 2025. All Rights Reserved." plus "Privacy Policy" / "Terms and Conditions" links

## Responsive Behavior
- **Desktop (1440px):** 4-column grid as described.
- **Mobile (390px):** columns stack vertically, product list keeps its internal scroll container
  (don't let it grow to full page height).
- **Breakpoint:** ~750px, use `md:`.
