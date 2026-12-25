// Copy lives in messages/*.json under Products.items.<slug>
// and each product's logo in public/products/<dir>/logo.svg.
// `year` goes in the caption under its poster, after its category. `accent` is the product's spot ink
// (the one its poster is printed in), used for the glow behind its logo, and
// `paper` the stock that poster and its features are printed on. `links` lists where people can use or read it:
// `site` is the product's web app, `store` its store listing, `github` its public repo
// (only for open-source products). `code` is its inventory number and `stack` the line
// over its poster on /products: data, not copy, so not translated.
export type ProductLinks = { site?: string; store?: string; github?: string }

export type Product = {
  slug: string
  code: string
  stack: string
  dir: string
  year: number
  accent: string
  paper: string
  openSource?: boolean
  links: ProductLinks
}

export const products: readonly Product[] = [
  {
    slug: "argos-suite",
    code: "ONI-001",
    stack: "React · Node · PostgreSQL",
    dir: "argos",
    year: 2026,
    accent: "#ea580c",
    paper: "#ebe9e1",
    links: { site: "https://argos.oniric-labs.com" },
  },
  {
    slug: "oniric-studio",
    code: "ONI-002",
    stack: "Next.js · Supabase · PostgreSQL",
    dir: "oniric-studio",
    year: 2026,
    accent: "#7f0130",
    paper: "#d8f1ff",
    links: { site: "https://studio.oniric-labs.com" },
  },
  {
    slug: "no-aio",
    code: "ONI-003",
    stack: "JavaScript · Chrome MV3",
    dir: "no-aio",
    year: 2026,
    accent: "#F43F5E",
    paper: "#ebe9e1",
    openSource: true,
    links: {
      store: "https://chromewebstore.google.com/detail/kpjhhjiilfbfcceniodmogmjilefeeai",
      github: "https://github.com/pablojarring/no-aio",
    },
  },
]

/** The links in the order they show, with the message key for each label. */
export const linkOrder = ["site", "store", "github"] as const
