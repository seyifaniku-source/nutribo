"use client"

import { cn } from "@/lib/utils"
import { useScrollReveal } from "@/hooks/useScrollReveal"

export function Sustainability() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>()

  return (
    <section className="bg-secondary py-16 md:py-28">
      <div
        ref={ref}
        className={cn(
          "mx-auto flex max-w-3xl flex-col items-center px-6 text-center transition-all duration-700 ease-out md:px-12",
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        )}
      >
        <p className="text-2xl font-light leading-snug text-foreground md:text-4xl">
          We strive to reduce our impact on the environment wherever
          possible, actively pursuing and committing to the process of
          renewal and restoration.
        </p>
        <button
          type="button"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-xs font-medium tracking-wider text-primary-foreground transition-opacity hover:opacity-90"
        >
          VIEW OUR INITIATIVES
        </button>
      </div>
    </section>
  )
}
