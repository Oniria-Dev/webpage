import { cn } from "@/src/lib/utils"
import { CountUp } from "@/src/components/product/count-up"

export type Highlight = { value: string; label: string }

// Three figures that sum a product up, large in Imbue, each counting up as it enters.
export function ProductHighlights({ items, tone = "light", className }: { items: Highlight[]; tone?: "light" | "dark"; className?: string }) {
  return (
    <dl className={cn("grid grid-cols-1 gap-y-8 sm:grid-cols-3 sm:gap-x-8", className)}>
      {items.map((item) => (
        <div key={item.label} data-reveal className={cn("border-t pt-4", tone === "light" ? "border-[#0a0a0b]/15" : "border-white/20")}>
          <dt className="sr-only">{item.label}</dt>
          <dd>
            <CountUp value={item.value} className="font-editorial block text-[length:calc(var(--editorial-scale,1)*clamp(48px,5vw,88px))] leading-none font-bold" />
            <span className={cn("mt-2 block text-[17px] leading-snug", tone === "light" ? "text-[#0a0a0b]/70" : "text-white/70")}>{item.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
