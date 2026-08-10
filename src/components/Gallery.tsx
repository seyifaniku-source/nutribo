"use client"

import { useRef, useState } from "react"
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from "react"

import { cn } from "@/lib/utils"

interface GalleryItem {
  id: string
  widthClass: string
}

const GALLERY_ITEMS: GalleryItem[] = [
  { id: "1", widthClass: "w-[78vw] sm:w-[380px] md:w-[420px]" },
  { id: "2", widthClass: "w-[78vw] sm:w-[340px] md:w-[380px]" },
  { id: "3", widthClass: "w-[78vw] sm:w-[400px] md:w-[450px]" },
  { id: "4", widthClass: "w-[78vw] sm:w-[360px] md:w-[400px]" },
  { id: "5", widthClass: "w-[78vw] sm:w-[380px] md:w-[420px]" },
]

const MAX_ROTATION_DEG = 6
const DRAG_CLICK_THRESHOLD_PX = 5

interface DragState {
  startX: number
  startScrollLeft: number
  moved: boolean
}

export function Gallery() {
  const trackRef = useRef<HTMLDivElement>(null)
  const dragState = useRef<DragState>({
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  })
  const [isDragging, setIsDragging] = useState(false)
  const [rotation, setRotation] = useState(0)

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const track = trackRef.current
    if (!track) return

    dragState.current = {
      startX: event.clientX,
      startScrollLeft: track.scrollLeft,
      moved: false,
    }
    setIsDragging(true)
    track.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const track = trackRef.current
    if (!track || !isDragging) return

    const delta = event.clientX - dragState.current.startX

    if (Math.abs(delta) > DRAG_CLICK_THRESHOLD_PX) {
      dragState.current.moved = true
    }

    track.scrollLeft = dragState.current.startScrollLeft - delta

    const nextRotation = Math.max(
      -MAX_ROTATION_DEG,
      Math.min(MAX_ROTATION_DEG, -delta / 20)
    )
    setRotation(nextRotation)
  }

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const track = trackRef.current
    if (track?.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId)
    }
    setIsDragging(false)
    setRotation(0)
  }

  const handleItemClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (dragState.current.moved) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-8 flex items-baseline justify-between md:mb-10">
          <span className="text-xs font-medium tracking-widest text-foreground">
            GALLERY
          </span>
          <span className="text-xs font-medium tracking-widest text-foreground/60">
            CLICK AND DRAG
          </span>
        </div>

        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onPointerCancel={endDrag}
          className={cn(
            "flex touch-pan-y select-none gap-6 overflow-x-auto md:gap-8",
            "[&::-webkit-scrollbar]:hidden",
            isDragging ? "cursor-grabbing" : "cursor-grab"
          )}
          style={{ scrollbarWidth: "none" }}
        >
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={handleItemClick}
              className={cn(
                "h-[450px] shrink-0 rounded-2xl bg-card md:h-[550px]",
                item.widthClass
              )}
              style={{
                transform: isDragging
                  ? `scale(1.03) rotate(${rotation}deg)`
                  : "scale(1) rotate(0deg)",
                transition: isDragging
                  ? "transform 0.05s linear"
                  : "transform 0.3s ease-out",
              }}
            >
              {/* TODO: replace with real lifestyle gallery photos */}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
