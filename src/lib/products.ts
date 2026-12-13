// Copy lives in messages/*.json under Products.items.<slug>; images in public/products/<dir>/<name>.webp
// and each product's logo in public/products/<dir>/logo.svg.
// `year` goes on the product's Cedula, after its category. `accent` is the product's own brand
// colour, used for the glow behind its logo. `links` lists where people can use or read it:
// `site` is the product's web app, `store` its store listing, `github` its public repo
// (only for open-source products).
export type ProductLinks = { site?: string; store?: string; github?: string }

export type Product = {
  slug: string
  dir: string
  images: readonly string[]
  year: number
  accent: string
  openSource?: boolean
  links: ProductLinks
}

export const products: readonly Product[] = [
  {
    slug: "argos-suite",
    dir: "argos",
    images: ["panel", "guarderia", "veterinaria", "finanzas"],
    year: 2026,
    accent: "#ea580c",
    links: { site: "https://argos.oniriasolutions.com" },
  },
  {
    slug: "oniric",
    dir: "oniric",
    images: ["crear", "inicio", "director", "calendario"],
    year: 2026,
    accent: "#d946ef",
    links: { site: "https://oniric.oniriasolutions.com" },
  },
  {
    slug: "no-aio",
    dir: "no-aio",
    images: ["antes-despues", "fuentes", "modos", "abierto"],
    year: 2026,
    accent: "#8b5cf6",
    openSource: true,
    links: {
      store: "https://chromewebstore.google.com/detail/kpjhhjiilfbfcceniodmogmjilefeeai",
      github: "https://github.com/pablojarring/no-aio",
    },
  },
]

/** The links in the order they show, with the message key for each label. */
export const linkOrder = ["site", "store", "github"] as const
