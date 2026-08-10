# ProductGrid Specification

## Overview
- **Target file:** `src/components/ProductGrid.tsx`
- **Screenshot:** `docs/design-references/natroceutics.com/desktop-scroll/section-02.png`, `section-03.png`
- **Interaction model:** scroll-driven staggered reveal (per-card delay increases left→right)

## DOM Structure
3-column grid (desktop) of product cards. Each card: product photo (packaging shot, contained,
not full-bleed), product name (uppercase, bold-ish), 2-3 line benefit copy below. Below the grid:
a centered pill CTA button.

## Computed Styles
- Grid: `display: grid; grid-template-columns: repeat(3, 1fr); gap: ~32-40px` desktop
- Card image: contained within the card, no background frame color observed (unlike the
  Shopify build's gray-frame treatment — this site shows products on plain white/transparent)
- Product name: uppercase, medium weight, `#1D4130`, ~15-16px
- Benefit copy: 2 lines, smaller (~13-14px), muted weight, `#1D4130` at reduced emphasis
- CTA pill button below grid: dark green (`#1D4130`) background, white uppercase text, fully
  rounded corners, generous horizontal padding (~40-48px), centered

## States & Behaviors
- **Stagger reveal:** each card fades/translates up on scroll entry with increasing delay by
  column position — site's own script uses a 3-column pattern with delays of 0.08s / 0.16s /
  0.24s (column 1 / 2 / 3). Implement with `IntersectionObserver` per-card + inline `transition-
  delay` matching that 80ms/160ms/240ms pattern, same fade+translateY(24px→0) as other sections.
- No hover-state transform observed on cards (no scale/shadow-on-hover).
- Cards are **not** clickable/expandable accordions — static display only (correcting an
  assumption from an earlier unrelated project — verified by direct click-testing on the live
  site).

## Assets
- Product photos: use placeholder product-box mockups (site's real product photography is
  proprietary — do not scrape). Flag with a code comment that real product photos should replace
  these placeholders.

## Text Content (verbatim, first 3 products shown on load)
1. **ASHWAGANDHA BIOACTIVE** — "High Bioavailability & Leading Potency"
2. **BERBERINE COMPLEX** — "Increased Bioavailability"
3. **CURCUMIN COMPLETE** — "Delivers over 700% more BioActive Curcumin"

CTA button: "VIEW COMPLETE PRODUCT RANGE"

(Full catalog has ~29 products total, listed in the footer sitemap — the homepage grid only
shows these first 3 as a teaser, linking out to a full collection page. Building the full
collection/product-detail pages is out of scope for the homepage clone.)

## Responsive Behavior
- **Desktop (1440px):** 3-column grid as described.
- **Mobile (390px):** single column, cards stack full-width, stagger delay likely removed/reduced
  to a simple top-to-bottom sequential reveal.
- **Breakpoint:** ~750px (likely 2-column at tablet ~768px, not directly observed — use judgment:
  2-column at 750-1100px, 3-column above).
