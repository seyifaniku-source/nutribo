# Hero Specification

## Overview
- **Target file:** `src/components/Hero.tsx`
- **Screenshot:** `docs/design-references/natroceutics.com/desktop-scroll/section-00.png` and `section-01.png`
- **Interaction model:** scroll-driven reveal on the heading (fade + translate-up on enter viewport); video is static/always-playing

## DOM Structure
Two stacked full-bleed blocks:
1. Text block: heading + sub-paragraph + down-arrow scroll cue, generous vertical padding, white background.
2. Video block directly below: full-bleed `<video>` (autoplay, muted, loop, playsInline), a thin caption
   row at its bottom-left reading "NATROCEUTICS  ©2023" over/under the video.

## Computed Styles

### Heading (h1)
- fontSize: 80px, lineHeight: 96px, fontWeight: 300, color: `#1D4130`
- fontFamily: system Helvetica Neue stack (see DESIGN_TOKENS.md)
- max-width constrains to roughly 3 lines at desktop width; wraps naturally, no manual `<br>`
- textAlign: left, positioned with a left margin (not full-bleed text — sits in a contained column with room to its right)

### Sub-paragraph
- Small, muted-weight body text below the heading, ~16px, `#1D4130` at reduced opacity or a
  slightly lighter shade
- max-width: narrow (single short paragraph, ~2 lines)

### Scroll cue
- Small down-arrow icon, bottom-right of the text block, subtle gray/green

### Video block
- Full viewport-width, tall (roughly 60-80vh)
- `object-fit: cover`
- Caption row below/over bottom edge: small uppercase text "NATROCEUTICS" left, "©2023" right,
  low-emphasis (small, muted)

## States & Behaviors
- Heading fades/translates up into view on scroll entry — implement with `IntersectionObserver`
  + CSS transition: `opacity 0→1, translateY 24px→0, ~700ms ease-out`. Trigger once (don't
  re-hide on scroll back up).
- Video: autoplay/muted/loop, no user controls, no scroll-triggered change.

## Assets
- Hero video: use a royalty-free stock clip as a placeholder (site's actual clip is proprietary
  footage — do not scrape it). Note in the component with a comment that this is a placeholder
  pending a real asset from the project owner.
- Down-arrow icon: Lucide `ArrowDown` or `ChevronDown`.

## Text Content (verbatim)
- Heading: "Enhancing your experience of health through nature-based therapeutics and nutrition."
- Sub-paragraph: "We are here to deliver you the best available nature-based therapeutics the
  world's leading experts have to offer."
- Video caption: "NATROCEUTICS" / "©2023"

## Responsive Behavior
- **Desktop (1440px):** heading at 80px/96px as specified, contained left-aligned column.
- **Mobile (390px):** heading reflows smaller (roughly 36-44px), still left-aligned, wraps to
  more lines; sub-paragraph and video remain full-width stacked below.
- **Breakpoint:** ~750px.
