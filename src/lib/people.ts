// The people behind Oniric and the work each has shipped. Copy lives in
// messages/*.json under People.items.<slug> and People.works.<slug>.
// A work's href is a path on this site or a full URL to its public repo or page.
export const works = {
  "argos-suite": { href: "/products/argos-suite", year: 2026 },
  "oniric-studio": { href: "/products/oniric-studio", year: 2026 },
  "no-aio": { href: "/products/no-aio", year: 2026 },
  macrobiotics: { href: "https://github.com/pablojarring/macrobiotics", year: 2026 },
  "nyc-tlc": { href: "https://github.com/pablojarring/NYCTLCTRIPSANALYSIS", year: 2026 },
  centinelagents: { href: "https://github.com/pablojarring/centinelagents", year: 2026 },
  "oniric-web": { href: "https://github.com/Oniria-Dev/webpage", year: 2026 },
} as const

export type WorkSlug = keyof typeof works

export const people: {
  slug: string
  github: string
  works: WorkSlug[]
}[] = [
  {
    slug: "pablo",
    github: "https://github.com/pablojarring",
    works: ["argos-suite", "oniric-studio", "no-aio", "macrobiotics", "nyc-tlc", "centinelagents"],
  },
  {
    slug: "pietro",
    github: "https://github.com/Pietro3505",
    works: ["argos-suite", "oniric-web"],
  },
]
