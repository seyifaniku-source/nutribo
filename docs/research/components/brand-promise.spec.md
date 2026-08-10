# BrandPromise Specification

## Overview
- **Target file:** `src/components/BrandPromise.tsx`
- **Screenshot:** `docs/design-references/natroceutics.com/desktop-scroll/section-01.png`
- **Interaction model:** scroll-driven reveal (fade + translate-up), same pattern as Hero heading

## DOM Structure
Centered content column: heading (h2) directly above a supporting paragraph, generous vertical
section padding, white background, contained max-width (not full-bleed text).

## Computed Styles
- Heading: large, light-weight, `#1D4130`, similar treatment to the Hero h1 but smaller (this is
  an h2-level heading — estimate ~48-56px/1.15 line-height, weight 300; confirm exact px on next
  extraction pass if pixel fidelity matters more than v1 speed)
- Paragraph: body-size (~16-18px), `#1D4130`, max-width ~60-65ch for readability
- Section padding-block: generous (~100-120px top/bottom, matches the site's spacious rhythm)

## States & Behaviors
- Same scroll-reveal treatment as other headings: `IntersectionObserver`, fade + translateY(24px→0), ~700ms ease-out, heading and paragraph can stagger slightly (paragraph ~100ms after heading).

## Text Content (verbatim)
- Heading: "For those who expect the best of what is possible, without compromise."
- Paragraph: "Developed by leading independent experts, our products are designed for
  integrative healthcare practitioners who need therapeutics they can rely on to enhance their
  patients' health."

## Responsive Behavior
- **Desktop (1440px):** centered/contained column as described.
- **Mobile (390px):** same structure, heading font-size scales down, padding reduces
  proportionally (~48-64px vertical).
- **Breakpoint:** ~750px.
