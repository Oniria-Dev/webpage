"use client"

import * as React from "react"
import { useTranslations } from "next-intl"

import { products } from "@/src/lib/products"

/**
 * A black pill, bottom left (the mode toggle's pair), naming the piece on show
 * on /products: "02 / 03 · ONI-002 Oniric Studio". It follows the article crossing the
 * middle of the screen and is gone outside the room. Decorative: the articles
 * already say all of it.
 */
export function RoomCounter() {
  const t = useTranslations("Products")
  const [current, setCurrent] = React.useState<number | null>(null)

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const i = products.findIndex((p) => p.slug === entry.target.id)
          if (entry.isIntersecting) setCurrent(i)
          else setCurrent((c) => (c === i ? null : c))
        }
      },
      // A line across the middle of the screen.
      { rootMargin: "-50% 0px -50% 0px" },
    )
    for (const p of products) {
      const el = document.getElementById(p.slug)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  const shown = current ?? 0
  const product = products[shown]
  const pad = (n: number) => String(n).padStart(2, "0")

  return (
    <p
      aria-hidden="true"
      data-active={current !== null || undefined}
      className="font-label pointer-events-none fixed bottom-[clamp(16px,3vw,40px)] left-[clamp(16px,3vw,40px)] z-40 flex items-baseline gap-3 rounded-full border border-white/15 bg-[#0a0a0b] px-5 py-2 text-[13px] leading-none whitespace-nowrap text-white opacity-0 transition-opacity duration-300 data-active:opacity-100 machine:hidden"
    >
      <span className="tabular-nums">
        {pad(shown + 1)} / {pad(products.length)}
      </span>
      <span className="text-white/45">·</span>
      <span>{product.code}</span>
      <span className="hidden sm:inline">{t(`items.${product.slug}.name`)}</span>
    </p>
  )
}
