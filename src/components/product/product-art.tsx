import type { ReactNode } from "react"
import Image from "next/image"
import { useTranslations } from "next-intl"

import { cn } from "@/src/lib/utils"
import type { Product } from "@/src/lib/products"

// Each product's key visual: a poster in the product's own colours, drawn in
// HTML so it stays sharp at any size and its parts can move. Everything is
// sized in container units (cqw: 1% of the poster's width), so the poster is
// one picture that scales as a whole. The words come from Products.art.<slug>.
// At rest (and with reduced motion) every poster shows its finished state.

type ArtProps = { t: ReturnType<typeof useTranslations<"Products.art">>; product: Product }

const frame = "relative aspect-[16/10] w-full overflow-hidden [container-type:inline-size] select-none"

export function ProductArt({ product, className }: { product: Product; className?: string }) {
  const t = useTranslations("Products.art")
  const Art = arts[product.slug]
  if (!Art) return null

  return (
    <div role="img" aria-label={t(`${product.slug}.alt`)} className={cn(frame, className)}>
      <div aria-hidden="true" className="absolute inset-0">
        <Art t={t} product={product} />
      </div>
    </div>
  )
}

/** The piece still to come: an empty plinth with the logo's red dot. */
export function NextArt({ className }: { className?: string }) {
  const t = useTranslations("Products.art")
  return (
    <div role="img" aria-label={t("next")} className={cn(frame, "bg-[#0a0a0b]", className)}>
      <div aria-hidden="true" className="absolute inset-[3cqw] grid place-items-center border border-dashed border-white/25">
        <span className="relative grid size-[6cqw] place-items-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#ED1C24]/60" />
          <span className="size-[2.4cqw] rounded-full bg-[#ED1C24]" />
        </span>
      </div>
    </div>
  )
}

/* ── Argos Suite ─────────────────────────────────────────────────────────────
   Orange field with a Swiss grid. The client and pet record sits at the
   centre of an orbit; the three kinds of business circle it. */
