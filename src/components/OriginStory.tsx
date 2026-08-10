"use client"

import { cn } from "@/lib/utils"
import { useScrollReveal } from "@/hooks/useScrollReveal"

export function OriginStory() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>()

  return (
    <section className="bg-background py-20 md:py-28 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-2 md:gap-16 md:px-12 lg:px-16">
        <div
          ref={ref}
          className={cn(
            "transition-all duration-700 ease-out",
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          )}
        >
          <h2 className="text-3xl font-light leading-tight text-foreground sm:text-4xl md:text-[44px] lg:text-5xl">
            Our journey began when those closest to us fell ill.
          </h2>
          <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-foreground/80 md:text-lg">
            We were told there was nothing more that could be done, that it
            was time to say goodbye. Except it wasn&apos;t. There was a
            different path, an unexplored path that we knew we could
            navigate. So, we did. Now we&apos;re inviting you to join us.
          </p>
          <button
            type="button"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-xs font-medium tracking-wider text-primary-foreground transition-opacity hover:opacity-90"
          >
            MORE ABOUT OUR JOURNEY
          </button>
        </div>

        <div className="h-[320px] w-full sm:h-[420px] md:h-full md:min-h-[480px]">
          {/* TODO: replace with real journey/origin photo */}
          <div className="h-full w-full rounded-2xl bg-card" />
        </div>
      </div>
    </section>
  )
}
