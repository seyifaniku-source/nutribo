"use client"

import { useEffect, useRef, useState, type RefObject } from "react"

interface UseScrollRevealOptions {
  /** Portion of the element that must be visible before it reveals. */
  threshold?: number
  /** Standard IntersectionObserver rootMargin. */
  rootMargin?: string
}

interface UseScrollRevealResult<T extends HTMLElement> {
  ref: RefObject<T | null>
  isVisible: boolean
}

/**
 * Shared scroll-reveal primitive used across the homepage sections.
 *
 * Watches the returned `ref` with an IntersectionObserver and flips
 * `isVisible` to `true` the first time the element enters the viewport.
 * The flag never resets, so the reveal only ever plays once.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollRevealOptions = {}
): UseScrollRevealResult<T> {
  const { threshold = 0.2, rootMargin = "0px" } = options
  const ref = useRef<T | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (isVisible) return

    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [isVisible, threshold, rootMargin])

  return { ref, isVisible }
}

/**
 * Base transition classes for the "fade + translate-up" reveal pattern.
 * Includes a `motion-reduce:` variant so users who prefer reduced motion
 * see content immediately, with no animation.
 */
export const SCROLL_REVEAL_TRANSITION =
  "transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100"

/** Resting (pre-reveal) state: invisible, offset down. */
export const SCROLL_REVEAL_HIDDEN = "opacity-0 translate-y-6"

/** Revealed state: fully visible, in place. */
export const SCROLL_REVEAL_VISIBLE = "opacity-100 translate-y-0"
