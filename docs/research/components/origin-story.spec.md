# OriginStory Specification

## Overview
- **Target file:** `src/components/OriginStory.tsx`
- **Screenshot:** reference `docs/research/natroceutics.com/PAGE_TOPOLOGY.md` section 5 description (not separately captured this pass — text/structure confirmed via direct site walkthrough)
- **Interaction model:** scroll-driven reveal (fade + translate-up) on the text column; image is static

## DOM Structure
Two-column section, desktop: text column (heading + paragraph + pill CTA) on the left, a
rounded-corner image on the right. Roughly 50/50 or slightly text-weighted split. Generous
section padding.

## Computed Styles
- Heading: light-weight, `text-foreground`, similar scale to BrandPromise heading (~40-48px
  desktop)
- Paragraph: body-size (~16-18px), `text-foreground/80`, max-width ~55-60ch
- Image: rounded corners (`rounded-2xl` or similar generous radius), `object-fit: cover`, fills
  its column height
- CTA: pill button, dark green (`bg-primary`), white uppercase text, fully rounded, positioned
  below the paragraph with margin-top

## States & Behaviors
- Text column fades/translates up on scroll entry — same `IntersectionObserver` pattern as other
  sections (opacity 0→1, translateY 24px→0, ~700ms ease-out).
- Image: no animation observed, static.

## Assets
- Image: real photo on the source site is a hand holding a rooted seedling (proprietary photo —
  do not scrape). Use a placeholder (`bg-card` rounded block) with a code comment
  `{/* TODO: replace with real journey/origin photo */}`.

## Text Content (verbatim)
- Heading: "Our journey began when those closest to us fell ill."
- Paragraph: "We were told there was nothing more that could be done, that it was time to say
  goodbye. Except it wasn't. There was a different path, an unexplored path that we knew we
  could navigate. So, we did. Now we're inviting you to join us."
- CTA: "MORE ABOUT OUR JOURNEY"

## Responsive Behavior
- **Desktop (1440px):** two-column as described (text left, image right).
- **Mobile (390px):** stacks to single column — text first, image below (or image first; use
  your judgment, text-first is the more common pattern and matches most Webflow origin-story
  sections).
- **Breakpoint:** ~750px.
