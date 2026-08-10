# Header Specification

## Overview
- **Target file:** `src/components/Header.tsx`
- **Screenshot:** `docs/design-references/natroceutics.com/desktop-scroll/section-00.png`
- **Interaction model:** static (sticky position, no scroll-triggered style change observed)

## DOM Structure
`<header>` full-width bar, border-bottom hairline. Flex row, space-between:
- Left: wordmark link "Natroceutics®" (text, not an image logo)
- Right: nav row — "PRODUCTS" then a vertical divider `|`, then "JOURNEY AND PURPOSE",
  "REGENERATION", "CONTACT", "LOCATE" (with a small chevron-down icon), then a search icon (magnifying glass) at the far right.

## Computed Styles
- Background: `#FFFFFF` (opaque white)
- Text color: `#1D4130` (site's primary dark green, see DESIGN_TOKENS.md)
- Font: system Helvetica Neue stack (see DESIGN_TOKENS.md — do not use their hosted TTF)
- Nav link text: uppercase, small letter-spacing, ~13-14px
- Wordmark: bold weight, ~18-20px, includes a trailing `®` superscript-style mark
- Border-bottom: 1px hairline, light gray
- Horizontal padding: generous (~32-48px desktop)
- Position: `sticky; top: 0; z-index: 50` — confirmed pinned through entire page scroll in manual testing

## States & Behaviors
- No shrink/hide-on-scroll-down. No background/shadow change on scroll. Just stays put.
- Nav link hover: standard subtle color/underline shift — use `hover:opacity-70 transition-opacity`.

## Assets
- No image logo — render "Natroceutics®" as styled text (matches source: it's a text wordmark, not an SVG).
- Chevron-down icon (LOCATE dropdown) and search icon (magnifying glass) — use Lucide React
  equivalents (`ChevronDown`, `Search`) rather than extracting custom SVGs; visually generic
  icons on the source site.

## Text Content (verbatim)
- Wordmark: `Natroceutics®`
- Nav: `PRODUCTS` | `JOURNEY AND PURPOSE` `REGENERATION` `CONTACT` `LOCATE`

## Responsive Behavior
- **Desktop (1440px):** full nav row as described.
- **Mobile (390px):** nav collapses to a single text link "MENU" (top-right), wordmark stays
  left. No hamburger icon — it's literally the word "MENU" as a text link. (This can be a
  non-functional placeholder link for v1 — a working mobile drawer is a nice-to-have, not
  required for pixel-fidelity of the closed state.)
- **Breakpoint:** ~750px (Webflow default tablet breakpoint, matches observed transition).
