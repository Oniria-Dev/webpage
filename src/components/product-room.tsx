/// <reference types="react/canary" />
import { ViewTransition } from "react"
import { useTranslations } from "next-intl"

import { ProductHighlights, type Highlight } from "@/src/components/product/product-highlights"
import { ProductLinks } from "@/src/components/product/product-links"
import { ProductLogo } from "@/src/components/product/product-logo"
import { ProductArt } from "@/src/components/product/product-art"
import { Link } from "@/src/i18n/navigation"
import { products, type Product } from "@/src/lib/products"
import { cn } from "@/src/lib/utils"

const gutter = "px-[calc(clamp(4px,1.5vw,16px)+24px)]"
const label = "font-label text-[clamp(13px,1vw,15px)] leading-snug"

// One product as a spread: its code and stack, its logo and name with the pitch
// beside it, where to use it, three figures, then its poster as a catalogue card,
// hung left or right in turn, with code, name and category under it.
function Piece({ product, index }: { product: Product; index: number }) {
  const t = useTranslations("Products")
  const item = `items.${product.slug}` as const
  const name = t(`${item}.name`)

  return (
    <article id={product.slug} aria-labelledby={`${product.slug}-name`} className="flex scroll-mt-8 flex-col gap-[clamp(40px,5vw,72px)]">
      <div className={`grid gap-y-8 md:grid-cols-12 md:gap-x-8 ${gutter}`}>
        <div className="md:col-span-7">
          <p data-reveal className={cn(label, "flex flex-wrap items-baseline gap-x-4 text-[#5e5e63]")}>
            <span className="whitespace-nowrap text-[#0a0a0b]">{product.code}</span>
            <span>{product.stack} — Quito, Ecuador</span>
          </p>
          <h2 id={`${product.slug}-name`} data-reveal className="mt-6 flex items-center gap-[0.3em] text-[clamp(48px,7vw,128px)] leading-[0.95] font-bold tracking-[-0.04em]">
            <ProductLogo product={product} className="size-[0.8em]" />
            {name}
          </h2>
          <p data-reveal className="mt-6 max-w-[30ch] font-editorial text-[clamp(24px,2.4vw,36px)] leading-[1.15]">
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

      {/* The poster as a catalogue card: hung left or right in turn, leaving empty columns. */}
      <figure className={`grid md:grid-cols-12 md:gap-x-8 ${gutter}`}>
        <div className={index % 2 ? "md:col-span-8 md:col-start-5" : "md:col-span-8"}>
          <Link href={`/products/${product.slug}`} aria-label={`${t("view")}: ${name}`} className="group block overflow-hidden transition-opacity active:opacity-80">
            <ViewTransition name={`shot-${product.slug}`} default="none" share="product-shot">
              <div data-reveal>
                <ProductArt product={product} className="transition-transform duration-700 ease-out group-hover:scale-[1.015] motion-reduce:transition-none" />
              </div>
            </ViewTransition>
          </Link>
          <figcaption data-reveal className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <span className="flex items-baseline gap-4">
              <span className={cn(label, "whitespace-nowrap")}>{product.code}</span>
              <span className="text-[clamp(26px,2.6vw,44px)] leading-none font-bold tracking-[-0.03em]">{name}</span>
            </span>
            <span className={label}>
              {t(`${item}.category`)}, {product.year}
            </span>
          </figcaption>
        </div>
      </figure>
    </article>
  )
}

/** Every product as a spread with its logo, pitch, links and poster. */
export function ProductRoom() {
  return (
    <div className="flex flex-col gap-[clamp(120px,14vw,220px)]">
      {products.map((product, i) => (
        <Piece key={product.slug} product={product} index={i} />
      ))}
    </div>
  )
}
