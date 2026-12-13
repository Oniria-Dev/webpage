import { useTranslations } from "next-intl"

import { cn } from "@/src/lib/utils"
import { linkOrder, type Product } from "@/src/lib/products"

// Where to use or read the product: its web app, its store listing and, when
// it is open source, its repo. The first link is the main action, filled; the
// rest are outlined. `tone` is the field the buttons sit on.
export function ProductLinks({
  product,
  name,
  tone = "light",
  className,
}: {
  product: Product
  name: string
  tone?: "light" | "dark"
  className?: string
}) {
  const t = useTranslations("Products")
  const links = linkOrder.filter((key) => product.links[key])
  const filled = tone === "light" ? "bg-[#0a0a0b] text-white" : "bg-white text-[#0a0a0b]"
  const outlined = tone === "light" ? "border border-[#0a0a0b]/25 hover:border-[#0a0a0b]" : "border border-white/30 hover:border-white"

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {links.map((key, i) => (
        <a
          key={key}
          href={product.links[key]}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "group inline-flex items-center gap-2 px-5 py-3 text-[17px] transition-[opacity,border-color] active:opacity-70",
            i === 0 ? `${filled} hover:opacity-85` : outlined,
          )}
        >
          {t(`links.${key}`, { name })}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        </a>
      ))}
      {product.openSource && (
        <span className={cn("px-3 py-1 text-[15px]", tone === "light" ? "bg-[#0a0a0b]/5" : "bg-white/10")}>{t("openSource")}</span>
      )}
    </div>
  )
}
