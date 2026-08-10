# InstagramFeed Specification

## Overview
- **Target file:** `src/components/InstagramFeed.tsx`
- **Interaction model:** static (this is a KNOWN GAP — see below)

## Known gap
The live site embeds a real Elfsight-powered Instagram feed widget (actual recent posts pulled
from their Instagram account). We don't have API/widget access to replicate that live behavior.
**Build this as a static placeholder grid** with the same visual treatment, and include a clearly
visible code comment noting it needs a real Instagram/Elfsight integration to become live.

## DOM Structure
Row of 4 bordered cards, each roughly square/portrait, small camera/Instagram icon badge in the
top-right corner of each card.

## Computed Styles
- Grid: `grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6`
- Card: `border border-foreground/15 rounded-md aspect-square` (or aspect-[4/5]), `bg-card`
- Icon badge: small (Lucide `Instagram` icon), positioned top-right with small padding, subtle/muted color

## States & Behaviors
- No interactivity needed for the placeholder — static grid.
- Optional: whole section can use the standard scroll-reveal fade-in for visual consistency with
  the rest of the page.

## Assets
- No real Instagram photos available. Use 4 placeholder blocks (`bg-card`) — do not fabricate
  fake Instagram post content/captions.

## Text Content
- No verbatim caption text available (the real cards showed live post captions we don't have
  rights/access to reproduce). Leave cards visually empty except for the icon badge, OR add a
  single small "@natroceutics" label above the grid (this handle IS visible as plain site text,
  safe to reproduce) — no fabricated per-post captions.

## Responsive Behavior
- **Desktop (1440px):** 4-column row.
- **Mobile (390px):** 2-column grid.
- **Breakpoint:** ~750px, use `md:`.
