import type { ReactNode } from "react"
import { useTranslations } from "next-intl"
import { PawPrint } from "lucide-react"

import { cn } from "@/src/lib/utils"
import type { Product } from "@/src/lib/products"

export type Feature = { title: string; description: string }

type GridProps = { product: Product; features: Feature[] }

/* Each product's features drawn as an object from its own world, printed like
   its poster (product-art.tsx): bone paper, black ink and its one spot ink.
   The features come in the order of messages/*.json, so each drawing places
   them by index. */

const title = "font-label text-[clamp(22px,2vw,30px)] leading-tight font-medium"
const body = "mt-3 max-w-[44ch] text-[clamp(16px,1.2vw,18px)] leading-snug"
const mark = "font-label text-[13px] tabular-nums"
const nn = (i: number) => String(i + 1).padStart(2, "0")

/* ── Argos Suite: the clinic's floor plan ────────────────────────────────────
   The walls are the black gap between rooms. Daycare, grooming and the vet
   are rooms on the hall where the client and pet record walks between them;
   finance is the front desk and modules the plan's title block, with the
   areas a grooming salon turns on. */

// Where each room sits: [sm, lg] spans over 2 and 4 columns.
const rooms = ["sm:col-span-2 lg:col-span-2", "", "", "sm:col-span-2 lg:col-span-4", "lg:col-span-2", "lg:col-span-2"]
// Doors open into the hall: under the rooms above it, over the ones below.
const doors: ("bottom" | "top" | null)[] = ["bottom", "bottom", "bottom", null, "top", null]

function Door({ side }: { side: "top" | "bottom" }) {
  const bottom = side === "bottom"
  return (
    <span aria-hidden="true">
      {/* The gap in the wall, in the room's own colour. */}
      <span className={cn("absolute right-[12%] h-[3px] w-11 bg-inherit", bottom ? "-bottom-[3px]" : "-top-[3px]")} />
      {/* The leaf and its swing. */}
      <span className={cn("absolute right-[12%] h-11 w-[2px] bg-[#0a0a0b]", bottom ? "bottom-0" : "top-0")} />
      <span
        className={cn(
          "absolute right-[12%] size-11 border-l border-dashed border-[#0a0a0b]/50",
          bottom ? "bottom-0 rounded-tl-full border-t" : "top-0 rounded-bl-full border-b",
        )}
      />
    </span>
  )
}

function ArgosPlan({ features }: GridProps) {
  return (
    // Rooms reveal as one plan: hidden rooms would show the black walls behind them.
    <ul data-reveal role="list" className="grid gap-[3px] border-[3px] border-[#0a0a0b] bg-[#0a0a0b] sm:grid-cols-2 lg:grid-cols-4">
      {features.map((feature, i) => {
        const door = doors[i]
        return (
          <li
            key={feature.title}
            // Hover: 15% orange over the paper, solid, so the walls stay hidden.
            className={cn(
              "relative flex min-h-[clamp(200px,18vw,280px)] flex-col bg-[#ebe9e1] p-[clamp(20px,2.4vw,36px)] transition-colors duration-300 hover:bg-[#ebd3c1]",
              i === 3 && "min-h-0",
              rooms[i],
            )}
          >
            <span className={cn(mark, "text-[#5e5e63]")}>{nn(i)}</span>
            <h3 className={cn(title, "mt-auto pt-8 tracking-wide uppercase")}>{feature.title}</h3>
            <p className={cn(body, "text-[#0a0a0b]/70")}>{feature.description}</p>

            {/* The hall: a pet walking from room to room. */}
            {i === 3 && (
              <span aria-hidden="true" className="mt-6 flex justify-between gap-2 text-[#ea580c]">
                {[...Array(10)].map((_, j) => (
                  <PawPrint key={j} className="size-5 rotate-90 even:translate-y-3" strokeWidth={2} />
                ))}
              </span>
            )}

            {/* The title block: which areas this business turned on. */}
            {i === 5 && (
              <ul aria-hidden="true" className={cn(mark, "mt-6 flex flex-wrap gap-x-6 gap-y-2")}>
                {features.slice(0, 3).map((area, j) => (
                  <li key={area.title} className={cn("flex items-center gap-2", j !== 1 && "text-[#0a0a0b]/40")}>
                    <span className={cn("size-3 border-2 border-current", j === 1 && "border-[#0a0a0b] bg-[#ea580c]")} />
                    {area.title}
                  </li>
                ))}
              </ul>
            )}

            {door && <Door side={door} />}
          </li>
        )
      })}
    </ul>
  )
}

/* ── Oniric Studio: a contact sheet ─────────────────────────────────────────────────
   The poster's film strip, cut and laid out: each feature a frame, paper and
   violet in turn, with the edge print of a negative. A grease pencil boxes
   the pick, and any frame you point at. Frames sit edge to edge, so each row
   reads as one strip at any width. */
