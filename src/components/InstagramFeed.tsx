import { InstagramIcon } from "@/components/icons"

// KNOWN GAP: the real natroceutics.com site embeds a live Instagram widget
// (Elfsight) that pulls actual posts from the @natroceutics account. We
// don't have Elfsight/Instagram API access in this environment, so this is
// intentionally a static placeholder grid — no post images/captions are
// available to render. To make this section live, integrate the Elfsight
// Instagram Feed widget (or the Instagram Basic Display/Graph API) here.
export function InstagramFeed() {
  return (
    <section>
      <p className="mb-4 text-sm text-foreground/60 md:mb-6">@natroceutics</p>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="relative aspect-square rounded-md border border-foreground/15 bg-card"
          >
            <div className="absolute top-0 right-0 p-2">
              <InstagramIcon className="size-4 text-foreground/40" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
