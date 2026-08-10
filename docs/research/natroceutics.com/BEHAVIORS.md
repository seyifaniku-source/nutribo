# natroceutics.com — Behaviors

## Scroll sweep

- **Header**: stays pinned/visible at all scroll positions tested (0px through ~5000px). No
  shrink, no background/shadow change observed on scroll. Treat as `position: sticky; top: 0`,
  always-visible (not a hide-on-scroll-down pattern).
- **Headings/paragraphs**: fade + translate-up into view as they cross into viewport (classic
  scroll-reveal). Site implements this via GSAP + SplitType (`new SplitType('.split-text', {types:
  'lines, words'})` then per-line/word stagger animation) — for the Next.js clone, implement the
  visible effect with `IntersectionObserver` + CSS transition (opacity 0→1, translateY 24px→0,
  ~600-900ms, ease-out, ~80-100ms stagger per line/card). Exact GSAP easing curve isn't required —
  match the *feel*, not the library.
- **Product grid**: cards stagger in with increasing delay left-to-right (site's own script sets
  `data-lag` of 0.08/0.16/0.24 per column, 3-column grid, `nth-child(3n-2/3n-1/3n)` pattern).
- **Gallery**: no scroll-driven change — this section is drag/pointer driven, see Click/drag sweep.
- No `scroll-snap` detected on any container.
- No smooth-scroll library (Lenis/Locomotive) detected — native scroll.

## Click / drag sweep

- **Gallery**: click-and-drag (not click-to-advance). Flickity-powered (`freeScroll: true`,
  `percentPosition: true`, `pageDots: false`). While dragging, slides get a subtle
  parallax + rotation transform (`parallaxAmount: 20`, `verticalAmount: 60`, `rotationAmount: 6` —
  site's own tuning constants). Direction of drag determines rotation sign.
- **LOCATE nav item**: has a dropdown chevron — opens a location-selector dropdown (not inspected
  in detail; low priority, mark as a stub dropdown in the clone).
- **Product "+"-style interactions**: none observed — cards are static, non-expanding (no
  accordion behavior on this site, unlike the earlier Shopify build's assumption).
- No modals observed on the homepage.

## Hover sweep

- Nav links: standard underline/color-shift hover (subtle, uses `--color` transitions consistent
  with Webflow defaults). No dramatic hover animation.
- Product cards / gallery images: no strong hover-state transform observed beyond default cursor
  affordances (drag cursor on gallery).
- CTA pill buttons ("MORE ABOUT OUR JOURNEY", "VIEW OUR INITIATIVES", "VIEW COMPLETE PRODUCT
  RANGE"): standard Webflow button hover (likely slight background/opacity shift — not
  dramatically different from resting state at the fidelity level worth extracting for v1).

## Responsive sweep

- **1440px**: full desktop layout per PAGE_TOPOLOGY.md.
- **390px**: header collapses nav to "MENU" text; hero heading reflows to more lines, loses any
  desktop-only mid-line indent; product grid → 1 column; origin story stacks; footer columns
  stack. Sticky header persists at this width too (confirmed by scrolling 1500px+ at 390px width
  and still seeing the header bar).
- 768px (tablet) not separately audited this pass — treat as an intermediate step between the
  390px and 1440px layouts (2-column product grid is the most likely tablet adaptation, matching
  standard Webflow/Editorial-site conventions).

## Known site bug (not to replicate)

`window.cookiehub.load(cpm)` throws because CookieHub's script isn't loading for this account.
This blanks the page under some automation contexts until the browser settles past it. Confirmed
via two independent tools (Chrome extension automation and Playwright) — it's on their end, not
an artifact of our tooling. Not relevant to the clone.

## Known gap for the clone

Instagram feed section (see PAGE_TOPOLOGY.md #8) uses a live Elfsight widget pulling real
Instagram posts. Building a live equivalent requires an Instagram/Elfsight API connection we don't
have. **Clone as a static 4-card placeholder grid** matching the visual treatment (bordered cards,
small IG icon corner badge) — flag clearly in the component as needing a real feed integration
later.
