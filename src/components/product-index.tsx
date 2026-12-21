"use client"

import * as React from "react"
import { useTranslations } from "next-intl"

import { Link } from "@/src/i18n/navigation"
import { NextArt, ProductArt } from "@/src/components/product/product-art"
import { ProductLogo } from "@/src/components/product/product-logo"
import { products } from "@/src/lib/products"

const gutter = "px-[calc(clamp(4px,1.5vw,16px)+24px)]"

/**
 * The products as a list on the black field, with a stage beside it. With a
 * mouse, a white bar slides to the row under the pointer or focus and the stage
 * opens that product's poster from its centre; at rest the stage shows the
 * first one, so the field is never empty. On touch, or on a narrow screen,
 * each poster sits under its row. The last row is the piece still to come.
 * Each row carries its inventory code; a label follows the pointer over a product.
 */
export function ProductIndex() {
  const t = useTranslations("Products")
  const [active, setActive] = React.useState<number | null>(null)
  const [bar, setBar] = React.useState({ top: 0, height: 0 })
  const stage = React.useRef<HTMLDivElement>(null)
  const shown = active ?? 0

  const enter = (i: number) => (e: React.SyntheticEvent<HTMLLIElement>) => {
    setActive(i)
    setBar({ top: e.currentTarget.offsetTop, height: e.currentTarget.offsetHeight })
  }
  const leave = () => {
    setActive(null)
    stage.current?.style.setProperty("--x", "0px")
    stage.current?.style.setProperty("--y", "0px")
  }
  // The poster drifts up to 10px toward the pointer; the CSS transition smooths it.
  // The label sits at the pointer itself (--cx, --cy).
  const drift = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--cx", `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty("--cy", `${e.clientY - box.top}px`)
    stage.current?.style.setProperty("--x", `${((e.clientX - box.left) / box.width - 0.5) * 20}px`)
    stage.current?.style.setProperty("--y", `${((e.clientY - box.top) / box.height - 0.5) * 20}px`)
  }

  const panel = (i: number, art: React.ReactNode, key: string) => (
    <div
      key={key}
      data-active={shown === i || undefined}
      className="absolute inset-0 transition-[clip-path] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] [clip-path:inset(50%)] data-active:z-10 data-active:[clip-path:inset(0)] motion-reduce:opacity-0 motion-reduce:transition-opacity motion-reduce:[clip-path:none] motion-reduce:data-active:opacity-100"
    >
      {art}
    </div>
  )

  return (
    <div className="relative pointer-fine:md:grid pointer-fine:md:grid-cols-12" onMouseMove={drift} onMouseLeave={leave}>
      <div className="relative pointer-fine:md:col-span-7">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 hidden bg-white opacity-0 transition-[translate,height,opacity] duration-350 ease-out data-active:opacity-100 motion-reduce:transition-none pointer-fine:md:block"
          data-active={active !== null || undefined}
          style={{ translate: `0 ${bar.top}px`, height: bar.height }}
        />
        <ul role="list" className="relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && leave()}>
          {products.map((product, i) => {
            const name = t(`items.${product.slug}.name`)
            return (
              <li key={product.slug} data-reveal data-active={active === i || undefined} className="transition-colors duration-300 pointer-fine:data-active:text-[#0a0a0b]" onMouseEnter={enter(i)} onFocus={enter(i)}>
                <Link href={`/products/${product.slug}`} className={`group/row flex flex-col gap-2 py-[clamp(14px,1.8vw,28px)] ${gutter}`}>
                  <span className="font-label flex items-baseline gap-4 text-[clamp(13px,1vw,15px)] opacity-60">
                    <span className="whitespace-nowrap">{product.code}</span>
                    <span>
                      {t(`items.${product.slug}.category`)} · {product.year}
                    </span>
                  </span>
                  <span className="flex items-center gap-[0.3em] text-[clamp(40px,6vw,104px)] leading-[0.95] font-bold tracking-[-0.04em]">
                    <ProductLogo product={product} className="size-[0.7em] transition-transform duration-500 ease-out group-hover/row:scale-110 group-hover/row:-rotate-6" />
                    {name}
                    <span aria-hidden="true" className="ml-auto text-[0.4em] opacity-0 transition-opacity duration-300 group-focus-visible/row:opacity-100">
                      →
                    </span>
                  </span>
                </Link>
                <div className={`pb-[clamp(20px,3vw,40px)] ${gutter} pointer-fine:md:hidden`}>
                  <ProductArt product={product} />
                </div>
              </li>
            )
          })}
          <li
            data-reveal
            data-active={active === products.length || undefined}
            className="transition-colors duration-300 pointer-fine:data-active:text-[#0a0a0b]"
            onMouseEnter={enter(products.length)}
          >
            <p className={`flex flex-col gap-2 py-[clamp(14px,1.8vw,28px)] ${gutter}`}>
              {/* shortcut: assumes codes run ONI-001, ONI-002… in order; give it real data if they ever skip. */}
              <span className="font-label text-[clamp(13px,1vw,15px)] opacity-60">ONI-{String(products.length + 1).padStart(3, "0")}</span>
              <span className="text-[clamp(40px,6vw,104px)] leading-[0.95] font-bold tracking-[-0.04em] [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1.5px_currentColor]">{t("next")}</span>
            </p>
          </li>
        </ul>
      </div>

      {/* White, inverted by difference: white on the black field, black on the white bar. */}
      <span
        aria-hidden="true"
        data-active={(active !== null && active < products.length) || undefined}
        className="font-label pointer-events-none absolute top-0 left-0 z-20 hidden translate-x-[calc(var(--cx,0px)+18px)] translate-y-[calc(var(--cy,0px)+18px)] bg-white px-2 py-1 text-[13px] text-[#0a0a0b] opacity-0 mix-blend-difference transition-opacity duration-200 data-active:opacity-100 pointer-fine:md:block"
      >
        {t("cursor")}
      </span>

      {/* The stage: sticky beside the list while it scrolls past. */}
      <div aria-hidden="true" className="hidden pr-[calc(clamp(4px,1.5vw,16px)+24px)] pointer-fine:md:col-span-5 pointer-fine:md:block">
        <div className="sticky top-[max(24px,calc(50vh-15vw))]">
          <div ref={stage} className="relative aspect-[16/10] translate-x-(--x) translate-y-(--y) transition-transform duration-300 ease-out motion-reduce:translate-none">
            {products.map((product, i) => panel(i, <ProductArt product={product} />, product.slug))}
            {panel(products.length, <NextArt />, "next")}
          </div>
        </div>
      </div>
    </div>
  )
}
