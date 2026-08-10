"use client"

import { ArrowDown } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  SCROLL_REVEAL_HIDDEN,
  SCROLL_REVEAL_TRANSITION,
  SCROLL_REVEAL_VISIBLE,
  useScrollReveal,
} from "@/hooks/useScrollReveal"

export function Hero() {
  const { ref, isVisible } = useScrollReveal<HTMLHeadingElement>()

  return (
    <section className="w-full bg-background">
      <div className="mx-auto flex flex-col px-6 py-20 md:px-12 md:py-32 lg:py-40">
        <h1
          ref={ref}
          className={cn(
            "max-w-4xl text-4xl font-light leading-[1.1] text-foreground md:max-w-5xl md:text-8xl md:leading-[96px]",
            SCROLL_REVEAL_TRANSITION,
            isVisible ? SCROLL_REVEAL_VISIBLE : SCROLL_REVEAL_HIDDEN
          )}
        >
          Enhancing your experience of health through nature-based
          therapeutics and nutrition.
        </h1>

        <p className="mt-8 max-w-md text-base text-foreground/70">
          We are here to deliver you the best available nature-based
          therapeutics the world&apos;s leading experts have to offer.
        </p>

        <ArrowDown
          className="mt-16 self-end text-foreground/40 md:mt-24"
          aria-hidden="true"
        />
      </div>

      <div className="relative h-[60vh] w-full overflow-hidden bg-gradient-to-br from-secondary via-muted to-accent md:h-[75vh]">
        {/* TODO: replace with real hero video asset */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-secondary via-muted to-accent"
        />

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-foreground/10 px-6 py-3 md:px-12">
          <span className="text-[11px] uppercase tracking-widest text-foreground/60">
            NATROCEUTICS
          </span>
          <span className="text-[11px] uppercase tracking-widest text-foreground/60">
            ©2023
          </span>
        </div>
      </div>
    </section>
  )
}
