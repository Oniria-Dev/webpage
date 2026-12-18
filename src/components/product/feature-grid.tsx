import type { LucideIcon } from "lucide-react"
import {
  Ban,
  Blocks,
  CalendarDays,
  CodeXml,
  Coins,
  EyeOff,
  Globe,
  Images,
  LayoutTemplate,
  Mic,
  PawPrint,
  Scissors,
  Search,
  ShieldCheck,
  Stethoscope,
  Users,
  Wallet,
  WandSparkles,
} from "lucide-react"

import { cn } from "@/src/lib/utils"
import type { Product } from "@/src/lib/products"

export type Feature = { title: string; description: string }

// One icon per feature, in the order the features come in messages/*.json.
const icons: Record<string, readonly LucideIcon[]> = {
  "argos-suite": [PawPrint, Scissors, Stethoscope, Users, Wallet, Blocks],
  oniric: [WandSparkles, LayoutTemplate, CalendarDays, Mic, Images, Coins],
  "no-aio": [EyeOff, Globe, Ban, Search, ShieldCheck, CodeXml],
}

// Wide, narrow; narrow, wide; wide, narrow: a zig-zag over three columns.
const spans = ["lg:col-span-2", "", "", "lg:col-span-2", "lg:col-span-2", ""]

/**
 * A product's features as a bento grid of dark cards on the black field: each
 * card has the feature's icon in the product's colour, its number, title and
 * one line. The wide cards carry the icon again, large and faint, as a mark.
 * Drawn here, never a screenshot.
 */
export function FeatureGrid({ product, features, className }: { product: Product; features: Feature[]; className?: string }) {
  const set = icons[product.slug] ?? []

  return (
    <ul role="list" className={cn("grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4", className)} style={{ "--accent": product.accent } as React.CSSProperties}>
      {features.map((feature, i) => {
        const Icon = set[i] ?? Blocks
        const wide = spans[i % spans.length] !== ""
        return (
          <li
            key={feature.title}
            data-reveal
            className={cn(
              "group relative isolate flex min-h-[260px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#141416] p-[clamp(24px,2.4vw,36px)] text-white transition-[border-color,translate] duration-500 ease-out hover:-translate-y-1 hover:border-white/25 motion-reduce:transition-none",
              spans[i % spans.length],
            )}
          >
            {/* The product's colour, as light falling on the card's corner. */}
            <span
              aria-hidden="true"
              className="absolute -top-1/2 -right-1/4 -z-10 size-[120%] rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-45"
              style={{ background: "radial-gradient(closest-side, var(--accent), transparent)" }}
            />
            {/* A dotted field, fading toward the text. */}
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 opacity-[0.18] [background-image:radial-gradient(rgb(255_255_255/0.6)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom_left,black,transparent_60%)]"
            />
            {wide && (
              <Icon
                aria-hidden="true"
                strokeWidth={1}
                className="absolute -right-6 -bottom-10 -z-10 size-[clamp(180px,18vw,260px)] text-white/[0.06] transition-transform duration-700 ease-out group-hover:-rotate-6 motion-reduce:transition-none"
              />
            )}

            <div className="flex items-center justify-between">
              <span
                className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_32px_-6px_var(--accent)]"
                style={{ color: product.accent }}
              >
                <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
              </span>
              <span className="font-mono text-[13px] tracking-widest text-white/40 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            </div>

            <h3 className={cn("font-editorial mt-auto pt-10 leading-none font-bold tracking-normal", wide ? "text-[clamp(32px,3.2vw,52px)]" : "text-[clamp(28px,2.4vw,40px)]")}>
              {feature.title}
            </h3>
            <p className="mt-4 max-w-[46ch] text-[clamp(16px,1.2vw,18px)] leading-snug text-white/65">{feature.description}</p>
          </li>
        )
      })}
    </ul>
  )
}
