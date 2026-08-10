# natroceutics.com — Design Tokens

## Typography

Source site self-hosts a **licensed Helvetica Neue TTF** (`HelveticaNeue Light.ttf` served from
their Webflow CDN). **We do not download or redistribute that file** — font licensing risk. The
clone uses the system font stack instead, which renders identically on any device that already
has Helvetica Neue installed (all Apple devices, many others) and falls back gracefully elsewhere:

```css
font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
```

| Token | Value |
|---|---|
| Body font | Helvetica Neue (system stack, see above) |
| H1 | 80px / 96px line-height, weight 300 (light), color `#1D4130` |
| Body color | `#1D4130` (dark green — used for body text too, not just headings) |

Exact h2-h6/paragraph/label sizes not yet isolated per-element — extract during per-component spec
passes in Phase 3 rather than guessing a full type scale up front.

## Colors

| Token | RGB | Hex | Usage |
|---|---|---|---|
| `background` | rgb(255, 255, 255) | `#FFFFFF` | Base page background |
| `foreground` / `primary` | rgb(29, 65, 48) | `#1D4130` | Headings, body text, primary brand green |
| `foreground-dark` | rgb(19, 46, 34) | `#132E22` | Footer / dark-section background |
| `muted-sage` | rgb(238, 235, 225) | `#EEEBE1` | Sustainability statement section background |
| `surface-subtle` | rgb(248, 248, 248) | `#F8F8F8` | Light gray card/frame surfaces |
| `overlay-dark` | rgba(22, 20, 38, 0.15) | — | Dark tint overlay (used sparingly) |

Map into `src/app/globals.css` shadcn tokens as:
- `--background: #FFFFFF`
- `--foreground: #1D4130`
- `--primary: #1D4130`
- `--muted: #EEEBE1` (sustainability section, and similar tinted blocks)
- `--card: #F8F8F8`
- Add a custom `--footer-dark: #132E22` token (doesn't map cleanly to a shadcn slot)

## Favicons

- Shortcut icon: `https://cdn.prod.website-files.com/63088dc6f3670c21541c6fe6/63a58693ea7e9c6eb044a658_fav%20copy.png`
- Apple touch icon: `https://cdn.prod.website-files.com/63088dc6f3670c21541c6fe6/63a58624760c9d5ec1c4c7b2_fav_2.png`

Download both to `public/seo/` and wire into `layout.tsx` metadata.

## Buttons (pill CTA pattern)

Seen consistently across sections ("MORE ABOUT OUR JOURNEY", "VIEW OUR INITIATIVES", "VIEW
COMPLETE PRODUCT RANGE"): dark green pill (`background: #1D4130` or the darker `#132E22`
depending on section), white uppercase text, fully-rounded corners, generous horizontal padding.
Exact px values for border-radius/padding to be confirmed per-component in Phase 3 (this is a
global pattern worth a shared `<PillButton>` component rather than one-off styling per section).

## Platform / stack notes

- Webflow-built site (`w-` prefixed classes, `w-mod-js`/`w-mod-touch` html classes).
- GSAP + `gsap.matchMedia()` for responsive-aware animation triggers.
- SplitType for text line/word splitting ahead of stagger reveals.
- Flickity for the drag gallery.
- Elfsight widget (via `phosphor.utils.elfsightcdn.com`) for the Instagram feed — see BEHAVIORS.md
  known-gap note.
- Google Analytics (`gtag`, measurement ID `G-16LJ6DTYER`) — not relevant to clone.
- CookieHub consent script is broken on the live site (throws on load) — not relevant to clone.
