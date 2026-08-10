# Gallery Specification

## Overview
- **Target file:** `src/components/Gallery.tsx`
- **Interaction model:** click-and-drag (pointer-driven horizontal scroll), NOT scroll-triggered,
  NOT click-to-advance. This is the #1 thing to get right per the project's own guidance —
  confirmed by direct interaction testing on the live site (dragging moves the strip; nothing
  auto-advances on scroll).

## DOM Structure
Section label row: "GALLERY" (repeated as a decorative pattern on the source site — a single
"GALLERY" label plus a "CLICK AND DRAG" hint is sufficient for the clone) above a horizontally
scrollable strip of images.

## Computed Styles
- Track: `display: flex; gap: ~24-32px; overflow-x: auto` (or `scroll` with drag-to-pan JS),
  `cursor: grab` (`cursor: grabbing` while dragging)
- Each image frame: fixed-ish width per item (~350-450px desktop), full height (~450-550px),
  `object-fit: cover`
- Hide native scrollbar (`scrollbar-width: none` + `::-webkit-scrollbar { display: none }`)

## States & Behaviors
- **Drag mechanics:** pointerdown starts drag tracking (`startX`, `startScrollLeft`), pointermove
  updates `scrollLeft` by drag delta, pointerup/pointerleave ends drag. Prevent click-through on
  the underlying links if the user actually dragged (a `moved` flag that suppresses the next
  click event) — standard drag-vs-click disambiguation.
- **Parallax-on-drag (site's own tuning values):** while dragging, apply a subtle
  transform to each visible image — rotation up to ~6deg and a small vertical lift, direction
  tied to drag direction/distance from center. This is a nice-to-have polish detail; a simple
  version: `transform: scale(1.03) rotate(Ndeg)` where N is derived from drag delta, clamped to
  ±6deg, reset with a smooth transition on drag release.
- No scroll-into-view auto-reveal — this section doesn't fade in via IntersectionObserver like
  the others (or, if you want visual consistency with the rest of the page, a simple one-time
  fade-in of the whole section on scroll-into-view is acceptable, but the DRAG behavior itself
  must not be scroll-triggered).

## Assets
- Gallery images: real site uses lifestyle photography (proprietary — do not scrape). Use 4-5
  placeholder blocks (`bg-card` rounded rectangles) with a code comment
  `{/* TODO: replace with real lifestyle gallery photos */}`.

## Text Content (verbatim)
- Label: "GALLERY"
- Hint: "CLICK AND DRAG"

## Responsive Behavior
- **Desktop (1440px):** as described, item width ~350-450px.
- **Mobile (390px):** same drag mechanic works fine with touch (pointer events cover touch too),
  item width narrows to ~75-85vw so one-and-a-bit items are visible per screen.
- **Breakpoint:** fluid — no hard breakpoint needed, this component scales continuously.