function OniricContactSheet({ product, features }: GridProps) {
  const holes = "h-2.5 [background:repeating-linear-gradient(to_right,#ebe9e1_0_10px,transparent_10px_24px)]"

  return (
    <ul role="list" className="grid gap-y-[clamp(24px,3vw,40px)] sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature, i) => {
        const violet = i % 2 === 1
        return (
          <li key={feature.title} data-reveal className="group relative bg-[#0a0a0b] px-2 py-3">
            <div aria-hidden="true" className={holes} />
            <p aria-hidden="true" className={cn(mark, "mt-2 flex justify-between px-1 text-[11px] tracking-widest text-[#ebe9e1]/60")}>
              <span>{product.code}</span>
              <span>▸ {i + 1}A</span>
            </p>
            <div className={cn("mt-2 flex min-h-[clamp(220px,20vw,300px)] flex-col p-[clamp(20px,2.2vw,32px)]", violet ? "bg-[#765ba7] text-[#ebe9e1]" : "bg-[#ebe9e1] text-[#0a0a0b]")}>
              <h3 className={cn(title, "mt-auto")}>{feature.title}</h3>
              <p className={cn(body, "opacity-75")}>{feature.description}</p>
            </div>
            <div aria-hidden="true" className={cn(holes, "mt-3")} />
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-x-0.5 top-12 bottom-6 -rotate-1 rounded-[14px_26px_18px_30px] border-[3px] transition-opacity duration-300",
                violet ? "border-[#ebe9e1]" : "border-[#765ba7]",
                i === 0 ? "opacity-100" : "opacity-0 group-hover:opacity-100",
              )}
            />
          </li>
        )
      })}
    </ul>
  )
}

/* ── No AIO: a results page ──────────────────────────────────────────────────
   The poster's results page, open: the search, the tabs with AI Mode struck
   out, the AI overview struck through in rose as it comes on screen, and the
   features as the plain results that are left. */
function NoAioResults({ product, features }: GridProps) {
  const t = useTranslations("Products.art.no-aio")
  const tabs = t.raw("tabs") as string[]

  return (
    <div className="rounded-t-[clamp(16px,2vw,28px)] border-2 border-b-0 border-[#0a0a0b] px-[clamp(20px,4vw,64px)] pt-[clamp(20px,3vw,40px)] pb-[clamp(40px,5vw,80px)]">
      <div aria-hidden="true">
        <p className="flex h-14 max-w-[720px] items-center gap-3 rounded-full border-2 border-[#0a0a0b] px-6 text-[clamp(16px,1.3vw,19px)]">
          <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M15.5 15.5 21 21" />
          </svg>
          <span className="truncate">{t("query")}</span>
        </p>
        <p className="mt-6 flex gap-6 border-b border-[#0a0a0b]/20 pb-3 text-[15px] text-[#0a0a0b]/60">
          {tabs.map((tab, i) => (
            <span key={tab} className={cn("relative", i === 0 && "font-semibold text-[#0a0a0b]", i === tabs.length - 1 && "text-[#F43F5E]")}>
              {tab}
              {i === tabs.length - 1 && <span className="absolute top-1/2 left-[-8%] h-[3px] w-[116%] -rotate-6 rounded-full bg-[#F43F5E]" />}
            </span>
          ))}
        </p>

        {/* The AI overview: the strike draws once the block is on screen. */}
        <div data-reveal className="relative mt-8 max-w-[720px] rounded-2xl bg-[#F43F5E]/15 p-6">
          <p className="flex items-center gap-2 text-[15px] font-semibold text-[#F43F5E]">
            <span>✦</span>
            {t("overview")}
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {["w-[92%]", "w-[84%]", "w-[60%]"].map((w) => (
              <span key={w} className={cn("h-3 rounded-full bg-[#F43F5E]/35", w)} />
            ))}
          </div>
          <span className="absolute top-1/2 right-4 left-4 h-2 origin-left -rotate-2 rounded-full bg-[#F43F5E] transition-[scale] delay-500 duration-700 ease-out in-data-[reveal=hidden]:scale-x-0 motion-reduce:transition-none" />
        </div>
      </div>

      <ol className="mt-[clamp(40px,4vw,64px)] grid gap-x-16 gap-y-[clamp(32px,3.5vw,56px)] lg:grid-cols-2">
        {features.map((feature, i) => (
          <li key={feature.title} data-reveal className="max-w-[60ch]">
            <p aria-hidden="true" className={cn(mark, "flex items-center gap-3 text-[#0a0a0b]/60")}>
              <span className="grid size-7 place-items-center rounded-full bg-[#0a0a0b]/10 text-[11px]">{i + 1}</span>
              {product.code.toLowerCase()} › {nn(i)}
            </p>
            <h3 className={cn(title, "mt-3")}>{feature.title}</h3>
            <p className={cn(body, "mt-2 text-[#0a0a0b]/70")}>{feature.description}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

const grids: Record<string, (props: GridProps) => ReactNode> = {
  "argos-suite": ArgosPlan,
  "oniric-studio": OniricContactSheet,
  "no-aio": NoAioResults,
}

/** A product's features, drawn as an object from the product's own world. */
export function FeatureGrid({ product, features }: GridProps) {
  const Grid = grids[product.slug]
  return Grid ? <Grid product={product} features={features} /> : null
}
