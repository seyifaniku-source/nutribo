# natroceutics.com — Page Topology

Single long-scroll homepage. Webflow-built (class prefixes `w-`, GSAP + SplitType + Flickity
loaded). Real Helvetica Neue Light TTF is self-hosted by the site — **do not redistribute their
font file**; the clone uses the system `Helvetica Neue` stack instead (same visual result on
Mac/iOS, degrades gracefully elsewhere, no licensing risk).

## Layout shell

- Scroll container: native document scroll (no Lenis/Locomotive class detected on `<html>`/`<body>`).
- Header: `position` resolves to sticky-on-scroll (pinned at top through the whole page in manual
  testing — confirmed by scrolling to ~1500px and seeing the header bar still present).
- Global site bug (real, not ours to fix): a `window.cookiehub.load(cpm)` call throws
  `TypeError: Cannot read properties of undefined` on `DOMContentLoaded` because the CookieHub
  script isn't loading. Unrelated to the GSAP reveal scripts, which run fine.
- Page-load transition: `transitionTrigger` (`.transition-trigger`) auto-clicks on load, driving a
  ~1000ms intro / ~1150ms exit wipe transition. Cosmetic, low priority — skip for v1.

## Sections, top to bottom

1. **Header** — fixed/sticky bar. Wordmark "Natroceutics®" left. Right-aligned uppercase nav:
   PRODUCTS | (vertical divider) | JOURNEY AND PURPOSE, REGENERATION, CONTACT, LOCATE (dropdown
   chevron), search icon. Border-bottom hairline. Mobile: nav collapses to a single "MENU" text
   link, wordmark stays left.
   - Interaction model: static position (sticky), no shrink/hide-on-scroll-down behavior observed.

2. **Hero** — two-part:
   - 2a. Text hero: large light-weight heading "Enhancing your experience of health through
     nature-based therapeutics and nutrition." (h1, ~80px/96px desktop, weight 300), sub-paragraph,
     down-arrow scroll cue bottom-right.
   - 2b. Video hero: full-bleed autoplaying muted looping video (fish/underwater clip visible on
     this load — site appears to rotate/vary the hero clip), thin bottom-left caption row
     "NATROCEUTICS  ©2023".
   - Interaction model: scroll-driven reveal on the heading (fades/translates in), static video.

3. **Brand promise** — "For those who expect the best of what is possible, without compromise."
   (heading) + supporting paragraph. Scroll-reveal on both.

4. **Product grid** — 3-up cards (Ashwagandha Bioactive, Berberine Complex, Curcumin Complete
   visible; more products exist on the full catalog). Each card: product photo, name, 2-line
   benefit copy, uppercase title row. Grid staggers in on scroll with increasing per-column delay
   (`data-lag` attribute: 0.08 / 0.16 / 0.24 pattern seen in the GSAP init script, 3n-based column
   assignment). "VIEW COMPLETE PRODUCT RANGE" CTA below grid.

5. **Journey/origin story** — "Our journey began when those closest to us fell ill." heading, body
   copy about the founders' personal story, rounded-corner image (hand holding a rooted seedling),
   dark-green pill CTA "MORE ABOUT OUR JOURNEY". Two-column desktop (text left, image right),
   stacks on mobile.

6. **Gallery** — horizontal click-and-drag image strip (label "GALLERY" repeated + "CLICK AND
   DRAG" hint). Built on Flickity (`.natro_slider`, `freeScroll: true`, `percentPosition: true`,
   `pageDots: false`) with a parallax/rotation effect applied to slides during drag
   (`parallaxAmount: 20`, `verticalAmount: 60`, `rotationAmount: 6` — these are the exact tuning
   values from the site's own init script).

7. **Sustainability statement** — centered large statement on a tinted (pale sage) background:
   "We strive to reduce our impact on the environment wherever possible, actively pursuing and
   committing to the process of renewal and restoration." + "VIEW OUR INITIATIVES" pill CTA.

8. **Instagram feed** — live embedded widget (Elfsight, served via `phosphor.utils.elfsightcdn.com`
   proxying real Instagram CDN images) — NOT static cards. 4 real post cards in a row, bordered,
   small camera/IG icon top-right corner of each. **For the clone, build this as a static
   placeholder grid** (4 cards, same visual treatment) since we don't have API access to wire a
   live Instagram feed — note this as a known gap.

9. **Footer marquee** — auto-scrolling (CSS `translateX` loop) row of the wordmark repeated with
   bullet separators: "Natroceutics® • Natroceutics® • ...". Direction: continuous leftward drift.

10. **Mega footer** — dark green (`scheme` ~ `#16324a`/`#1a3a2e` range, see DESIGN_TOKENS) background,
    white text. 4 columns: Contact / (Journey and purpose, Products) / (Regeneration, Natroceutics
    overview) / (Instagram, Facebook). A 5th block is a scrollable full product sitemap list
    (~29 products) inside a fixed-height container with a "Scroll to view more" hint — internal
    `overflow-y: auto`, not a page-level list.

## Responsive breakpoints (observed)

- **Desktop 1440px**: full multi-column layouts as described above.
- **Mobile 390px**: header nav → "MENU" text link; hero heading wraps to ~6 lines, no manual
  mid-line indent; product grid → single column; origin story stacks (image below text); footer
  columns stack vertically. Header remains sticky/pinned at all widths.
- Exact breakpoint px value not yet isolated — treat ~750px as the switch point (matches the
  existing Shopify build's convention and is Webflow's typical default tablet breakpoint).
