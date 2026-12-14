"use client"

import * as React from "react"

// A figure that counts up from zero the first time it comes into view. Text
// that is not a whole number (like "MIT") just shows. With reduced motion,
// or before the script runs, the final figure is there from the start.
export function CountUp({ value, className }: { value: string; className?: string }) {
  const match = /^(\D*)(\d+)(\D*)$/.exec(value)
  const target = match ? Number(match[2]) : 0
  const ref = React.useRef<HTMLSpanElement>(null)
  const [shown, setShown] = React.useState(value)

  React.useEffect(() => {
    if (!match || target === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const el = ref.current
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return
    const [, before, , after] = match
    setShown(`${before}0${after}`)
    let frame = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1200)
        setShown(`${before}${Math.round(target * (1 - Math.pow(1 - p, 3)))}${after}`)
        if (p < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return (
    <span ref={ref} className={className}>
      {shown}
    </span>
  )
}
