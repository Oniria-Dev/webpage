/// <reference types="react/canary" />
import { ViewTransition } from "react"
import { useTranslations } from "next-intl"

import { ProductHighlights, type Highlight } from "@/src/components/product/product-highlights"
import { ProductLinks } from "@/src/components/product/product-links"
import { ProductLogo } from "@/src/components/product/product-logo"
import { ProductArt } from "@/src/components/product/product-art"
import { RoomCounter } from "@/src/components/room-counter"
import { Link } from "@/src/i18n/navigation"
import { products, type Product } from "@/src/lib/products"
import { cn } from "@/src/lib/utils"

const gutter = "px-[calc(clamp(4px,1.5vw,16px)+24px)]"
const label = "font-label text-[clamp(13px,1vw,15px)] leading-snug"

// One product as an object on show, after Teenage Engineering: its poster full
// bleed (a 16:10 screen on a desktop) with only its code, name and category in
// small type under it; then its stack, name and pitch, where to use it, three figures.
function Piece({ product }: { product: Product }) {
  const t = useTranslations("Products")
  const item = `items.${product.slug}` as const
  const name = t(`${item}.name`)

  return (
    <article id={product.slug} aria-labelledby={`${product.slug}-name`} className="flex scroll-mt-0 flex-col gap-[clamp(40px,5vw,72px)]">
      <figure>
        <Link href={`/products/${product.slug}`} aria-label={`${t("view")}: ${name}`} className="group block overflow-hidden transition-opacity active:opacity-80">
          <ViewTransition name={`shot-${product.slug}`} default="none" share="product-shot">
            <div data-reveal>
              <ProductArt product={product} className="transition-transform duration-700 ease-out group-hover:scale-[1.01] motion-reduce:transition-none" />
            </div>
          </ViewTransition>
        </Link>
        <figcaption className={cn(label, "mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1", gutter)}>
          <span className="flex items-baseline gap-4">
            <span className="whitespace-nowrap">{product.code}</span>
            <span>{name}</span>
          </span>
          <span className="text-[#5e5e63]">
            {t(`${item}.category`)}, {product.year}
          </span>
        </figcaption>
      </figure>

      <div className={`grid gap-y-8 md:grid-cols-12 md:gap-x-8 ${gutter}`}>
        <div className="md:col-span-7">
          {/* The code is already on the poster's label, just above. */}
          <p data-reveal className={cn(label, "text-[#5e5e63]")}>
            {product.stack} — Quito, Ecuador
          </p>
          <h2 id={`${product.slug}-name`} data-reveal className="font-label mt-6 flex items-center gap-[0.3em] text-[clamp(40px,5.6vw,96px)] leading-none font-medium">
            <ProductLogo product={product} className="size-[0.8em]" />
            {name}
          </h2>
          <p data-reveal className="mt-6 max-w-[30ch] font-editorial text-[length:calc(var(--editorial-scale,1)*clamp(24px,2.4vw,36px))] leading-[1.15]">
            {t(`${item}.tagline`)}
          </p>
        </div>
        <div className="flex flex-col justify-end gap-6 md:col-span-5">
          <p data-reveal className="max-w-[52ch] text-[clamp(17px,1.3vw,19px)] leading-relaxed">
            {t(`${item}.description`)}
          </p>
          <div data-reveal className="flex flex-col gap-4">
            <ProductLinks product={product} name={name} />
            <Link href={`/products/${product.slug}`} className="group w-fit text-[17px] underline underline-offset-4">
              {t("view")} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </div>

      <ProductHighlights items={t.raw(`${item}.highlights`) as Highlight[]} className={gutter} />

    </article>
  )
}

/** Every product as an object on show, then its pitch, links and figures. */
export function ProductRoom() {
  return (
    <div className="flex flex-col gap-[clamp(120px,14vw,220px)]">
      {products.map((product) => (
        <Piece key={product.slug} product={product} />
      ))}
      <RoomCounter />
    </div>
  )
}
