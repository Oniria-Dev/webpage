"use client"

import * as React from "react"
import Image from "next/image"

import { cn } from "@/src/lib/utils"

const STEP = 4000

/**
 * A product's screens as one moving piece: each shot fades into the next every
 * four seconds with a slow push-in, and a thin bar per shot fills along the top.
 * It only plays while on screen. With reduced motion it is the first shot, still.
 */
export function ProductReel({
  dir,
  images,
  labels,
  name,
  priority,
  className,
}: {
  dir: string
  images: readonly string[]
  labels: string[]
  name: string
  priority?: boolean
  className?: string
}) {
  const box = React.useRef<HTMLDivElement>(null)
  const [current, setCurrent] = React.useState(0)
  const [previous, setPrevious] = React.useState<number | null>(null)
  const [playing, setPlaying] = React.useState(false)

  React.useEffect(() => {
    if (images.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const io = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), { threshold: 0.25 })
    if (box.current) io.observe(box.current)
    return () => io.disconnect()
  }, [images.length])

  React.useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setCurrent((c) => {
        setPrevious(c)
        return (c + 1) % images.length
      })
    }, STEP)
    return () => window.clearInterval(id)
  }, [playing, images.length])

  return (
    <div ref={box} className={cn("relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0b]", className)}>
      {images.map((image, k) => {
        const shown = k === current
        return (
          <Image
            key={image}
            src={`/products/${dir}/${image}.webp`}
            alt={shown ? `${name}: ${labels[k]}` : ""}
            aria-hidden={!shown || undefined}
            fill
            priority={priority && k === 0}
            sizes="100vw"
            className={cn(
              "object-cover transition-opacity duration-1000 ease-out",
              shown ? "opacity-100" : "opacity-0",
              playing && (shown || k === previous) && "animate-kenburns",
            )}
          />
        )
      })}
      {images.length > 1 && (
        <div aria-hidden="true" className="absolute inset-x-0 top-0 flex gap-1.5 p-3">
          {images.map((image, k) => (
            <span key={image} className="h-[3px] flex-1 overflow-hidden bg-white/35 mix-blend-difference">
              <span
                // Re-keyed on each pass so the active bar's fill starts over.
                key={k === current ? `${image}-${current}-${previous}` : image}
                className={cn(
                  "block h-full origin-left bg-white",
                  k === current && playing ? "animate-reel-fill" : k < current ? "scale-x-100" : "scale-x-0",
                  !playing && k === current && "scale-x-100",
                )}
              />
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
