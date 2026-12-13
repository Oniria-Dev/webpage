import Image from "next/image"

import { cn } from "@/src/lib/utils"
import type { Product } from "@/src/lib/products"

// The product's own mark, floating slowly over a soft glow in its brand colour.
// Decorative next to the product's name, so the image itself has no alt text.
export function ProductLogo({ product, className }: { product: Product; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("relative inline-grid shrink-0 place-items-center", className)}>
      <span
        className="animate-glow absolute inset-[-25%] rounded-full blur-2xl"
        style={{ background: `radial-gradient(circle, ${product.accent} 0%, transparent 70%)` }}
      />
      <Image
        src={`/products/${product.dir}/logo.svg`}
        alt=""
        width={128}
        height={128}
        unoptimized
        className="animate-logo-float relative size-full"
      />
    </span>
  )
}
