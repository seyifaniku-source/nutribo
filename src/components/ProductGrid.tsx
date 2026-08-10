"use client"

import { cn } from "@/lib/utils"
import {
  SCROLL_REVEAL_HIDDEN,
  SCROLL_REVEAL_TRANSITION,
  SCROLL_REVEAL_VISIBLE,
  useScrollReveal,
} from "@/hooks/useScrollReveal"

interface Product {
  name: string
  benefit: string
}

const products: Product[] = [
  {
    name: "ASHWAGANDHA BIOACTIVE",
    benefit: "High Bioavailability & Leading Potency",
  },
  {
    name: "BERBERINE COMPLEX",
    benefit: "Increased Bioavailability",
  },
  {
    name: "CURCUMIN COMPLETE",
    benefit: "Delivers over 700% more BioActive Curcumin",
  },
]

/** Site's own exact per-column stagger delays, in milliseconds. */
const COLUMN_DELAY_MS = [80, 160, 240]

interface ProductCardProps {
  product: Product
  columnIndex: number
}

function ProductCard({ product, columnIndex }: ProductCardProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>()
  const delayMs = COLUMN_DELAY_MS[columnIndex % COLUMN_DELAY_MS.length]

  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col",
        SCROLL_REVEAL_TRANSITION,
        isVisible ? SCROLL_REVEAL_VISIBLE : SCROLL_REVEAL_HIDDEN
      )}
      style={{ transitionDelay: isVisible ? `${delayMs}ms` : "0ms" }}
    >
      <div className="aspect-[3/4] w-full rounded-lg bg-card">
        {/* TODO: replace with real product photo */}
      </div>

      <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-foreground md:text-base">
        {product.name}
      </h3>
      <p className="mt-2 max-w-xs text-sm text-foreground/70">
        {product.benefit}
      </p>
    </div>
  )
}

export function ProductGrid() {
  return (
    <section className="w-full bg-background px-6 py-16 md:px-12 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
        {products.map((product, columnIndex) => (
          <ProductCard
            key={product.name}
            product={product}
            columnIndex={columnIndex}
          />
        ))}
      </div>

      <div className="mt-16 flex justify-center">
        <button
          type="button"
          className="rounded-full bg-primary px-10 py-4 text-sm uppercase tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
        >
          VIEW COMPLETE PRODUCT RANGE
        </button>
      </div>
    </section>
  )
}
