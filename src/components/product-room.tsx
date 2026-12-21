import { useTranslations } from "next-intl"

import { Cedula } from "@/src/components/cedula"
import { ProductHighlights, type Highlight } from "@/src/components/product/product-highlights"
import { ProductLinks } from "@/src/components/product/product-links"
import { ProductLogo } from "@/src/components/product/product-logo"
import { ProductArt } from "@/src/components/product/product-art"
import { Link } from "@/src/i18n/navigation"
import { products, type Product } from "@/src/lib/products"

const gutter = "px-[calc(clamp(4px,1.5vw,16px)+24px)]"

// One product as a spread: its logo and name with the pitch beside it, where to
// use it, three figures, then its poster full-bleed under its Cedula.
function Piece({ product, index }: { product: Product; index: number }) {
  const t = useTranslations("Products")
  const item = `items.${product.slug}` as const
  const name = t(`${item}.name`)

  return (
    <article id={product.slug} aria-labelledby={`${product.slug}-name`} className="flex scroll-mt-8 flex-col gap-[clamp(40px,5vw,72px)]">
      <div className={`grid gap-y-8 md:grid-cols-12 md:gap-x-8 ${gutter}`}>
        <div className="md:col-span-7">
          <p data-reveal className="flex items-center gap-4 text-[17px]">
            <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-10 bg-current opacity-40" />
            <span>{t(`${item}.category`)}</span>
          </p>
          <h2 id={`${product.slug}-name`} data-reveal className="mt-6 flex items-center gap-[0.3em] font-editorial text-[length:calc(var(--editorial-scale,1)*clamp(48px,7vw,128px))] leading-[0.95] font-bold tracking-normal">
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

      <figure>
        <Link href={`/products/${product.slug}`} aria-label={`${t("view")}: ${name}`} className="group block overflow-hidden transition-opacity active:opacity-80">
          <div data-reveal>
            <ProductArt product={product} className="transition-transform duration-700 ease-out group-hover:scale-[1.015] motion-reduce:transition-none" />
          </div>
        </Link>
        {/* Pulled up over the picture's bottom edge, like a label on the wall
            under a painting. */}
        <div data-reveal className={`relative z-10 -mt-8 ${gutter}`}>
          <Cedula
            as="figcaption"
            name={name}
            medium={`${t(`${item}.category`)}, ${product.year}`}
            origin="Quito, Ecuador"
            className="max-w-full text-[24px]"
          />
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