function ArgosArt({ t, product }: ArtProps) {
  const rows = t.raw("argos-suite.rows") as { area: string; note: string }[]
  const dots = ["bg-[#ea580c]", "bg-[#1c1917]", "bg-[#a8a29e]"]

  return (
    <div className="absolute inset-0 bg-[#ea580c] text-[#1c1917]">
      <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(to_right,#1c1917_1px,transparent_1px),linear-gradient(to_bottom,#1c1917_1px,transparent_1px)] [background-size:6.25cqw_6.25cqw]" />

      <p className="font-editorial absolute bottom-[-6.5cqw] left-[3cqw] text-[31cqw] leading-none font-bold tracking-[-0.01em]">Argos</p>

      {/* The orbit: 46cqw across, centred at (69, 27). */}
      <div className="absolute top-[4cqw] left-[46cqw] size-[46cqw]">
        <div className="absolute inset-0 rounded-full border-[0.18cqw] border-dashed border-[#1c1917]/45" />
        <div className="animate-orbit absolute inset-0">
          {rows.map((row, i) => (
            <div key={row.area} className="absolute top-1/2 left-1/2" style={{ transform: `rotate(${i * 120 - 90}deg) translateX(23cqw) rotate(${90 - i * 120}deg)` }}>
              <span className="animate-orbit-counter flex -translate-x-1/2 -translate-y-1/2 items-center gap-[0.8cqw] rounded-full bg-[#1c1917] px-[1.5cqw] py-[0.7cqw] text-[1.55cqw] font-medium whitespace-nowrap text-[#fbf5ee] shadow-[0_0.8cqw_1.6cqw_rgb(0_0_0/0.25)]">
                <span className={cn("size-[0.9cqw] rounded-full ring-[0.15cqw] ring-[#fbf5ee]", dots[i])} />
                {row.area}
              </span>
            </div>
          ))}
        </div>

        {/* The record itself. */}
        <div className="absolute top-1/2 left-1/2 w-[28cqw] -translate-x-1/2 -translate-y-1/2 -rotate-3 rounded-[1.4cqw] bg-[#fbf5ee] p-[1.8cqw] shadow-[0_2.4cqw_4cqw_rgb(28_25_23/0.35)]">
          <div className="flex items-center gap-[1.2cqw]">
            <Image src={`/products/${product.dir}/logo.svg`} alt="" width={64} height={64} unoptimized className="size-[4.4cqw]" />
            <div className="min-w-0">
              <p className="text-[1.05cqw] font-semibold tracking-[0.08em] uppercase opacity-60">{t("argos-suite.record")}</p>
              <p className="font-editorial text-[3.4cqw] leading-none font-bold">{t("argos-suite.pet")}</p>
            </div>
          </div>
          <p className="mt-[0.6cqw] text-[1.25cqw] opacity-70">{t("argos-suite.breed")}</p>
          <ul className="mt-[1.4cqw] flex flex-col gap-[0.8cqw] border-t-[0.12cqw] border-[#1c1917]/15 pt-[1.2cqw]">
            {rows.map((row, i) => (
              <li key={row.area} className="flex items-center gap-[0.9cqw] text-[1.25cqw] leading-tight">
                <span className="relative grid size-[1cqw] shrink-0 place-items-center">
                  {i === 0 && <span className="absolute inset-0 animate-ping rounded-full bg-[#ea580c]/60" />}
                  <span className={cn("size-full rounded-full", dots[i])} />
                </span>
                <span className="font-semibold">{row.area}</span>
                <span className="truncate opacity-60">{row.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

/* ── Oniric ──────────────────────────────────────────────────────────────────
   Night field lit by the logo's gradient. A one-line prompt on the left, a
   film strip running behind, and the finished vertical ad on the right. */
function OniricArt({ t, product }: ArtProps) {
  const steps = t.raw("oniric.steps") as string[]
  const tints = ["from-[#7c3aed] to-[#d946ef]", "from-[#d946ef] to-[#fb923c]", "from-[#fb923c] to-[#7c3aed]", "from-[#4c1d95] to-[#d946ef]"]

  return (
    <div className="absolute inset-0 bg-[#0a0a0b] text-white">
      <div className="animate-drift absolute top-[-14cqw] left-[-10cqw] size-[46cqw] rounded-full bg-[#7c3aed] opacity-70 blur-[7cqw]" />
      <div className="animate-drift absolute top-[10cqw] left-[38cqw] size-[38cqw] rounded-full bg-[#d946ef] opacity-55 blur-[7cqw] [animation-delay:-5s]" />
      <div className="animate-drift absolute top-[30cqw] left-[70cqw] size-[34cqw] rounded-full bg-[#fb923c] opacity-50 blur-[7cqw] [animation-delay:-9s]" />

      {/* Film strip, tilted, running right to left. */}
      <div className="absolute top-[30cqw] left-[-10cqw] w-[130cqw] -rotate-6 overflow-hidden bg-black/70 py-[1.6cqw] opacity-80">
        <div className="absolute inset-x-0 top-[0.4cqw] h-[0.8cqw] [background:repeating-linear-gradient(to_right,rgb(255_255_255/0.5)_0_1cqw,transparent_1cqw_2.4cqw)]" />
        <div className="absolute inset-x-0 bottom-[0.4cqw] h-[0.8cqw] [background:repeating-linear-gradient(to_right,rgb(255_255_255/0.5)_0_1cqw,transparent_1cqw_2.4cqw)]" />
        <div className="animate-strip flex w-max gap-[1.2cqw]">
          {[...Array(20)].map((_, i) => (
            <div key={i} className={cn("aspect-video w-[15cqw] shrink-0 bg-linear-to-br opacity-80", tints[i % tints.length])} />
          ))}
        </div>
      </div>

      {/* The prompt and the three steps. */}
      <div className="absolute top-[6cqw] left-[5cqw] flex max-w-[48cqw] flex-col gap-[1.8cqw]">
        <p className="flex w-fit items-center gap-[1cqw] rounded-full border-[0.12cqw] border-white/20 bg-white/10 px-[2cqw] py-[1.1cqw] text-[1.7cqw] backdrop-blur-md">
          <span className="text-[#f0abfc]">✦</span>
          {t("oniric.prompt")}
          <span className="animate-caret h-[2cqw] w-[0.18cqw] bg-white" />
        </p>
        <ol className="flex items-center gap-[1.2cqw] text-[1.5cqw] text-white/80">
          {steps.map((step, i) => (
            <li key={step} className="flex items-center gap-[1.2cqw]">
              <span className="flex items-center gap-[0.7cqw]">
                <span className="grid size-[2.4cqw] place-items-center rounded-full border-[0.12cqw] border-white/40 text-[1.2cqw] tabular-nums">{i + 1}</span>
                {step}
              </span>
              {i < steps.length - 1 && <span className="h-[0.12cqw] w-[3cqw] bg-white/40" />}
            </li>
          ))}
        </ol>
      </div>

      <p className="font-editorial absolute bottom-[-4.5cqw] left-[3cqw] text-[23cqw] leading-none font-bold">Oniric</p>

      {/* The finished ad, upright like a phone story. */}
      <div className="absolute top-[5cqw] left-[67cqw] aspect-[9/16] w-[22cqw] rotate-3 overflow-hidden rounded-[2.2cqw] border-[0.25cqw] border-white/20 bg-linear-to-b from-[#7c3aed] via-[#d946ef] to-[#fb923c] shadow-[0_3cqw_6cqw_rgb(0_0_0/0.5)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgb(255_255_255/0.35),transparent_55%)]" />
        <span className="absolute top-[1.6cqw] left-[1.6cqw] rounded-full bg-black/35 px-[1cqw] py-[0.35cqw] text-[1cqw] font-semibold tracking-[0.08em] uppercase">{t("oniric.ad")}</span>
        <Image src={`/products/${product.dir}/logo.svg`} alt="" width={96} height={96} unoptimized className="animate-logo-float absolute top-[11cqw] left-1/2 size-[8cqw] -translate-x-1/2 drop-shadow-[0_1cqw_2cqw_rgb(0_0_0/0.3)]" />
        <div className="absolute inset-x-[1.8cqw] bottom-[2.2cqw]">
          <p className="font-editorial text-[3.2cqw] leading-[0.95] font-bold">{t("oniric.caption")}</p>
          <p className="mt-[0.5cqw] text-[1.2cqw] opacity-85">{t("oniric.business")}</p>
          <div className="mt-[1.2cqw] h-[0.4cqw] overflow-hidden rounded-full bg-white/30">
            <div className="animate-progress h-full origin-left rounded-full bg-white" />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── No AIO ──────────────────────────────────────────────────────────────────
   Paper and ink, in the extension's navy, violet and rose. A results page
   where the AI block is struck through and folds away, and the plain results
   rise into its place. */
function NoAioArt({ t, product }: ArtProps) {
  const tabs = t.raw("no-aio.tabs") as string[]
  const result = (w: string) => (
    <div className="flex flex-col gap-[0.7cqw]">
      <div className="flex items-center gap-[0.8cqw]">
        <span className="size-[1.6cqw] rounded-full bg-[#0F172A]/10" />
        <span className="h-[0.8cqw] w-[11cqw] rounded-full bg-[#0F172A]/20" />
      </div>
      <span className={cn("h-[1.3cqw] rounded-full bg-[#1a0dab]/70", w)} />
      <span className="h-[0.8cqw] w-[40cqw] rounded-full bg-[#0F172A]/12" />
      <span className="h-[0.8cqw] w-[32cqw] rounded-full bg-[#0F172A]/12" />
    </div>
  )

  return (
    <div className="absolute inset-0 bg-[#f1f5f9] text-[#0F172A]">
      <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(#0F172A33_0.12cqw,transparent_0.14cqw)] [background-size:2.5cqw_2.5cqw]" />

      {/* The results page, cut off by the bottom edge. */}
      <div className="absolute top-[6cqw] left-[5cqw] w-[54cqw] rounded-t-[1.6cqw] border-[0.12cqw] border-[#0F172A]/10 bg-white px-[2.6cqw] pt-[2.4cqw] pb-[20cqw] shadow-[0_2cqw_5cqw_rgb(15_23_42/0.12)]">
        <div className="flex h-[4.6cqw] items-center gap-[1.2cqw] rounded-full border-[0.12cqw] border-[#0F172A]/15 px-[1.8cqw] text-[1.6cqw]">
          <svg viewBox="0 0 24 24" className="size-[1.8cqw] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M15.5 15.5 21 21" />
          </svg>
          <span className="truncate">{t("no-aio.query")}</span>
        </div>
        <div className="mt-[1.6cqw] flex gap-[2cqw] border-b-[0.12cqw] border-[#0F172A]/10 pb-[1cqw] text-[1.2cqw] text-[#0F172A]/60">
          {tabs.map((tab, i) => (
            <span key={tab} className={cn("relative", i === 0 && "font-semibold text-[#0F172A]", i === tabs.length - 1 && "text-[#7c3aed]")}>
              {tab}
              {i === tabs.length - 1 && <span className="absolute top-1/2 left-[-8%] h-[0.22cqw] w-[116%] -rotate-6 rounded-full bg-[#F43F5E]" />}
            </span>
          ))}
        </div>

        {/* The AI block: struck through, then folded away. */}
        <div className="animate-aio-fold relative mt-[2cqw] h-[13cqw] overflow-hidden">
          <div className="h-[13cqw] rounded-[1.2cqw] bg-linear-to-br from-[#ede9fe] to-[#ffe4e6] p-[1.8cqw]">
            <p className="flex items-center gap-[0.7cqw] text-[1.3cqw] font-semibold text-[#6d28d9]">
              <span>✦</span>
              {t("no-aio.overview")}
            </p>
            <div className="mt-[1.4cqw] flex flex-col gap-[0.9cqw]">
              {["w-[44cqw]", "w-[40cqw]", "w-[30cqw]"].map((w) => (
                <span key={w} className={cn("h-[1cqw] rounded-full bg-[#c4b5fd]/70", w)} />
              ))}
            </div>
          </div>
          <span className="animate-strike absolute top-1/2 left-[2cqw] h-[0.7cqw] w-[45cqw] origin-left -rotate-[8deg] rounded-full bg-[#F43F5E]" />
        </div>

        <div className="mt-[2.4cqw] flex flex-col gap-[2.4cqw]">
          {result("w-[30cqw]")}
          {result("w-[24cqw]")}
          {result("w-[34cqw]")}
        </div>
      </div>

      <Image src={`/products/${product.dir}/logo.svg`} alt="" width={160} height={160} unoptimized className="animate-logo-float absolute top-[7cqw] left-[68cqw] size-[22cqw] rotate-6 drop-shadow-[0_2.4cqw_3cqw_rgb(15_23_42/0.3)]" />
      <p className="font-editorial absolute right-[4cqw] bottom-[3.5cqw] text-[12cqw] leading-none font-bold">No AIO</p>
    </div>
  )
}

const arts: Record<string, (props: ArtProps) => ReactNode> = {
  "argos-suite": ArgosArt,
  oniric: OniricArt,
  "no-aio": NoAioArt,
}
