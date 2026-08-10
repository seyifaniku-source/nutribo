"use client"

import { cn } from "@/lib/utils"
import {
  SCROLL_REVEAL_HIDDEN,
  SCROLL_REVEAL_TRANSITION,
  SCROLL_REVEAL_VISIBLE,
  useScrollReveal,
} from "@/hooks/useScrollReveal"

export function BrandPromise() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      className="w-full bg-background px-6 py-12 md:px-12 md:py-28 lg:py-32"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2
          className={cn(
            "text-3xl font-light leading-[1.15] text-foreground md:text-5xl lg:text-[56px]",
            SCROLL_REVEAL_TRANSITION,
            isVisible ? SCROLL_REVEAL_VISIBLE : SCROLL_REVEAL_HIDDEN
          )}
        >
          For those who expect the best of what is possible, without
          compromise.
        </h2>

        <p
          className={cn(
            "mt-6 max-w-[60ch] text-base text-foreground md:text-lg",
            SCROLL_REVEAL_TRANSITION,
            "delay-100",
            isVisible ? SCROLL_REVEAL_VISIBLE : SCROLL_REVEAL_HIDDEN
          )}
        >
          Developed by leading independent experts, our products are
          designed for integrative healthcare practitioners who need
          therapeutics they can rely on to enhance their patients&apos;
          health.
        </p>
      </div>
    </section>
  )
}
