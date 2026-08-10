# Sustainability Specification

## Overview
- **Target file:** `src/components/Sustainability.tsx`
- **Interaction model:** scroll-driven reveal (fade + translate-up), same pattern as BrandPromise

## DOM Structure
Centered single-column statement block on a tinted background: large centered paragraph, pill CTA
below it. Generous vertical section padding.

## Computed Styles
- Background: `bg-secondary` (the pale sage `#EEEBE1` token)
- Statement text: centered, light-weight, `text-foreground`, larger than body but smaller than
  the page's main headings (~28-36px desktop, similar treatment to BrandPromise but centered
  instead of left-aligned)
- Max-width: contained (~700-800px) so the centered text wraps to 3-4 lines, not full-width
- CTA: pill button, `bg-primary`, white uppercase text, fully rounded, centered below the
  statement with margin-top

## States & Behaviors
- Statement + CTA fade/translate up together on scroll entry — same `IntersectionObserver`
  pattern as other sections.

## Text Content (verbatim)
- Statement: "We strive to reduce our impact on the environment wherever possible, actively
  pursuing and committing to the process of renewal and restoration."
- CTA: "VIEW OUR INITIATIVES"

## Responsive Behavior
- **Desktop (1440px):** centered contained column as described.
- **Mobile (390px):** same centered treatment, font-size scales down, padding reduces.
- **Breakpoint:** ~750px.
