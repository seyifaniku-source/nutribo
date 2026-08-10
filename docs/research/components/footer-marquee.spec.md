# FooterMarquee Specification

## Overview
- **Target file:** `src/components/FooterMarquee.tsx`
- **Interaction model:** time-driven (continuous CSS animation, not scroll or click driven)

## DOM Structure
A single row containing the wordmark repeated with bullet separators, wide enough to loop
seamlessly, auto-scrolling horizontally.

## Computed Styles
- Large display-size text (~48-96px depending on viewport, matches other big display moments on
  the page), font-light, `text-foreground`
- Full-width row, `overflow: hidden` on the container
- Content duplicated (render the sequence twice back-to-back) so the loop point is invisible

## States & Behaviors
- Continuous linear leftward `translateX` loop via CSS `@keyframes` + `animation: marquee Ns
  linear infinite` (pick a duration that reads as a slow, steady drift — ~20-30s for a full
  cycle depending on content width). Respect `prefers-reduced-motion` (pause/remove the
  animation, or drastically slow it, for users with that preference).

## Text Content (verbatim)
- "Natroceutics® • Natroceutics® • Natroceutics® • ..." (repeat the wordmark + bullet separator
  enough times to fill the row comfortably at desktop width, e.g. 5-6 repeats per copy of the
  sequence, then duplicate the whole sequence once for the seamless loop)

## Responsive Behavior
- Scales fluidly with viewport width (font-size via `clamp()` or Tailwind responsive text-size
  classes) — no hard breakpoint needed.
