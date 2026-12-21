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
    <div role="img" aria-label={t("next")} className={cn(frame, "bg-[#ebe9e1]", className)}>
      <div aria-hidden="true" className="absolute inset-[3cqw] grid place-items-center border-[0.15cqw] border-dashed border-[#0a0a0b]/40">
        <span className="relative grid size-[6cqw] place-items-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#ED1C24]/60" />
          <span className="size-[2.4cqw] rounded-full bg-[#ED1C24]" />
        </span>
      </div>
    </div>
  )
}

/* All three are printed the same way, after Swissted: bone paper (#ebe9e1),
   black ink (#0a0a0b) and one spot ink per product, flat. No gradients, blur
   or shadows; tints of an ink stand in for a screen. The big word is always
   in the spot ink. */

/* ── Argos Suite ─────────────────────────────────────────────────────────────
   Spot ink: orange. A Swiss grid; the client and pet record sits at the
   centre of an orbit and the three kinds of business circle it. */
function ArgosArt({ t, product }: ArtProps) {
  const rows = t.raw("argos-suite.rows") as { area: string; note: string }[]
  const dots = ["bg-[#ea580c]", "bg-[#0a0a0b]", "bg-[#ebe9e1] ring-[0.15cqw] ring-inset ring-[#0a0a0b]"]

  return (
    <div className="absolute inset-0 bg-[#ebe9e1] text-[#0a0a0b]">
      <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,#0a0a0b_1px,transparent_1px),linear-gradient(to_bottom,#0a0a0b_1px,transparent_1px)] [background-size:6.25cqw_6.25cqw]" />

      <p className="font-editorial absolute bottom-[-6.5cqw] left-[3cqw] text-[31cqw] leading-none font-bold tracking-[-0.01em] text-[#ea580c]">Argos</p>

      {/* The orbit: 46cqw across, centred at (69, 27). */}
      <div className="absolute top-[4cqw] left-[46cqw] size-[46cqw]">
        <div className="absolute inset-0 rounded-full border-[0.18cqw] border-dashed border-[#0a0a0b]/50" />
        <div className="animate-orbit absolute inset-0">
          {rows.map((row, i) => (
            <div key={row.area} className="absolute top-1/2 left-1/2" style={{ transform: `rotate(${i * 120 - 90}deg) translateX(23cqw) rotate(${90 - i * 120}deg)` }}>
              <span className="animate-orbit-counter flex -translate-x-1/2 -translate-y-1/2 items-center gap-[0.8cqw] rounded-full bg-[#0a0a0b] px-[1.5cqw] py-[0.7cqw] text-[1.55cqw] font-medium whitespace-nowrap text-[#ebe9e1]">
                <span className={cn("size-[0.9cqw] rounded-full ring-[0.15cqw] ring-[#ebe9e1]", dots[i])} />
                {row.area}
              </span>
            </div>
          ))}
        </div>

        {/* The record itself. */}
        <div className="absolute top-1/2 left-1/2 w-[28cqw] -translate-x-1/2 -translate-y-1/2 -rotate-3 rounded-[1.4cqw] border-[0.2cqw] border-[#0a0a0b] bg-[#ebe9e1] p-[1.8cqw]">
          <div className="flex items-center gap-[1.2cqw]">
            <Image src={`/products/${product.dir}/logo.svg`} alt="" width={64} height={64} unoptimized className="size-[4.4cqw]" />
            <div className="min-w-0">
              <p className="text-[1.05cqw] font-semibold tracking-[0.08em] uppercase opacity-60">{t("argos-suite.record")}</p>
              <p className="font-editorial text-[3.4cqw] leading-none font-bold">{t("argos-suite.pet")}</p>
            </div>
          </div>
          <p className="mt-[0.6cqw] text-[1.25cqw] opacity-70">{t("argos-suite.breed")}</p>
          <ul className="mt-[1.4cqw] flex flex-col gap-[0.8cqw] border-t-[0.12cqw] border-[#0a0a0b]/20 pt-[1.2cqw]">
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
   Spot ink: violet. A one-line prompt on the left, a film strip running
   behind, and the finished vertical ad on the right. */
function OniricArt({ t }: ArtProps) {
  const steps = t.raw("oniric.steps") as string[]
  const holes = "absolute inset-x-0 h-[0.8cqw] [background:repeating-linear-gradient(to_right,#ebe9e1_0_1cqw,transparent_1cqw_2.4cqw)]"

  return (
    <div className="absolute inset-0 bg-[#ebe9e1] text-[#0a0a0b]">
      {/* Two flat discs of the spot ink, one overprinting the other. */}
      <div className="absolute top-[-12cqw] left-[-8cqw] size-[40cqw] rounded-full bg-[#7c3aed]/20" />
      <div className="absolute top-[-4cqw] left-[56cqw] size-[48cqw] rounded-full border-[0.25cqw] border-[#7c3aed]" />

      {/* Film strip, tilted, running right to left: blank frames and violet ones. */}
      <div className="absolute top-[30cqw] left-[-10cqw] w-[130cqw] -rotate-6 overflow-hidden bg-[#0a0a0b] py-[1.6cqw]">
        <div className={cn(holes, "top-[0.4cqw]")} />
        <div className={cn(holes, "bottom-[0.4cqw]")} />
        <div className="animate-strip flex w-max gap-[1.2cqw]">
          {[...Array(20)].map((_, i) => (
            <div key={i} className={cn("aspect-video w-[15cqw] shrink-0", i % 2 ? "bg-[#ebe9e1]" : "bg-[#7c3aed]")} />
          ))}
        </div>
      </div>

      {/* The prompt and the three steps. */}
      <div className="absolute top-[6cqw] left-[5cqw] flex max-w-[48cqw] flex-col gap-[1.8cqw]">
        <p className="flex w-fit items-center gap-[1cqw] rounded-full border-[0.18cqw] border-[#0a0a0b] bg-[#ebe9e1] px-[2cqw] py-[1.1cqw] text-[1.7cqw]">
          <span className="text-[#7c3aed]">✦</span>
          {t("oniric.prompt")}
          <span className="animate-caret h-[2cqw] w-[0.18cqw] bg-[#0a0a0b]" />
        </p>
        <ol className="flex items-center gap-[1.2cqw] text-[1.5cqw]">
          {steps.map((step, i) => (
            <li key={step} className="flex items-center gap-[1.2cqw]">
              <span className="flex items-center gap-[0.7cqw]">
                <span className="grid size-[2.4cqw] place-items-center rounded-full border-[0.15cqw] border-[#0a0a0b] text-[1.2cqw] tabular-nums">{i + 1}</span>
                {step}
              </span>
              {i < steps.length - 1 && <span className="h-[0.15cqw] w-[3cqw] bg-[#0a0a0b]" />}
            </li>
          ))}
        </ol>
      </div>

      <p className="font-editorial absolute bottom-[-4.5cqw] left-[3cqw] text-[23cqw] leading-none font-bold text-[#7c3aed]">Oniric</p>

      {/* The finished ad, upright like a phone story, with the logo's ring and spark. */}
      <div className="absolute top-[5cqw] left-[67cqw] aspect-[9/16] w-[22cqw] rotate-3 overflow-hidden rounded-[2.2cqw] border-[0.25cqw] border-[#0a0a0b] bg-[#7c3aed] text-[#ebe9e1]">
        <span className="absolute top-[1.6cqw] left-[1.6cqw] rounded-full bg-[#0a0a0b] px-[1cqw] py-[0.35cqw] text-[1cqw] font-semibold tracking-[0.08em] uppercase">{t("oniric.ad")}</span>
        <svg viewBox="4 3 18 17" className="animate-logo-float absolute top-[11cqw] left-1/2 size-[8cqw] -translate-x-1/2">
          <circle cx="11" cy="13" r="6" fill="none" stroke="currentColor" strokeWidth="2.6" />
          <path d="M18.5 3.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="currentColor" />
        </svg>
        <div className="absolute inset-x-[1.8cqw] bottom-[2.2cqw]">
          <p className="font-editorial text-[3.2cqw] leading-[0.95] font-bold">{t("oniric.caption")}</p>
          <p className="mt-[0.5cqw] text-[1.2cqw] opacity-85">{t("oniric.business")}</p>
          <div className="mt-[1.2cqw] h-[0.4cqw] overflow-hidden rounded-full bg-[#0a0a0b]/30">
            <div className="animate-progress h-full origin-left rounded-full bg-[#0a0a0b]" />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── No AIO ──────────────────────────────────────────────────────────────────
   Spot ink: rose. A results page where the AI block is struck through and
   folds away, and the plain results rise into its place. */
function NoAioArt({ t }: ArtProps) {
  const tabs = t.raw("no-aio.tabs") as string[]
  const result = (w: string) => (
    <div className="flex flex-col gap-[0.7cqw]">
      <div className="flex items-center gap-[0.8cqw]">
        <span className="size-[1.6cqw] rounded-full bg-[#0a0a0b]/15" />
        <span className="h-[0.8cqw] w-[11cqw] rounded-full bg-[#0a0a0b]/25" />
      </div>
      <span className={cn("h-[1.3cqw] rounded-full bg-[#0a0a0b]/80", w)} />
      <span className="h-[0.8cqw] w-[40cqw] rounded-full bg-[#0a0a0b]/15" />
      <span className="h-[0.8cqw] w-[32cqw] rounded-full bg-[#0a0a0b]/15" />
    </div>
  )

  return (
    <div className="absolute inset-0 bg-[#ebe9e1] text-[#0a0a0b]">
      <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(#0a0a0b33_0.12cqw,transparent_0.14cqw)] [background-size:2.5cqw_2.5cqw]" />

      {/* The results page, cut off by the bottom edge. */}
      <div className="absolute top-[6cqw] left-[5cqw] w-[54cqw] rounded-t-[1.6cqw] border-[0.2cqw] border-[#0a0a0b] bg-[#ebe9e1] px-[2.6cqw] pt-[2.4cqw] pb-[20cqw]">
        <div className="flex h-[4.6cqw] items-center gap-[1.2cqw] rounded-full border-[0.15cqw] border-[#0a0a0b] px-[1.8cqw] text-[1.6cqw]">
          <svg viewBox="0 0 24 24" className="size-[1.8cqw] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M15.5 15.5 21 21" />
          </svg>
          <span className="truncate">{t("no-aio.query")}</span>
        </div>
        <div className="mt-[1.6cqw] flex gap-[2cqw] border-b-[0.12cqw] border-[#0a0a0b]/20 pb-[1cqw] text-[1.2cqw] text-[#0a0a0b]/60">
          {tabs.map((tab, i) => (
            <span key={tab} className={cn("relative", i === 0 && "font-semibold text-[#0a0a0b]", i === tabs.length - 1 && "text-[#F43F5E]")}>
              {tab}
              {i === tabs.length - 1 && <span className="absolute top-1/2 left-[-8%] h-[0.22cqw] w-[116%] -rotate-6 rounded-full bg-[#F43F5E]" />}
            </span>
          ))}
        </div>

        {/* The AI block: struck through, then folded away. */}
        <div className="animate-aio-fold relative mt-[2cqw] h-[13cqw] overflow-hidden">
          <div className="h-[13cqw] rounded-[1.2cqw] bg-[#F43F5E]/15 p-[1.8cqw]">
            <p className="flex items-center gap-[0.7cqw] text-[1.3cqw] font-semibold text-[#F43F5E]">
              <span>✦</span>
              {t("no-aio.overview")}
            </p>
            <div className="mt-[1.4cqw] flex flex-col gap-[0.9cqw]">
              {["w-[44cqw]", "w-[40cqw]", "w-[30cqw]"].map((w) => (
                <span key={w} className={cn("h-[1cqw] rounded-full bg-[#F43F5E]/35", w)} />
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

      {/* The extension's logo in the two inks: the magnifier, its spark struck through. */}
      <svg viewBox="0 0 128 128" className="animate-logo-float absolute top-[7cqw] left-[68cqw] size-[22cqw] rotate-6">
        <rect width="128" height="128" rx="30" fill="#0a0a0b" />
        <circle cx="56" cy="56" r="27" fill="none" stroke="#ebe9e1" strokeWidth="10" />
        <line x1="76" y1="76" x2="100" y2="100" stroke="#ebe9e1" strokeWidth="13" strokeLinecap="round" />
        <path d="M56 41 C58 50 62 54 71 56 C62 58 58 62 56 71 C54 62 50 58 41 56 C50 54 54 50 56 41Z" fill="#ebe9e1" />
        <line x1="41" y1="71" x2="71" y2="41" stroke="#F43F5E" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <p className="font-editorial absolute right-[4cqw] bottom-[3.5cqw] text-[12cqw] leading-none font-bold text-[#F43F5E]">No AIO</p>
    </div>
  )
}

const arts: Record<string, (props: ArtProps) => ReactNode> = {
  "argos-suite": ArgosArt,
  oniric: OniricArt,
  "no-aio": NoAioArt,
}
